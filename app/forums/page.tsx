import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Pool } from 'pg'
import { ForumsBoard, type ForumThread } from '@/components/forums-board'
import { PortalShell } from '@/components/portal-shell'
import { getSession } from '@/lib/auth'
import { getServerStatus } from '@/lib/fivem'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

export default async function ForumsPage() {
  const [session, status] = await Promise.all([
    getSession(await headers()),
    getServerStatus(),
  ])

  if (!session?.user) {
    redirect('/sign-in?next=/forums')
  }

  let threads: ForumThread[] = []
  try {
    const res = await pool.query(
      'SELECT id, category, title, body, author_name, author_image, created_at FROM "forum_threads" ORDER BY created_at DESC LIMIT 50',
    )
    threads = res.rows.map((r) => ({
      ...r,
      created_at: new Date(r.created_at).toISOString(),
    }))
  } catch {
    threads = []
  }

  return (
    <PortalShell
      user={session.user}
      playersOnline={status.players}
      maxPlayers={status.maxPlayers}
    >
      <ForumsBoard initialThreads={threads} canPost={true} />
    </PortalShell>
  )
}

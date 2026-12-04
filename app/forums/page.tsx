import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Pool } from 'pg'
import { PortalShell } from '@/components/portal-shell'
import { ForumsBoard } from '@/components/forums-board'
import { getSession } from '@/lib/auth'
import { getServerStatus } from '@/lib/fivem'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

async function getInitialPosts() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "forum_posts" (
        "id" SERIAL PRIMARY KEY,
        "userId" TEXT NOT NULL,
        "authorName" TEXT NOT NULL,
        "authorImage" TEXT,
        "category" TEXT NOT NULL DEFAULT 'General',
        "title" TEXT NOT NULL,
        "body" TEXT NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `)

    const res = await pool.query(
      'SELECT "id", "authorName", "authorImage", "category", "title", "body", "createdAt" FROM "forum_posts" ORDER BY "createdAt" DESC LIMIT 50',
    )
    return res.rows.map((r) => ({
      ...r,
      createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : String(r.createdAt),
    }))
  } catch {
    return []
  }
}

export default async function ForumsPage() {
  const [session, status, posts] = await Promise.all([
    getSession(await headers()),
    getServerStatus(),
    getInitialPosts(),
  ])

  if (!session?.user) {
    redirect('/sign-in?next=/forums')
  }

  return (
    <PortalShell
      user={session.user}
      playersOnline={status.players}
      maxPlayers={status.maxPlayers}
    >
      <ForumsBoard initialPosts={posts} />
    </PortalShell>
  )
}

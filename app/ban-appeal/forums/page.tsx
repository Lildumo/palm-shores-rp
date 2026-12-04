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

async function getThreads(): Promise<ForumThread[]> {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "forum_threads" (
        "id" SERIAL PRIMARY KEY,
        "category" TEXT NOT NULL,
        "title" TEXT NOT NULL,
        "body" TEXT NOT NULL,
        "authorName" TEXT NOT NULL,
        "authorImage" TEXT,
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `)
    const res = await pool.query(
      'SELECT "id", "category", "title", "body", "authorName", "authorImage", "createdAt" FROM "forum_threads" ORDER BY "createdAt" DESC LIMIT 50',
    )
    return res.rows.map((row) => ({
      ...row,
      createdAt: new Date(row.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    }))
  } catch {
    return []
  }
}

export default async function ForumsPage() {
  const [session, status, threads] = await Promise.all([
    getSession(await headers()),
    getServerStatus(),
    getThreads(),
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
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
            Palm Shores Community
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">
            Server Forums
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Announcements, server rules, suggestions, and general RP discussions.
          </p>
        </div>

        <ForumsBoard initialThreads={threads} />
      </div>
    </PortalShell>
  )
}

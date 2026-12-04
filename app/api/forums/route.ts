import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
import { getSession } from '@/lib/auth'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

export async function POST(req: Request) {
  const session = await getSession(await headers())
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const data = await req.json()
    const category = String(data.category || 'General').trim()
    const title = String(data.title || '').trim()
    const body = String(data.body || '').trim()

    if (!title || !body) {
      return NextResponse.json({ error: 'Title and message are required.' }, { status: 400 })
    }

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

    const inserted = await pool.query(
      'INSERT INTO "forum_threads" ("category", "title", "body", "authorName", "authorImage") VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [category, title, body, session.user.name || 'Player', session.user.image || null],
    )

    const row = inserted.rows[0]
    return NextResponse.json({
      thread: {
        ...row,
        createdAt: new Date(row.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      },
    })
  } catch (err) {
    console.error('Forums POST error:', err)
    return NextResponse.json({ error: 'Failed to create post.' }, { status: 500 })
  }
}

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
    const { category, title, body } = await req.json()
    if (!title || !body) {
      return NextResponse.json({ error: 'Title and message are required' }, { status: 400 })
    }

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
      'INSERT INTO "forum_posts" ("userId", "authorName", "authorImage", "category", "title", "body") VALUES ($1, $2, $3, $4, $5, $6) RETURNING "id", "authorName", "authorImage", "category", "title", "body", "createdAt"',
      [
        session.user.id,
        session.user.name || 'Player',
        session.user.image || null,
        category || 'General',
        title,
        body,
      ],
    )

    const post = res.rows[0]
    return NextResponse.json({
      post: {
        ...post,
        createdAt: post.createdAt instanceof Date ? post.createdAt.toISOString() : String(post.createdAt),
      },
    })
  } catch (err) {
    console.error('Forums POST error:', err)
    return NextResponse.json({ error: 'Failed to create thread' }, { status: 500 })
  }
}

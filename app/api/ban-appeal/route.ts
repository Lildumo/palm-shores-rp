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
    const { characterName, banReason, explanation } = await req.json()
    if (!characterName || !banReason || !explanation) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    await pool.query(`
      CREATE TABLE IF NOT EXISTS "ban_appeals" (
        "id" SERIAL PRIMARY KEY,
        "userId" TEXT NOT NULL,
        "userName" TEXT NOT NULL,
        "characterName" TEXT NOT NULL,
        "banReason" TEXT NOT NULL,
        "explanation" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'pending',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `)

    await pool.query(
      'INSERT INTO "ban_appeals" ("userId", "userName", "characterName", "banReason", "explanation") VALUES ($1, $2, $3, $4, $5)',
      [session.user.id, session.user.name || 'Player', characterName, banReason, explanation],
    )

    const webhookUrl = process.env.DISCORD_APPEAL_WEBHOOK_URL
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [
            {
              title: 'New Ban Appeal — Palm Shores RP',
              color: 0x9b59b6,
              fields: [
                { name: 'Discord User', value: session.user.name || 'Unknown', inline: true },
                { name: 'Character / Steam', value: characterName, inline: true },
                { name: 'Ban Reason', value: banReason },
                { name: 'Explanation', value: explanation.slice(0, 1000) },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      }).catch(() => {})
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Ban appeal error:', err)
    return NextResponse.json({ error: 'Failed to save appeal' }, { status: 500 })
  }
}

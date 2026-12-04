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
    const body = await req.json()
    const discordTag = String(body.discordTag || session.user.name || '').trim()
    const banReason = String(body.banReason || '').trim()
    const appealStory = String(body.appealStory || '').trim()

    if (!banReason || !appealStory) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }

    await pool.query(`
      CREATE TABLE IF NOT EXISTS "ban_appeals" (
        "id" SERIAL PRIMARY KEY,
        "userId" TEXT NOT NULL,
        "discordTag" TEXT NOT NULL,
        "banReason" TEXT NOT NULL,
        "appealStory" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'Pending',
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `)

    await pool.query(
      'INSERT INTO "ban_appeals" ("userId", "discordTag", "banReason", "appealStory") VALUES ($1, $2, $3, $4)',
      [session.user.id, discordTag, banReason, appealStory],
    )

    const webhookUrl = process.env.DISCORD_APPEAL_WEBHOOK_URL
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [
            {
              title: 'New Ban Appeal Submitted',
              color: 0x9b59b6,
              fields: [
                { name: 'Discord User', value: discordTag || 'Unknown', inline: true },
                { name: 'Stated Ban Reason', value: banReason, inline: true },
                { name: 'Appeal Explanation', value: appealStory.slice(0, 1000) },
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
    return NextResponse.json({ error: 'Failed to submit appeal.' }, { status: 500 })
  }
}

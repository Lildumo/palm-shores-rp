import { randomUUID } from 'crypto'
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
    const { discordName, discordId, characterName, banReason, appealMessage } = await req.json()

    if (!characterName?.trim() || !banReason?.trim() || !appealMessage?.trim()) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    await pool.query(`
      CREATE TABLE IF NOT EXISTS "ban_appeals" (
        "id" TEXT PRIMARY KEY,
        "user_id" TEXT NOT NULL,
        "discord_name" TEXT NOT NULL,
        "discord_id" TEXT NOT NULL,
        "character_name" TEXT NOT NULL,
        "ban_reason" TEXT NOT NULL,
        "appeal_message" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'pending',
        "created_at" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `)

    await pool.query(
      'ALTER TABLE "ban_appeals" ADD COLUMN IF NOT EXISTS "character_name" TEXT NOT NULL DEFAULT \'\'',
    )

    const id = randomUUID()
    const cleanDiscordName = String(discordName || session.user.name || 'Unknown').slice(0, 100)
    const cleanDiscordId = String(discordId || '').slice(0, 64)
    const cleanCharacter = String(characterName).trim().slice(0, 120)
    const cleanReason = String(banReason).trim().slice(0, 200)
    const cleanMessage = String(appealMessage).trim().slice(0, 4000)

    await pool.query(
      `INSERT INTO "ban_appeals"
        (id, user_id, discord_name, discord_id, character_name, ban_reason, appeal_message)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [id, session.user.id, cleanDiscordName, cleanDiscordId, cleanCharacter, cleanReason, cleanMessage],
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
              color: 0x7c3aed,
              fields: [
                {
                  name: 'Discord Account',
                  value: cleanDiscordId ? `${cleanDiscordName} (<@${cleanDiscordId}>)` : cleanDiscordName,
                  inline: true,
                },
                { name: 'Character / Steam', value: cleanCharacter, inline: true },
                { name: 'Ban Reason', value: cleanReason },
                { name: 'Appeal Statement', value: cleanMessage.slice(0, 1024) },
              ],
              footer: { text: `Appeal ID: ${id}` },
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      }).catch(() => null)
    }

    return NextResponse.json({ ok: true, id })
  } catch (err) {
    console.error('Ban appeal POST error:', err)
    return NextResponse.json({ error: 'Database error submitting appeal' }, { status: 500 })
  }
}

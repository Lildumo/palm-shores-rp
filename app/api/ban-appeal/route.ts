import { randomUUID } from 'crypto'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
import { getSession } from '@/lib/auth'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

const BAN_PERMS_ROLE_ID = '1576144714657173514'

async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS "ban_appeals" (
      "id" TEXT PRIMARY KEY,
      "user_id" TEXT NOT NULL,
      "discord_name" TEXT NOT NULL,
      "discord_id" TEXT NOT NULL,
      "character_name" TEXT NOT NULL DEFAULT '',
      "ban_reason" TEXT NOT NULL,
      "appeal_message" TEXT NOT NULL,
      "status" TEXT NOT NULL DEFAULT 'pending',
      "staff_response" TEXT,
      "reviewed_by" TEXT,
      "reviewed_at" TIMESTAMP,
      "created_at" TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `)
  await pool.query('ALTER TABLE "ban_appeals" ADD COLUMN IF NOT EXISTS "character_name" TEXT NOT NULL DEFAULT \'\'')
  await pool.query('ALTER TABLE "ban_appeals" ADD COLUMN IF NOT EXISTS "staff_response" TEXT')
  await pool.query('ALTER TABLE "ban_appeals" ADD COLUMN IF NOT EXISTS "reviewed_by" TEXT')
  await pool.query('ALTER TABLE "ban_appeals" ADD COLUMN IF NOT EXISTS "reviewed_at" TIMESTAMP')
}

async function verifyBanPermsReviewer(userId: string) {
  const botToken = process.env.DISCORD_BOT_TOKEN
  const guildId = process.env.DISCORD_GUILD_ID || '1527894219635687517'
  if (!botToken || !guildId) {
    return { allowed: false, reviewerTag: null as string | null }
  }

  try {
    const accRes = await pool.query(
      'SELECT "accountId" FROM "account" WHERE "userId" = $1 AND "providerId" = $2 LIMIT 1',
      [userId, 'discord'],
    )
    const discordUserId = accRes.rows[0]?.accountId
    if (!discordUserId) return { allowed: false, reviewerTag: null }

    const res = await fetch(
      `https://discord.com{guildId}/members/${discordUserId}`,
      {
        headers: { Authorization: `Bot ${botToken}` },
        cache: 'no-store',
      },
    )
    if (!res.ok) return { allowed: false, reviewerTag: null }

    const member = await res.json()
    const roles: string[] = Array.isArray(member.roles) ? member.roles : []
    const extraStaffRoles = (process.env.DISCORD_STAFF_ROLE_IDS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const allowedRoles = new Set([BAN_PERMS_ROLE_ID, ...extraStaffRoles])
    const allowed = roles.some((r) => allowedRoles.has(r))
    const reviewerTag: string =
      member.nick || member.user?.global_name || member.user?.username || 'Staff'

    return { allowed, reviewerTag }
  } catch {
    return { allowed: false, reviewerTag: null }
  }
}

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

    await ensureTable()

    const id = randomUUID()
    const cleanDiscordName = String(discordName || session.user.name || 'Unknown').slice(0, 100)
    const cleanDiscordId = String(discordId || '').slice(0, 64)
    const cleanCharacter = String(characterName).trim().slice(0, 120)
    const cleanReason = String(banReason).trim().slice(0, 200)
    const cleanMessage = String(appealMessage).trim().slice(0, 4000)

    const result = await pool.query(
      `INSERT INTO "ban_appeals"
        (id, user_id, discord_name, discord_id, character_name, ban_reason, appeal_message)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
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

    const row = result.rows[0]
    return NextResponse.json({
      ok: true,
      appeal: {
        ...row,
        reviewed_at: null,
        created_at: new Date(row.created_at).toISOString(),
      },
    })
  } catch (err) {
    console.error('Ban appeal POST error:', err)
    return NextResponse.json({ error: 'Database error submitting appeal' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const session = await getSession(await headers())
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { allowed, reviewerTag } = await verifyBanPermsReviewer(session.user.id)
  if (!allowed) {
    return NextResponse.json(
      { error: 'Forbidden: PSRP | Ban Perms role required' },
      { status: 403 },
    )
  }

  try {
    const { id, status, staffResponse } = await req.json()
    if (!id || (status !== 'approved' && status !== 'denied')) {
      return NextResponse.json({ error: 'Valid appeal ID and decision required' }, { status: 400 })
    }

    await ensureTable()

    const cleanResponse = String(staffResponse || '').trim().slice(0, 2000)
    const reviewerName = String(reviewerTag || session.user.name || 'Staff').slice(0, 100)

    const result = await pool.query(
      `UPDATE "ban_appeals"
       SET status = $1,
           staff_response = $2,
           reviewed_by = $3,
           reviewed_at = NOW()
       WHERE id = $4
       RETURNING *`,
      [status, cleanResponse || null, reviewerName, id],
    )

    if (result.rowCount === 0) {
      return NextResponse.json({ error: 'Appeal not found' }, { status: 404 })
    }

    const updated = result.rows[0]

    const webhookUrl = process.env.DISCORD_APPEAL_WEBHOOK_URL
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [
            {
              title: status === 'approved' ? 'Ban Appeal Approved' : 'Ban Appeal Denied',
              color: status === 'approved' ? 0x22c55e : 0xef4444,
              fields: [
                {
                  name: 'Applicant',
                  value: updated.discord_id
                    ? `${updated.discord_name} (<@${updated.discord_id}>)`
                    : updated.discord_name,
                  inline: true,
                },
                { name: 'Character / Steam', value: updated.character_name || 'N/A', inline: true },
                { name: 'Reviewed By', value: `${reviewerName}:`, inline: true },
                {
                  name: 'Staff Response',
                  value: cleanResponse || 'No additional notes provided.',
                },
              ],
              footer: { text: `Appeal ID: ${updated.id}` },
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      }).catch(() => null)
    }

    return NextResponse.json({
      ok: true,
      appeal: {
        ...updated,
        reviewed_at: updated.reviewed_at ? new Date(updated.reviewed_at).toISOString() : null,
        created_at: new Date(updated.created_at).toISOString(),
      },
    })
  } catch (err) {
    console.error('Ban appeal PATCH error:', err)
    return NextResponse.json({ error: 'Database error updating appeal' }, { status: 500 })
  }
}

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Pool } from 'pg'
import { BanAppealForm, type BanAppealRecord } from '@/components/ban-appeal-form'
import { PortalShell } from '@/components/portal-shell'
import { getSession } from '@/lib/auth'
import { getServerStatus } from '@/lib/fivem'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

const BAN_PERMS_ROLE_ID = '1576144714657173514'

async function getDiscordMemberInfo(discordUserId: string) {
  const botToken = process.env.DISCORD_BOT_TOKEN
  const guildId = process.env.DISCORD_GUILD_ID || '1527894219635687517'
  if (!botToken || !guildId || !discordUserId) {
    return { canReview: false, serverNickname: null as string | null }
  }

  try {
    const endpoint = ['https://discord.com', 'api/v10/guilds', guildId, 'members', discordUserId].join('/')
    const res = await fetch(endpoint, {
      headers: { Authorization: 'Bot ' + botToken },
      cache: 'no-store',
    })
    if (!res.ok) return { canReview: false, serverNickname: null }

    const member = await res.json()
    const roles: string[] = Array.isArray(member.roles) ? member.roles : []
    const extraStaffRoles = (process.env.DISCORD_STAFF_ROLE_IDS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const allowedRoles = new Set([BAN_PERMS_ROLE_ID, ...extraStaffRoles])
    const canReview = roles.some((r) => allowedRoles.has(r))
    const serverNickname: string | null =
      member.nick || member.user?.global_name || member.user?.username || null

    return { canReview, serverNickname }
  } catch {
    return { canReview: false, serverNickname: null }
  }
}

export default async function BanAppealPage() {
  const [session, status] = await Promise.all([
    getSession(await headers()),
    getServerStatus(),
  ])

  if (!session?.user) {
    redirect('/sign-in?next=/ban-appeal')
  }

  let discordId = ''
  try {
    const res = await pool.query(
      'SELECT "accountId" FROM "account" WHERE "userId" = $1 AND "providerId" = $2 LIMIT 1',
      [session.user.id, 'discord'],
    )
    discordId = res.rows[0]?.accountId || ''
  } catch {
    discordId = ''
  }

  const { canReview, serverNickname } = await getDiscordMemberInfo(discordId)
  const displayStaffName = serverNickname || session.user.name || 'Staff'

  let appeals: BanAppealRecord[] = []
  try {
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

    const query = canReview
      ? 'SELECT * FROM "ban_appeals" ORDER BY created_at DESC LIMIT 100'
      : 'SELECT * FROM "ban_appeals" WHERE user_id = $1 ORDER BY created_at DESC LIMIT 25'

    const res = canReview
      ? await pool.query(query)
      : await pool.query(query, [session.user.id])

    appeals = res.rows.map((row) => ({
      id: row.id,
      user_id: row.user_id,
      discord_name: row.discord_name,
      discord_id: row.discord_id,
      character_name: row.character_name || '',
      ban_reason: row.ban_reason,
      appeal_message: row.appeal_message,
      status: row.status || 'pending',
      staff_response: row.staff_response || null,
      reviewed_by: row.reviewed_by || null,
      reviewed_at: row.reviewed_at ? new Date(row.reviewed_at).toISOString() : null,
      created_at: new Date(row.created_at).toISOString(),
    }))
  } catch {
    appeals = []
  }

  return (
    <PortalShell
      user={session.user}
      playersOnline={status.players}
      maxPlayers={status.maxPlayers}
    >
      <BanAppealForm
        discordName={session.user.name || 'Discord User'}
        discordId={discordId}
        discordImage={session.user.image || null}
        canReview={canReview}
        staffDisplayName={displayStaffName}
        initialAppeals={appeals}
      />
    </PortalShell>
  )
}

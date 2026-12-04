import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Pool } from 'pg'
import { PortalDashboardView } from '@/components/portal-dashboard-view'
import { PortalShell } from '@/components/portal-shell'
import { getSession } from '@/lib/auth'
import { getServerStatus } from '@/lib/fivem'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

async function checkDiscordVerified(userId: string): Promise<boolean> {
  const botToken = process.env.DISCORD_BOT_TOKEN
  const guildId = process.env.DISCORD_GUILD_ID || '1527894219635687517'
  const memberRoleId = process.env.DISCORD_MEMBER_ROLE_ID || ''

  if (!botToken || !guildId) return false

  try {
    const res = await pool.query(
      'SELECT "accountId" FROM "account" WHERE "userId" = $1 AND "providerId" = $2 LIMIT 1',
      [userId, 'discord'],
    )
    const discordUserId = res.rows[0]?.accountId
    if (!discordUserId) return false

    const discordRes = await fetch(
      `https://discord.com/api/v10/guilds/${guildId}/members/${discordUserId}`,
      {
        headers: { Authorization: `Bot ${botToken}` },
        cache: 'no-store',
      },
    )
    if (!discordRes.ok) return false

    const member = await discordRes.json()
    const roles: string[] = Array.isArray(member.roles) ? member.roles : []
    return memberRoleId ? roles.includes(memberRoleId) : true
  } catch {
    return false
  }
}

export default async function AccountPage() {
  const [session, status] = await Promise.all([
    getSession(await headers()),
    getServerStatus(),
  ])

  if (!session?.user) {
    redirect('/sign-in?next=/account')
  }

  const isVerified = await checkDiscordVerified(session.user.id)

  return (
    <PortalShell
      user={session.user}
      playersOnline={status.players}
      maxPlayers={status.maxPlayers}
    >
      <PortalDashboardView
        initialVerified={isVerified}
        userName={session.user.name || 'Player'}
        playersOnline={status.players}
        maxPlayers={status.maxPlayers}
        serverOnline={status.online}
      />
    </PortalShell>
  )
}

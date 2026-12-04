import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

const GUILD_ID = process.env.DISCORD_GUILD_ID || '1527894219635687517'

export type DiscordMemberStatus = {
  inGuild: boolean
  discordId: string | null
  nickname: string | null
  roles: { id: string; name: string; color: string }[]
}

export async function getDiscordMemberStatus(userId: string): Promise<DiscordMemberStatus> {
  try {
    const res = await pool.query(
      `SELECT "accountId" FROM "account" WHERE "userId" = $1 AND "providerId" = 'discord' LIMIT 1`,
      [userId],
    )

    const discordId: string | null = res.rows[0]?.accountId ?? null
    const botToken = process.env.DISCORD_BOT_TOKEN

    if (!discordId || !botToken) {
      return { inGuild: false, discordId, nickname: null, roles: [] }
    }

    const memberRes = await fetch(
      `https://discord.com{GUILD_ID}/members/${discordId}`,
      {
        headers: { Authorization: `Bot ${botToken}` },
        cache: 'no-store',
      },
    )

    if (!memberRes.ok) {
      return { inGuild: false, discordId, nickname: null, roles: [] }
    }

    const member = await memberRes.json()
    const memberRoleIds: string[] = member.roles ?? []

    // Fetch guild role names & colors
    let resolvedRoles: { id: string; name: string; color: string }[] = []
    const rolesRes = await fetch(`https://discord.com{GUILD_ID}/roles`, {
      headers: { Authorization: `Bot ${botToken}` },
      next: { revalidate: 120 },
    })

    if (rolesRes.ok) {
      const allRoles: { id: string; name: string; color: number }[] = await rolesRes.json()
      resolvedRoles = allRoles
        .filter((r) => memberRoleIds.includes(r.id) && r.name !== '@everyone')
        .map((r) => ({
          id: r.id,
          name: r.name,
          color: r.color ? `#${r.color.toString(16).padStart(6, '0')}` : '#a855f7',
        }))
    }

    return {
      inGuild: true,
      discordId,
      nickname: member.nick ?? member.user?.global_name ?? null,
      roles: resolvedRoles,
    }
  } catch (err) {
    console.error('Discord guild check error:', err)
    return { inGuild: false, discordId: null, nickname: null, roles: [] }
  }
}

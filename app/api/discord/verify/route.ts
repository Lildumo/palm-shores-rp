import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
import { getSession } from '@/lib/auth'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

export async function GET() {
  const session = await getSession(await headers())
  if (!session?.user) {
    return NextResponse.json({ verified: false }, { status: 401 })
  }

  const botToken = process.env.DISCORD_BOT_TOKEN
  const guildId = process.env.DISCORD_GUILD_ID || '1527894219635687517'
  const memberRoleId = process.env.DISCORD_MEMBER_ROLE_ID || ''

  if (!botToken || !guildId) {
    return NextResponse.json({ verified: false, reason: 'missing_bot_or_guild_env' })
  }

  try {
    const result = await pool.query(
      'SELECT "accountId" FROM "account" WHERE "userId" = $1 AND "providerId" = $2 LIMIT 1',
      [session.user.id, 'discord'],
    )
    const discordUserId = result.rows[0]?.accountId
    if (!discordUserId) {
      return NextResponse.json({ verified: false })
    }

    const discordRes = await fetch(
      `https://discord.com/api/v10/guilds/${guildId}/members/${discordUserId}`,
      {
        headers: { Authorization: `Bot ${botToken}` },
        cache: 'no-store',
      },
    )

    if (!discordRes.ok) {
      return NextResponse.json({ verified: false })
    }

    const member = await discordRes.json()
    const roles: string[] = Array.isArray(member.roles) ? member.roles : []
    const hasMemberRole = memberRoleId ? roles.includes(memberRoleId) : true

    return NextResponse.json({
      verified: hasMemberRole,
      roles,
    })
  } catch {
    return NextResponse.json({ verified: false })
  }
}

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Pool } from 'pg'
import { BanAppealForm } from '@/components/ban-appeal-form'
import { PortalShell } from '@/components/portal-shell'
import { getSession } from '@/lib/auth'
import { getServerStatus } from '@/lib/fivem'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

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
      />
    </PortalShell>
  )
}

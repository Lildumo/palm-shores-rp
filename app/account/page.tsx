import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { PortalDashboardView } from '@/components/portal-dashboard-view'
import { PortalShell } from '@/components/portal-shell'
import { getSession } from '@/lib/auth'
import { getServerStatus } from '@/lib/fivem'

export default async function AccountPage() {
  const [session, status] = await Promise.all([
    getSession(await headers()),
    getServerStatus(),
  ])

  if (!session?.user) {
    redirect('/sign-in?next=/account')
  }

  return (
    <PortalShell
      user={session.user}
      playersOnline={status.players}
      maxPlayers={status.maxPlayers}
    >
      <PortalDashboardView
        initialVerified={false}
        userName={session.user.name || 'Player'}
      />
    </PortalShell>
  )
}

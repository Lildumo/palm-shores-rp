import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { PortalShell } from '@/components/portal-shell'
import { BanAppealForm } from '@/components/ban-appeal-form'
import { getSession } from '@/lib/auth'
import { getServerStatus } from '@/lib/fivem'

export default async function BanAppealPage() {
  const [session, status] = await Promise.all([
    getSession(await headers()),
    getServerStatus(),
  ])

  if (!session?.user) {
    redirect('/sign-in?next=/ban-appeal')
  }

  return (
    <PortalShell
      user={session.user}
      playersOnline={status.players}
      maxPlayers={status.maxPlayers}
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
            Moderation Review
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">
            Submit a Ban Appeal
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Appeals are reviewed by Palm Shores RP staff. Be honest and include as much detail as possible.
          </p>
        </div>

        <BanAppealForm userName={session.user.name || 'Player'} />
      </div>
    </PortalShell>
  )
}

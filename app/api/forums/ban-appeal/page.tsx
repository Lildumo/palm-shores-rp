import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { BanAppealForm } from '@/components/ban-appeal-form'
import { PortalShell } from '@/components/portal-shell'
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
            Account Review
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">
            Submit a Ban Appeal
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Provide clear details about your ban. Staff review appeals regularly and follow up via Discord.
          </p>
        </div>

        <BanAppealForm defaultDiscordName={session.user.name || ''} />
      </div>
    </PortalShell>
  )
}

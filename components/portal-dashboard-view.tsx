'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  CarFront,
  CheckCircle2,
  ExternalLink,
  Gavel,
  MessageSquare,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import { DiscordIcon } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/site'

type DashboardViewProps = {
  initialVerified: boolean
  userName: string
}

export function PortalDashboardView({ initialVerified, userName }: DashboardViewProps) {
  const [verified, setVerified] = useState(initialVerified)
  const [checking, setChecking] = useState(false)

  async function handleRecheck() {
    setChecking(true)
    try {
      const res = await fetch('/api/discord/verify', { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        setVerified(Boolean(data.verified))
      }
    } finally {
      setTimeout(() => setChecking(false), 400)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/50 px-4 py-2.5 text-xs">
        <span className="text-muted-foreground">
          Portal View Preview:{' '}
          <strong className="text-foreground">
            {verified ? 'Verified Member Dashboard' : 'Unverified Verification Gate'}
          </strong>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setVerified(false)}
            className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
              !verified
                ? 'border border-sunset/40 bg-sunset/20 text-sunset'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Gate View
          </button>
          <button
            type="button"
            onClick={() => setVerified(true)}
            className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
              verified
                ? 'border border-online/40 bg-online/20 text-online'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Member View
          </button>
        </div>
      </div>

      {!verified ? (
        <div className="space-y-6">
          <div className="rounded-xl border border-sunset/30 bg-gradient-to-r from-sunset/10 via-card to-card p-6">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-sunset">
              <ShieldAlert className="size-3.5" />
              Verification Required
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold uppercase tracking-tight md:text-3xl">
              You&apos;re at the city limits
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
              Your Discord membership couldn&apos;t be confirmed yet. If you&apos;re already in the Palm Shores RP Discord, this can be a temporary sync hiccup — re-check below.
            </p>
            <div className="mt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRecheck}
                disabled={checking}
                className="gap-2 border-sunset/40 bg-sunset/10 text-sunset hover:bg-sunset/20 hover:text-sunset"
              >
                <RefreshCw className={`size-3.5 ${checking ? 'animate-spin' : ''}`} />
                {checking ? 'Checking status...' : 'Re-check status'}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/60 p-6">
              <div>
                <h2 className="flex items-center gap-2 font-bold">
                  <DiscordIcon className="size-4 text-discord" />
                  Join the Palm Shores RP Discord
                </h2>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Portal access is linked to your Discord membership.
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-accent" />
                    Full dashboard access
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-accent" />
                    PSRP Garage &amp; vehicle management
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-accent" />
                    In-game tags, roles &amp; Duty Manager
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-accent" />
                    Community forums &amp; announcements
                  </li>
                </ul>
              </div>

              <div className="mt-6">
                <a
                  href={site.discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-xs font-bold text-background transition-opacity hover:opacity-90"
                >
                  <ExternalLink className="size-3.5" />
                  Join Discord Server
                </a>
                <p className="mt-2 text-center text-[11px] text-muted-foreground">
                  After joining, hit &ldquo;Re-check status&rdquo; above — no need to log out.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/60 p-6">
              <div>
                <h2 className="flex items-center gap-2 font-bold">
                  <Gavel className="size-4 text-accent" />
                  Ban Appeals
                </h2>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Think a ban was unfair? Appeals are open to everyone.
                </p>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  If you have been banned from Palm Shores RP and would like to appeal, you can submit a ban appeal form — available regardless of verification status.
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href="/ban-appeal"
                  className="flex w-full items-center justify-center rounded-lg border border-border bg-secondary/70 px-4 py-2.5 text-xs font-bold text-foreground transition-colors hover:bg-secondary"
                >
                  Submit Ban Appeal
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border/70 bg-card/40 p-6">
            <h3 className="font-bold">Need help?</h3>
            <p className="text-xs text-muted-foreground">Common verification issues and fixes.</p>

            <div className="mt-4 space-y-4 text-xs">
              <div>
                <p className="font-semibold text-foreground">I joined Discord but still see this page</p>
                <p className="mt-0.5 text-muted-foreground">
                  Use the &ldquo;Re-check status&rdquo; button above. It re-syncs your Discord roles instantly — logging out is no longer necessary.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground">I can&apos;t join the Discord server</p>
                <p className="mt-0.5 text-muted-foreground">
                  Make sure you&apos;re not banned from the server and that <span className="text-foreground">discord.gg/psrpv2</span> works. Try a different browser or clearing your cache.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Still having issues?</p>
                <p className="mt-0.5 text-muted-foreground">
                  Contact a staff member on Discord for assistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-online/30 bg-gradient-to-r from-online/10 via-card to-card p-6">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-online">
                <CheckCircle2 className="size-3.5" />
                Discord Verified
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight">
                Welcome back, {userName}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Your Palm Shores RP citizen portal is active. Manage your garage, tags, duty status, and community posts below.
              </p>
            </div>
            <a
              href={site.connectUrl}
              className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Connect to Server
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div id="garage" className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/60 p-5">
              <div>
                <CarFront className="size-5 text-accent" />
                <h2 className="mt-3 font-bold">PSRP Garage</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  View your owned custom imports, plates, and impound status.
                </p>
              </div>
              <p className="mt-4 text-[11px] font-semibold text-online">Synced with server</p>
            </div>

            <div id="tags" className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/60 p-5">
              <div>
                <Tag className="size-5 text-sunset" />
                <h2 className="mt-3 font-bold">My Tags</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Manage your chat headtags and department callsigns.
                </p>
              </div>
              <p className="mt-4 text-[11px] font-semibold text-muted-foreground">Active</p>
            </div>

            <div id="roles" className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/60 p-5">
              <div>
                <ShieldCheck className="size-5 text-online" />
                <h2 className="mt-3 font-bold">Roles</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Synced directly from your Palm Shores RP Discord roles.
                </p>
              </div>
              <p className="mt-4 text-[11px] font-semibold text-online">Citizen Verified</p>
            </div>

            <div id="duty" className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/60 p-5">
              <div>
                <Shield className="size-5 text-accent" />
                <h2 className="mt-3 font-bold">Duty Manager</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Track LEO, Fire/EMS shift logs, callsigns, and on-duty hours.
                </p>
              </div>
              <p className="mt-4 text-[11px] font-semibold text-muted-foreground">Department Roster</p>
            </div>

            <Link
              href="/ban-appeal"
              className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/60 p-5 transition-colors hover:border-accent/40"
            >
              <div>
                <Gavel className="size-5 text-destructive" />
                <h2 className="mt-3 font-bold">Ban Appeal</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Submit or check the status of a server ban appeal.
                </p>
              </div>
              <p className="mt-4 text-[11px] font-semibold text-accent">Open Appeal Form &rarr;</p>
            </Link>

            <Link
              href="/forums"
              className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/60 p-5 transition-colors hover:border-accent/40"
            >
              <div>
                <MessageSquare className="size-5 text-discord" />
                <h2 className="mt-3 font-bold">Forums</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Read announcements, server rules, and post in community discussions.
                </p>
              </div>
              <p className="mt-4 text-[11px] font-semibold text-accent">Browse Forums &rarr;</p>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

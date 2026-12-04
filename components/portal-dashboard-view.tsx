'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  CarFront,
  Check,
  ExternalLink,
  Gavel,
  Link2,
  MessageSquare,
  Radio,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import { DiscordIcon, FiveMMark } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/site'

type DashboardViewProps = {
  initialVerified: boolean
  userName: string
  playersOnline: number
  maxPlayers: number
  serverOnline: boolean
}

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function PortalDashboardView({
  initialVerified,
  userName,
  playersOnline,
  maxPlayers,
  serverOnline,
}: DashboardViewProps) {
  const [verified, setVerified] = useState(initialVerified)
  const [checking, setChecking] = useState(false)
  const [copied, setCopied] = useState(false)

  const fillPercent = maxPlayers > 0 ? Math.min(100, Math.round((playersOnline / maxPlayers) * 100)) : 0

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

  async function handleInviteCopy() {
    try {
      await navigator.clipboard.writeText(site.discordUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.open(site.discordUrl, '_blank')
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Preview Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/50 px-4 py-2 text-xs">
        <span className="text-muted-foreground">
          Portal View:{' '}
          <strong className="text-foreground">
            {verified ? 'Verified Community Member' : 'Unverified Gate'}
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
        /* ================= UNVERIFIED GATE ================= */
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
              Your Community Member role couldn&apos;t be confirmed yet. Join the Palm Shores RP Discord and hit re-check below to unlock your portal.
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
                {checking ? 'Checking roles...' : 'Re-check status'}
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
                  Portal access unlocks automatically once you receive the Community Member role.
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-accent" />
                    Full citizen dashboard &amp; live server status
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
        </div>
      ) : (
        /* ================= VERIFIED COMMUNITY MEMBER DASHBOARD ================= */
        <div className="space-y-8">
          {/* Twilight Cityscape Hero Banner */}
          <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-r from-[oklch(0.18_0.05_295)] via-[oklch(0.22_0.07_320)] to-[oklch(0.26_0.09_25)] p-6 md:p-8">
            <svg
              viewBox="0 0 800 120"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full text-background/35"
              preserveAspectRatio="none"
              fill="currentColor"
            >
              <path d="M0 120V82h28V60h22v28h18V42h34v52h18V54h28v44h24V26h38v72h22V56h32v40h26V34h36v64h30V48h34v46h28V30h40v68h28V52h36v46h32V38h38v62h32V64h36v56H0Z" />
            </svg>

            <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
                    Palm Shores RP
                  </p>
                  <h1 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-foreground md:text-4xl">
                    {getGreeting()}, {userName}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={site.connectUrl}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                  >
                    <FiveMMark className="size-4 text-primary-foreground" />
                    Connect to server
                  </a>
                  <a
                    href={site.discordUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-discord px-4 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90"
                  >
                    <DiscordIcon className="size-4" />
                    Join the Discord
                  </a>
                  <button
                    type="button"
                    onClick={handleInviteCopy}
                    className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card/80 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    {copied ? <Check className="size-3.5 text-online" /> : <Link2 className="size-3.5" />}
                    {copied ? 'Invite copied!' : 'Invite friends'}
                  </button>
                </div>
              </div>

              {/* Right Side Players Online Counter */}
              <div className="flex items-center gap-4 rounded-xl border border-border/60 bg-background/50 px-5 py-4 backdrop-blur">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Players Online
                  </p>
                  <p className="mt-0.5 text-4xl font-extrabold leading-none tracking-tight text-foreground">
                    {playersOnline}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      serverOnline
                        ? 'border border-online/40 bg-online/15 text-online'
                        : 'border border-destructive/40 bg-destructive/15 text-destructive'
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${
                        serverOnline ? 'animate-pulse bg-online' : 'bg-destructive'
                      }`}
                    />
                    {serverOnline ? 'Online' : 'Offline'}
                  </span>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {site.serverAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Servers Bar */}
          <div className="space-y-3">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
              <Radio className="size-3.5 text-sunset" />
              Live Servers
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <a
                href={site.connectUrl}
                className="group rounded-xl border border-border/70 bg-card/60 p-4 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-2 uppercase tracking-wider">
                    <span
                      className={`size-2 rounded-full ${
                        serverOnline ? 'bg-online' : 'bg-muted-foreground'
                      }`}
                    />
                    Palm Shores RP | Main
                  </span>
                  <span className="text-foreground">
                    {playersOnline}{' '}
                    <span className="text-muted-foreground">/ {maxPlayers}</span>
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-sunset transition-all duration-500"
                    style={{ width: `${Math.max(fillPercent, serverOnline ? 6 : 0)}%` }}
                  />
                </div>
              </a>
            </div>
          </div>

          {/* Portal Quick Access Modules */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div id="garage" className="rounded-xl border border-border/70 bg-card/60 p-5">
              <CarFront className="size-5 text-accent" />
              <h2 className="mt-3 font-bold">PSRP Garage</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                View your owned custom imports, plates, and impound status.
              </p>
              <p className="mt-4 text-[11px] font-semibold text-online">Synced with server</p>
            </div>

            <div id="tags" className="rounded-xl border border-border/70 bg-card/60 p-5">
              <Tag className="size-5 text-sunset" />
              <h2 className="mt-3 font-bold">My Tags</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Manage your chat headtags and department callsigns.
              </p>
              <p className="mt-4 text-[11px] font-semibold text-muted-foreground">Active</p>
            </div>

            <div id="roles" className="rounded-xl border border-border/70 bg-card/60 p-5">
              <ShieldCheck className="size-5 text-online" />
              <h2 className="mt-3 font-bold">Roles</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Synced directly from your Palm Shores RP Discord roles.
              </p>
              <p className="mt-4 text-[11px] font-semibold text-online">Community Member</p>
            </div>

            <div id="duty" className="rounded-xl border border-border/70 bg-card/60 p-5">
              <Shield className="size-5 text-accent" />
              <h2 className="mt-3 font-bold">Duty Manager</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Track LEO, Fire/EMS shift logs, callsigns, and on-duty hours.
              </p>
              <p className="mt-4 text-[11px] font-semibold text-muted-foreground">Department Roster</p>
            </div>

            <Link
              href="/forums"
              className="rounded-xl border border-border/70 bg-card/60 p-5 transition-colors hover:border-accent/40"
            >
              <MessageSquare className="size-5 text-discord" />
              <h2 className="mt-3 font-bold">Community Forums</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Read announcements, post suggestions, and talk with players.
              </p>
              <p className="mt-4 text-[11px] font-semibold text-accent">Open Forums →</p>
            </Link>

            <Link
              href="/ban-appeal"
              className="rounded-xl border border-border/70 bg-card/60 p-5 transition-colors hover:border-accent/40"
            >
              <Gavel className="size-5 text-destructive" />
              <h2 className="mt-3 font-bold">Ban Appeal</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Submit or check the status of an account ban review.
              </p>
              <p className="mt-4 text-[11px] font-semibold text-accent">Open Appeal Form →</p>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

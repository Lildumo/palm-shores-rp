'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  BadgeCheck,
  CarFront,
  ExternalLink,
  Eye,
  Gavel,
  Home,
  LayoutDashboard,
  LogOut,
  MessagesSquare,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  Tag,
  UserCheck,
} from 'lucide-react'
import { DiscordIcon, Logo } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { signOut } from '@/lib/auth-client'
import { site } from '@/lib/site'
import type { DiscordMemberStatus } from '@/lib/discord'
import type { ServerStatus } from '@/lib/fivem'

type Props = {
  user: {
    id: string
    name: string
    email: string
    image?: string | null
  }
  member: DiscordMemberStatus
  serverStatus: ServerStatus
}

type SectionKey =
  | 'dashboard'
  | 'garage'
  | 'tags'
  | 'roles'
  | 'duty'
  | 'appeal'
  | 'forums'

export function PortalDashboard({ user, member, serverStatus }: Props) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<SectionKey>('dashboard')
  const [previewOverride, setPreviewOverride] = useState<'auto' | 'unverified' | 'verified'>('auto')
  const [checking, setChecking] = useState(false)

  const isVerified =
    previewOverride === 'auto'
      ? member.inGuild
      : previewOverride === 'verified'

  function handleRecheck() {
    setChecking(true)
    router.refresh()
    setTimeout(() => setChecking(false), 800)
  }

  async function handleSignOut() {
    await signOut()
    router.push('/')
    router.refresh()
  }

  const navGroups: {
    heading: string
    items: { key?: SectionKey; href?: string; label: string; icon: typeof Home }[]
  }[] = [
    {
      heading: 'OVERVIEW',
      items: [
        { href: '/', label: 'Home', icon: Home },
        { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      ],
    },
    {
      heading: 'MY ACCOUNT',
      items: [
        { key: 'tags', label: 'My Tags', icon: Tag },
        { key: 'roles', label: 'Roles', icon: Shield },
        { key: 'appeal', label: 'Ban Appeal', icon: Gavel },
        { key: 'forums', label: 'Forums', icon: MessagesSquare },
      ],
    },
    {
      heading: 'PSRP GARAGE',
      items: [{ key: 'garage', label: 'PSRP Garage', icon: CarFront }],
    },
    {
      heading: 'DUTY',
      items: [{ key: 'duty', label: 'Duty Manager', icon: UserCheck }],
    },
  ]

  return (
    <div className="flex min-h-svh bg-background text-foreground">
      {/* Left Sidebar */}
      <aside className="relative hidden w-64 shrink-0 flex-col justify-between overflow-hidden border-r border-border/70 bg-card/60 md:flex">
        <div className="p-4">
          <div className="mb-6 px-2 pt-1">
            <Link href="/">
              <Logo />
            </Link>
          </div>

          <nav className="space-y-5">
            {navGroups.map((group) => (
              <div key={group.heading}>
                <p className="mb-1.5 px-2.5 text-[10px] font-bold tracking-widest text-muted-foreground">
                  {group.heading}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    const isActive = item.key && activeTab === item.key
                    if (item.href) {
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
                        >
                          <Icon className="size-4" />
                          {item.label}
                        </Link>
                      )
                    }
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => item.key && setActiveTab(item.key)}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors ${
                          isActive
                            ? 'border border-primary/40 bg-primary/15 text-foreground'
                            : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground'
                        }`}
                      >
                        <Icon className={`size-4 ${isActive ? 'text-accent' : ''}`} />
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom-Left City Pulse + Skyline */}
        <div className="relative mt-6 pt-12">
          <div className="relative z-10 px-4 pb-4">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-online">
              <span className="size-1.5 rounded-full bg-online" />
              CITY PULSE
            </p>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold leading-none">{serverStatus.players}</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                / {serverStatus.maxPlayers} IN THE CITY
              </span>
            </div>
          </div>
          {/* Mini Skyline Silhouette */}
          <svg
            viewBox="0 0 260 90"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-primary/15"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              d="M0 90V52h18V36h22v22h14V24h26v34h16V40h20v18h18V18h28v40h14V34h24v24h18V28h24v32h18v30H0Z"
            />
          </svg>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Top Portal Header */}
        <header className="flex h-14 items-center justify-between gap-3 border-b border-border/70 bg-background/80 px-4 backdrop-blur-md md:px-6">
          <div className="flex items-center gap-3">
            <div className="md:hidden">
              <Link href="/">
                <Logo />
              </Link>
            </div>
            <div className="relative hidden w-64 sm:block">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search portal..."
                className="h-8 w-full rounded-lg border border-border bg-card/80 pr-3 pl-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Preview Mode Toggle */}
            <button
              type="button"
              onClick={() =>
                setPreviewOverride((prev) =>
                  prev === 'auto' ? 'verified' : prev === 'verified' ? 'unverified' : 'auto',
                )
              }
              title="Toggle between Auto, Verified Dashboard, and City Limits Gate"
              className="flex items-center gap-1.5 rounded-full border border-sunset/40 bg-sunset/10 px-3 py-1 text-[11px] font-semibold text-sunset transition-colors hover:bg-sunset/20"
            >
              <Eye className="size-3.5" />
              Preview:{' '}
              {previewOverride === 'auto'
                ? `Auto (${member.inGuild ? 'Verified' : 'City Limits'})`
                : previewOverride === 'verified'
                  ? 'Verified'
                  : 'City Limits'}
            </button>

            <div className="flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium">
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.image} alt="" className="size-5 rounded-full" />
              ) : (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/30 text-[10px] font-bold">
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
              )}
              <span className="max-w-24 truncate">{user.name}</span>
            </div>

            <Button type="button" variant="ghost" size="icon-sm" onClick={handleSignOut} title="Sign out">
              <LogOut className="size-4 text-muted-foreground" />
            </Button>
          </div>
        </header>

        {/* Mobile Nav Bar */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-border/60 bg-card/40 px-4 py-2 md:hidden">
          {navGroups.flatMap((g) => g.items).map((item) => {
            if (item.href) return null
            const isActive = item.key === activeTab
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => item.key && setActiveTab(item.key)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                  isActive ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Body */}
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 md:px-8">
          {!isVerified && activeTab !== 'appeal' ? (
            /* CITY LIMITS VERIFICATION GATE (Screenshot 2) */
            <div className="space-y-6">

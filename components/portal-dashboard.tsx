'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  CarFront,
  Gavel,
  Home,
  LayoutDashboard,
  MessageSquare,
  Search,
  Shield,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import { Logo } from '@/components/brand-icons'
import { SignOutButton } from '@/components/sign-out-button'
import { site } from '@/lib/site'

type PortalShellProps = {
  user: {
    name?: string | null
    image?: string | null
  }
  playersOnline: number
  maxPlayers: number
  children: React.ReactNode
}

const navGroups = [
  {
    label: 'Overview',
    items: [
      { href: '/', label: 'Home', icon: Home },
      { href: '/account', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'My Account',
    items: [
      { href: '/account#tags', label: 'My Tags', icon: Tag },
      { href: '/account#roles', label: 'Roles', icon: ShieldCheck },
      { href: '/ban-appeal', label: 'Ban Appeal', icon: Gavel },
    ],
  },
  {
    label: 'NWRP Garage',
    items: [
      { href: '/account#garage', label: 'My Garage', icon: CarFront },
    ],
  },
  {
    label: 'Duty',
    items: [
      { href: '/account#duty', label: 'Duty Manager', icon: Shield },
    ],
  },
  {
    label: 'Community',
    items: [
      { href: '/forums', label: 'Forums', icon: MessageSquare },
    ],
  },
]

export function PortalShell({ user, playersOnline, maxPlayers, children }: PortalShellProps) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-svh bg-background text-foreground">
      {/* Left Sidebar */}
      <aside className="relative hidden w-60 shrink-0 flex-col border-r border-border/60 bg-card/40 md:flex">
        <div className="flex h-14 items-center border-b border-border/60 px-4">
          <Link href="/">
            <Logo />
          </Link>
        </div>

        <nav className="relative z-10 flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-2.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                {group.label}
              </p>
              <ul className="mt-2 space-y-1">
                {group.items.map(({ href, label, icon: Icon }) => {
                  const active = pathname === href
                  return (
                    <li key={label}>
                      <Link
                        href={href}
                        className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                          active
                            ? 'bg-primary/15 text-accent border border-primary/30'
                            : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                        }`}
                      >
                        <Icon className="size-4 shrink-0" />
                        {label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom-Left City Pulse & Skyline */}
        <div className="relative mt-auto overflow-hidden border-t border-border/60 p-4 pt-5">
          <div className="relative z-10">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="size-1.5 rounded-full bg-online animate-pulse" />
              City Pulse
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold tracking-tight text-foreground">
                {playersOnline}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                / {maxPlayers} in the city
              </span>
            </div>
          </div>

          {/* Mini Skyline Silhouette */}
          <svg
            viewBox="0 0 240 50"
            aria-hidden="true"
            className="pointer-events-none mt-2 w-full text-skyline opacity-90"
            fill="currentColor"
          >
            <path d="M0 50V32h14v-8h12v14h10V16h16v22h8V22h14v18h12V10h18v30h10V24h15v16h12V14h16v26h14V20h15v18h14V26h16v24H0Z" />
          </svg>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex h-14 items-center justify-between border-b border-border/60 bg-background/80 px-6 backdrop-blur">
          <div className="flex items-center gap-2 md:hidden">
            <Link href="/">
              <Logo />
            </Link>
          </div>

          <div className="hidden items-center gap-2 rounded-lg border border-border/70 bg-card/60 px-3 py-1.5 text-xs text-muted-foreground md:flex md:w-64">
            <Search className="size-3.5" />
            <span>Search portal...</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={site.connectUrl}
              className="hidden rounded-md border border-border/70 bg-secondary/50 px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-block"
            >
              {site.serverAddress}
            </a>
            <div className="flex items-center gap-2 rounded-full border border-border/70 bg-card px-2.5 py-1">
              {user.image ? (
                <img
                  src={user.image}
                  alt={user.name || 'User'}
                  className="size-5 rounded-full object-cover"
                />
              ) : (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-accent">
                  {(user.name || 'P')[0]?.toUpperCase()}
                </span>
              )}
              <span className="text-xs font-semibold">{user.name || 'Player'}</span>
            </div>
            <SignOutButton />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-10">{children}</main>
      </div>
    </div>
  )
}

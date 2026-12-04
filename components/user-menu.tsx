'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, LayoutDashboard, LogOut } from 'lucide-react'
import { signOut } from '@/lib/auth-client'

type UserMenuProps = {
  user: {
    name?: string | null
    image?: string | null
  }
}

export function UserMenu({ user }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  async function handleSignOut() {
    setSigningOut(true)
    await signOut()
    window.location.href = '/'
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex items-center gap-2.5 rounded-full border border-border/80 bg-card/90 py-1 pl-1.5 pr-3 text-sm font-semibold text-foreground transition-colors hover:border-border hover:bg-secondary/80"
      >
        {user.image ? (
          <img
            src={user.image}
            alt={user.name || 'User'}
            className="size-7 rounded-full object-cover"
          />
        ) : (
          <span className="flex size-7 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-accent">
            {(user.name || 'P')[0]?.toUpperCase()}
          </span>
        )}
        <span>{user.name || 'Player'}</span>
        <ChevronDown
          className={`size-3.5 text-muted-foreground transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-border/80 bg-card shadow-xl">
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary/70"
          >
            <LayoutDashboard className="size-4 text-muted-foreground" />
            Dashboard
          </Link>
          <div className="h-px bg-border/60" />
          <button
            type="button"
            disabled={signingOut}
            onClick={handleSignOut}
            className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm font-medium text-foreground transition-colors hover:bg-secondary/70 disabled:opacity-50"
          >
            <LogOut className="size-4 text-muted-foreground" />
            {signingOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      )}
    </div>
  )
}

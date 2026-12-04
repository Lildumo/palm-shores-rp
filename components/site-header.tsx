import { headers } from 'next/headers'
import Link from 'next/link'
import { LogIn } from 'lucide-react'
import { Logo } from '@/components/brand-icons'
import { getSession } from '@/lib/auth'
import { site } from '@/lib/site'

export async function SiteHeader() {
  const session = await getSession(await headers())
  const user = session?.user

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        {user ? (
          <Link
            href={site.accountUrl}
            className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 text-xs font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
          >
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt=""
                width={24}
                height={24}
                className="size-6 rounded-full"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex size-6 items-center justify-center rounded-full bg-primary text-[11px] text-primary-foreground"
              >
                {user.name.charAt(0).toUpperCase()}
              </span>
            )}
            <span className="max-w-32 truncate">{user.name}</span>
          </Link>
        ) : (
          <Link
            href={site.signInUrl}
            className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-colors hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogIn className="size-3.5" aria-hidden="true" />
            Sign in
          </Link>
        )}
      </div>
    </header>
  )
}

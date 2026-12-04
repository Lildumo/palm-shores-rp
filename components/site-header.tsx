import Link from 'next/link'
import { headers } from 'next/headers'
import { DiscordIcon, Logo } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { UserMenu } from '@/components/user-menu'
import { getSession } from '@/lib/auth'
import { site } from '@/lib/site'

export async function SiteHeader() {
  const session = await getSession(await headers())
  const user = session?.user

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4">
        <Link href="/">
          <Logo />
        </Link>
        {user ? (
          <UserMenu user={user} />
        ) : (
          <Button asChild size="sm" className="gap-1.5 bg-discord text-white hover:bg-discord/90">
            <Link href={site.signInUrl}>
              <DiscordIcon />
              Sign in
            </Link>
          </Button>
        )}
      </div>
    </header>
  )
}

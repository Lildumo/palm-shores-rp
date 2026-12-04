import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Logo } from '@/components/brand-icons'
import { DiscordSignInButton } from '@/components/discord-sign-in-button'
import { SiteHeader } from '@/components/site-header'
import { Skyline } from '@/components/skyline'
import { getSession } from '@/lib/auth'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: `Sign in — ${site.name}`,
  description: 'Link your Discord account to manage your vehicles, tags and ban appeals.',
}

export default async function SignInPage() {
  const session = await getSession(await headers())
  if (session?.user) redirect(site.accountUrl)

  return (
    <>
      <SiteHeader />
      <main className="relative isolate flex min-h-[calc(100svh-3.5rem)] items-center justify-center overflow-hidden px-4 py-16">
        <Skyline />
        <section
          aria-labelledby="sign-in-title"
          className="relative z-10 flex w-full max-w-sm flex-col gap-6 rounded-2xl border border-border bg-card/90 p-8 shadow-2xl backdrop-blur-md"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <Logo />
            <div className="flex flex-col gap-2">
              <h1 id="sign-in-title" className="text-2xl font-bold text-balance">
                Link your Discord
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                Your portal account is your Discord account. Sign in once and
                you stay signed in on this device.
              </p>
            </div>
          </div>
          <DiscordSignInButton />
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            We only read your Discord username, avatar and email.
          </p>
        </section>
      </main>
    </>
  )
}

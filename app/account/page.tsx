import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Car, Gavel, Tag } from 'lucide-react'
import { DiscordIcon } from '@/components/brand-icons'
import { SignOutButton } from '@/components/sign-out-button'
import { SiteHeader } from '@/components/site-header'
import { getSession } from '@/lib/auth'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: `Your account — ${site.name}`,
}

const tools = [
  { icon: Car, title: 'My vehicles', body: 'Manage the cars you own through CaliGarage.' },
  { icon: Tag, title: 'My tags', body: 'See your roles and in-game tags.' },
  { icon: Gavel, title: 'Ban appeal', body: 'Request a review of a ban on your account.' },
]

export default async function AccountPage() {
  const session = await getSession(await headers())
  if (!session?.user) redirect(site.signInUrl)
  const { user } = session

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-16">
        <section className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt=""
                width={64}
                height={64}
                className="size-16 rounded-full border-2 border-discord"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex size-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground"
              >
                {user.name.charAt(0).toUpperCase()}
              </span>
            )}
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <DiscordIcon className="size-4 text-discord" />
                Discord linked
              </p>
            </div>
          </div>
          <SignOutButton />
        </section>

        <section aria-labelledby="tools-title" className="flex flex-col gap-4">
          <h2 id="tools-title" className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Portal
          </h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {tools.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
                <Icon className="size-5 text-accent" aria-hidden="true" />
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                <span className="text-xs font-medium text-muted-foreground">Coming soon</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}

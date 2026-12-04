import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site'

const steps = [
  {
    title: 'Join the Discord',
    body: 'Read the rules first. Announcements and staff help are in there too.',
    cta: 'Open Discord',
    href: site.discordUrl,
    external: true,
  },
  {
    title: 'Connect on FiveM',
    body: `Open FiveM and connect to ${site.serverAddress}, or use the Connect button on this page.`,
    cta: 'Connect now',
    href: site.connectUrl,
    external: false,
  },
  {
    title: 'Sign in here',
    body: 'Log in with Discord to manage your vehicles and tags, or send a ban appeal.',
    cta: 'Sign in',
    href: site.signInUrl,
    external: false,
  },
]

export function HowToJoin() {
  return (
    <section aria-labelledby="join-title" className="px-4 py-24">
      <SectionHeading
        id="join-title"
        eyebrow="Getting started"
        title="How to join"
        description="No application. Three steps and you're in."
      />
      <ol className="relative mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-3">
        <span aria-hidden="true" className="absolute inset-x-8 top-1/2 hidden h-px bg-border md:block" />
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex flex-col gap-3 rounded-xl border border-border/70 bg-card p-5">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary/25 text-xs font-bold text-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-bold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            <a
              href={step.href}
              {...(step.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="mt-auto flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
            >
              {step.cta}
              <ArrowRight className="size-3" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

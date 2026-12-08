import { Logo } from '@/components/brand-icons'
import { CtaButtons } from '@/components/cta-buttons'
import { Skyline, Stars } from '@/components/skyline'
import { site } from '@/lib/site'

const columns = [
  { title: 'Community', links: [{ label: 'Discord', href: site.discordUrl }] },
  {
    title: 'Portal',
    links: [
      { label: 'Sign in', href: site.signInUrl },
      { label: 'Ban Appeal', href: site.banAppealUrl },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer>
      <section
        aria-labelledby="cta-title"
        className="relative flex min-h-[28rem] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-background via-[oklch(0.2_0.06_310)] to-[oklch(0.3_0.09_350)] px-4 pb-40 pt-20 text-center"
      >
        <Stars />
        <Skyline className="h-56 md:h-64" />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <h2 id="cta-title" className="text-balance text-4xl font-extrabold tracking-tight md:text-5xl">
            Hop on <span className="text-accent">tonight</span>
          </h2>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            The server is open to everyone. If you get stuck, ask in the Discord.
          </p>
          <div className="pt-2">
            <CtaButtons showAppeal={false} />
          </div>
        </div>
      </section>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 md:flex-row md:justify-between">
          <div className="flex flex-col gap-3">
            <Logo />
            <p className="text-xs text-muted-foreground">A Florida based FiveM roleplay server, open to everyone.</p>
          </div>
          <nav aria-label="Footer" className="flex gap-16">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{col.title}</p>
                {col.links.map((l) => (
                  <a key={l.label} href={l.href} className="text-sm text-foreground/90 hover:text-accent">
                    {l.label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="mx-auto flex max-w-5xl flex-col gap-2 border-t border-border/60 px-4 py-6 text-[11px] text-muted-foreground md:flex-row md:justify-between">
          <p>{'© 2026 New World RP · New World Gaming Network'}</p>
          <p>Not affiliated with Rockstar Games or Take-Two Interactive.</p>
        </div>
      </div>
    </footer>
  )
}

import { Gavel } from 'lucide-react'
import { DiscordIcon, FiveMMark } from '@/components/brand-icons'
import { site } from '@/lib/site'

const base =
  'flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

export function CtaButtons({ showAppeal = true }: { showAppeal?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a href={site.connectUrl} className={`${base} bg-primary text-primary-foreground shadow-lg shadow-primary/40 hover:bg-primary/85`}>
        <FiveMMark className="size-4" />
        Connect to server
      </a>
      <a
        href={site.discordUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-discord text-primary-foreground shadow-lg shadow-discord/30 hover:bg-discord/85`}
      >
        <DiscordIcon />
        Join the Discord
      </a>
      {showAppeal && (
        <a href={site.banAppealUrl} className={`${base} border border-border bg-secondary/80 text-secondary-foreground hover:bg-secondary`}>
          <Gavel className="size-4" aria-hidden="true" />
          Ban appeal
        </a>
      )}
    </div>
  )
}

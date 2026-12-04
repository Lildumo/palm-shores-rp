import { Gem, Heart, Users } from 'lucide-react'
import { site } from '@/lib/site'

const items = [
  { icon: Users, label: 'Players online', value: String(site.playersOnline), className: 'text-foreground' },
  { icon: Heart, label: 'Server', value: 'Online', className: 'text-online' },
  { icon: Gem, label: 'Connect', value: site.serverAddress, className: 'text-foreground' },
]

export function StatusStrip() {
  return (
    <section id="status" aria-label="Live server status" className="border-y border-border/60 bg-card/40">
      <dl className="mx-auto grid max-w-3xl grid-cols-3 gap-4 px-4 py-6 text-center">
        {items.map(({ icon: Icon, label, value, className }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              <Icon className="size-3 text-accent" aria-hidden="true" />
              {label}
            </dt>
            <dd className={`truncate text-base font-bold md:text-lg ${className}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

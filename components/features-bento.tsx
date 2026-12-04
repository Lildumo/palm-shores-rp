import { CarFront, Landmark, MessagesSquare, ShieldCheck, Wrench } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const features = [
  {
    icon: CarFront,
    title: 'Custom cars',
    body: "Custom imports and emergency vehicles you won't find on a stock server. You buy and manage yours through CaliGarage in this portal.",
    tone: 'text-accent',
    span: 'md:col-span-2',
  },
  {
    icon: Landmark,
    title: 'Player economy',
    body: 'Businesses, jobs and property are run by players, not an NPC menu.',
    tone: 'text-sunset',
    span: '',
  },
  {
    icon: ShieldCheck,
    title: 'Serious, still fun',
    body: 'No whitelist, but there are rules and staff on hand. Stay in character and keep the scene going.',
    tone: 'text-online',
    span: '',
  },
  {
    icon: Wrench,
    title: 'Always being worked on',
    body: 'Our own dev team keeps adding vehicles, features and fixes.',
    tone: 'text-accent',
    span: 'md:col-span-2',
  },
  {
    icon: MessagesSquare,
    title: 'Discord and the portal',
    body: 'Most things happen in the Discord. This portal handles ban appeals, your vehicles and tags, and your account.',
    tone: 'text-destructive',
    span: 'md:col-span-2',
  },
]

export function FeaturesBento() {
  return (
    <section aria-labelledby="built-title" className="px-4 py-24">
      <SectionHeading
        id="built-title"
        eyebrow="On the server"
        title="What we've built"
        description="A few things worth knowing before you join."
      />
      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-4">
        {features.map(({ icon: Icon, title, body, tone, span }) => (
          <article
            key={title}
            className={`group flex flex-col gap-3 rounded-xl border border-border/70 bg-gradient-to-br from-card to-background p-6 transition-colors hover:border-accent/40 ${span}`}
          >
            <Icon className={`size-5 ${tone}`} aria-hidden="true" />
            <h3 className="font-bold">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

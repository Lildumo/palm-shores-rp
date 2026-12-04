'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { Flame, MapPin, Shield, Store, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

type Role = {
  id: string
  label: string
  title: string
  description: string
  tags: string[]
  image: string
  icon: LucideIcon
  tone: string
}

const roles: Role[] = [
  {
    id: 'law',
    label: 'Law Enforcement',
    title: 'Protect and serve',
    description: 'Patrol the highways, run traffic stops and work cases with CHP, LSPD and the Sheriff. Every call can turn into a story.',
    tags: ['Patrol', 'Investigations', 'Pursuits'],
    image: '/roles/law.png',
    icon: Shield,
    tone: 'text-discord',
  },
  {
    id: 'fire',
    label: 'Fire & EMS',
    title: 'Answer the call',
    description: 'Respond to house fires, crashes and medical calls with SAFD. The scene carries on at the hospital.',
    tags: ['Fire calls', 'Medical RP', 'Search and rescue'],
    image: '/roles/fire.png',
    icon: Flame,
    tone: 'text-sunset',
  },
  {
    id: 'crime',
    label: 'Criminal Enterprise',
    title: 'Run the streets',
    description: 'Start a crew or join one. Deals, robberies and turf, with the police on the other side of it.',
    tags: ['Gangs and crews', 'Robberies and heists', 'Turf'],
    image: '/roles/crime.png',
    icon: MapPin,
    tone: 'text-accent',
  },
  {
    id: 'civ',
    label: 'Civilian & Business',
    title: 'Make a living',
    description: 'Get a job, open a shop, fix cars or run a club. Not every story needs a chase.',
    tags: ['Player-run businesses', 'Legal jobs', 'Nightlife'],
    image: '/roles/civilian.png',
    icon: Store,
    tone: 'text-online',
  },
]

export function RoleShowcase() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (active + delta + roles.length) % roles.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section aria-labelledby="roles-title" className="px-4 py-20">
      <SectionHeading id="roles-title" eyebrow="Pick a role" title="What do you want to play?" />

      <div className="relative mx-auto mt-10 aspect-[4/5] max-w-6xl overflow-hidden rounded-2xl border border-border/60 sm:aspect-[16/8]">
        {roles.map((role, i) => {
          const Icon = role.icon
          const isActive = i === active
          return (
            <div
              key={role.id}
              id={`panel-${role.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${role.id}`}
              hidden={!isActive}
              className="absolute inset-0 animate-in fade-in duration-500"
            >
              <Image
                src={role.image}
                alt=""
                fill
                priority={i === 0}
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="animate-in zoom-in-105 object-cover duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
              <div className="absolute inset-x-0 bottom-0 flex max-w-lg flex-col gap-3 p-6 md:p-10">
                <p className={cn('flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.25em]', role.tone)}>
                  <Icon className="size-3.5" aria-hidden="true" />
                  {role.label}
                </p>
                <h3 className="text-3xl font-extrabold tracking-tight md:text-5xl">{role.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-foreground/80">{role.description}</p>
                <ul className="flex flex-wrap gap-2 pt-1">
                  {role.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground/90 backdrop-blur">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>

      <div
        role="tablist"
        aria-label="Roles"
        onKeyDown={onKeyDown}
        className="mx-auto mt-6 flex max-w-fit flex-wrap justify-center gap-2"
      >
        {roles.map((role, i) => (
          <button
            key={role.id}
            ref={(el) => {
              tabRefs.current[i] = el
            }}
            id={`tab-${role.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`panel-${role.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest transition-colors focus-visible:ring-2 focus-visible:ring-ring',
              i === active
                ? 'border-foreground/30 bg-secondary text-foreground'
                : 'border-border text-muted-foreground hover:text-foreground',
            )}
          >
            {role.label}
          </button>
        ))}
      </div>
    </section>
  )
}

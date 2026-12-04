import { TreePalm } from 'lucide-react'
import { cn } from '@/lib/utils'

type Building = { left: number; width: number; height: number; spire?: boolean; back?: boolean }

const buildings: Building[] = [
  { left: 2, width: 6, height: 28, back: true },
  { left: 8, width: 5, height: 46, spire: true },
  { left: 13, width: 7, height: 34 },
  { left: 15, width: 4, height: 58, back: true },
  { left: 21, width: 6, height: 52 },
  { left: 27, width: 5, height: 40, spire: true },
  { left: 32, width: 8, height: 30 },
  { left: 39, width: 4, height: 24, back: true },
  { left: 43, width: 6, height: 44 },
  { left: 49, width: 7, height: 36 },
  { left: 53, width: 5, height: 62, back: true },
  { left: 57, width: 6, height: 50 },
  { left: 63, width: 5, height: 32 },
  { left: 67, width: 7, height: 42, spire: true },
  { left: 74, width: 5, height: 56, back: true },
  { left: 78, width: 6, height: 38 },
  { left: 84, width: 6, height: 26 },
  { left: 89, width: 5, height: 34, back: true },
]

const stars = Array.from({ length: 36 }, (_, i) => ({
  top: (i * 37) % 70,
  left: (i * 53 + 11) % 100,
  delay: (i % 7) * 0.6,
}))

export function Stars() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={i}
          className="animate-twinkle absolute size-0.5 rounded-full bg-foreground"
          style={{ top: `${s.top}%`, left: `${s.left}%`, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  )
}

export function Skyline({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-x-0 bottom-0 h-64 md:h-80', className)}>
      {buildings.map((b, i) => (
        <div
          key={i}
          className={cn('absolute bottom-0', b.back ? 'bg-foreground/5' : 'bg-skyline')}
          style={{ left: `${b.left}%`, width: `${b.width}%`, height: `${b.height}%` }}
        >
          {b.spire && (
            <span className="absolute -top-8 left-1/2 h-8 w-1/3 -translate-x-1/2 bg-skyline [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          )}
          {!b.back && (
            <div className="grid grid-cols-3 gap-2 p-2 opacity-40">
              {Array.from({ length: 6 }, (_, w) => (
                <span key={w} className={cn('h-1 rounded-[1px]', (w + i) % 4 === 0 ? 'bg-sunset/60' : 'bg-transparent')} />
              ))}
            </div>
          )}
        </div>
      ))}
      <TreePalm className="absolute bottom-0 left-0 size-28 fill-skyline text-skyline md:size-40" strokeWidth={1.5} />
      <TreePalm className="absolute bottom-0 right-0 size-28 -scale-x-100 fill-skyline text-skyline md:size-40" strokeWidth={1.5} />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-skyline" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}

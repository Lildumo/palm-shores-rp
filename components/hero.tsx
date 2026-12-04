import { ChevronDown } from 'lucide-react'
import { FiveMMark } from '@/components/brand-icons'
import { CtaButtons } from '@/components/cta-buttons'
import { Skyline, Stars } from '@/components/skyline'

export function Hero({ playersOnline = 0 }: { playersOnline?: number }) {
  return (
    <section
      id="top"
      className="relative -mt-14 flex min-h-svh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-background via-[oklch(0.2_0.06_310)] to-[oklch(0.3_0.09_350)] px-4 pt-14"
    >
      <Stars />
      <Skyline />
      <div className="relative z-10 flex max-w-2xl flex-col items-center gap-6 pb-32 text-center">
        <h1 className="animate-rise text-balance text-5xl font-extrabold leading-none tracking-tight md:text-7xl">
          Palm Shores
          <span className="mt-2 flex items-center justify-center gap-3">
            <FiveMMark className="size-10 md:size-14" />
            <span className="text-sunset">FiveM</span> RP
          </span>
        </h1>
        <p className="animate-rise max-w-md text-pretty leading-relaxed text-muted-foreground [animation-delay:120ms]">
          {"Anyone can join, there's no whitelist. Make a character and play it your way: police, fire and EMS, a crew, a business, or just a normal life."}
        </p>
        <p className="animate-rise flex items-center gap-2 rounded-full border border-online/30 bg-online/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-online [animation-delay:200ms]">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-online opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-online" />
          </span>
          {playersOnline} players online
        </p>
        <div className="animate-rise [animation-delay:280ms]">
          <CtaButtons />
        </div>
      </div>
      <a
        href="#status"
        aria-label="Scroll to server status"
        className="absolute bottom-6 z-10 text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronDown className="size-5 animate-bounce" />
      </a>
    </section>
  )
}

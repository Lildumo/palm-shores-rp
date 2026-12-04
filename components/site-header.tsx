import { LogIn } from 'lucide-react'
import { Logo } from '@/components/brand-icons'
import { site } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <a href="#top" aria-label={`${site.name} home`}>
          <Logo />
        </a>
        <a
          href={site.signInUrl}
          className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-colors hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <LogIn className="size-3.5" aria-hidden="true" />
          Sign in
        </a>
      </div>
    </header>
  )
}

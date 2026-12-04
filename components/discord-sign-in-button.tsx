'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { DiscordIcon } from '@/components/brand-icons'
import { signIn } from '@/lib/auth-client'

export function DiscordSignInButton({ callbackURL = '/account' }: { callbackURL?: string }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setError(null)

    // Discord refuses to load inside iframes, so embedded previews
    // continue the sign-in flow in a top-level tab.
    if (window.self !== window.top) {
      window.open(window.location.href, '_blank', 'noopener')
      return
    }

    setPending(true)
    const { error: signInError } = await signIn.social({
      provider: 'discord',
      callbackURL: `${window.location.origin}/account`,
    })

    if (signInError) {
      console.error('Discord sign-in failed', signInError)
      setError('Could not reach Discord. Please try again.')
      setPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className="flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-discord px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-discord/30 transition-colors hover:bg-discord/85 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70"
      >
        {pending ? (
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <DiscordIcon className="size-5" />
        )}
        {pending ? 'Redirecting to Discord…' : 'Continue with Discord'}
      </button>
      {error ? (
        <p role="alert" className="text-center text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}

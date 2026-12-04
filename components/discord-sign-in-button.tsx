'use client'

import { useState } from 'react'
import { DiscordIcon } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { signIn } from '@/lib/auth-client'

export function DiscordSignInButton({ callbackURL = '/account' }: { callbackURL?: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setLoading(true)
    setError(null)
    try {
      const res = await signIn.social({
        provider: 'discord',
        callbackURL: callbackURL.startsWith('http')
          ? callbackURL
          : `${window.location.origin}${callbackURL}`,
      })
      if (res?.error) {
        setError(`${res.error.code || res.error.status || 'Error'}: ${res.error.message || JSON.stringify(res.error)}`)
        setLoading(false)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected network error')
      setLoading(false)
    }
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <Button
        type="button"
        size="lg"
        disabled={loading}
        onClick={handleClick}
        className="w-full gap-2.5 bg-discord text-white hover:bg-discord/90"
      >
        <DiscordIcon />
        {loading ? 'Connecting to Discord…' : 'Continue with Discord'}
      </Button>
      {error && (
        <p role="alert" className="break-words rounded-md bg-destructive/15 p-2 text-center text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { DiscordIcon } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { signOut } from '@/lib/auth-client'

type BanAppealFormProps = {
  discordName: string
  discordId: string
  discordImage: string | null
}

export function BanAppealForm({
  discordName,
  discordId,
  discordImage,
}: BanAppealFormProps) {
  const [characterName, setCharacterName] = useState('')
  const [banReason, setBanReason] = useState('')
  const [appealMessage, setAppealMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch('/api/ban-appeal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          discordName,
          discordId,
          characterName,
          banReason,
          appealMessage,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Failed to submit ban appeal')
      } else {
        setSubmitted(true)
      }
    } catch {
      setError('Network error while submitting appeal')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleSwitchAccount() {
    await signOut()
    window.location.href = '/sign-in?next=/ban-appeal'
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-online/30 bg-card/70 p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-online" />
        <h1 className="mt-3 text-xl font-extrabold">Ban Appeal Submitted</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks, <span className="font-semibold text-foreground">{discordName}</span>. Your appeal has been logged for Palm Shores RP staff review and we&apos;ll follow up via Discord.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
          Account Review
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
          Submit a Ban Appeal
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Provide clear details about your ban. Staff review appeals regularly and follow up via Discord.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-border/70 bg-card/60 p-6 md:p-8"
      >
        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground">
              Discord Account
            </label>
            <button
              type="button"
              onClick={handleSwitchAccount}
              className="text-[11px] font-medium text-accent hover:underline"
            >
              Switch Discord account
            </button>
          </div>
          <div className="mt-1.5 flex items-center justify-between rounded-xl border border-border/80 bg-background/80 px-3.5 py-2.5">
            <div className="flex items-center gap-3">
              {discordImage ? (
                <img
                  src={discordImage}
                  alt={discordName}
                  className="size-8 rounded-full object-cover"
                />
              ) : (
                <div className="flex size-8 items-center justify-center rounded-full bg-discord/20 text-discord">
                  <DiscordIcon className="size-4" />
                </div>
              )}
              <div>
                <p className="text-sm font-bold leading-none text-foreground">
                  {discordName}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {discordId ? `ID: ${discordId}` : 'Linked via Discord OAuth'}
                </p>
              </div>
            </div>
            <span className="rounded-md bg-online/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-online">
              Verified
            </span>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground">
            In-Game Character / Steam Name
          </label>
          <input
            type="text"
            required
            value={characterName}
            onChange={(e) => setCharacterName(e.target.value)}
            placeholder="e.g. Marcus Vance"
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground">
            Reason Listed on Ban Screen
          </label>
          <input
            type="text"
            required
            value={banReason}
            onChange={(e) => setBanReason(e.target.value)}
            placeholder="e.g. RDM / Combat Logging"
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground">
            Why should your ban be lifted?
          </label>
          <textarea
            required
            rows={5}
            value={appealMessage}
            onChange={(e) => setAppealMessage(e.target.value)}
            placeholder="Explain your side of what happened and any clips/evidence links..."
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        {error && (
          <p className="rounded-lg bg-destructive/15 p-3 text-xs text-destructive">
            {error}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="w-full gap-2 font-bold"
        >
          <Send className="size-4" />
          {submitting ? 'Submitting Appeal...' : 'Submit Ban Appeal'}
        </Button>
      </form>
    </div>
  )
}

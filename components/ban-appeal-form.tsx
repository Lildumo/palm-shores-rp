'use client'

import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function BanAppealForm({ userName }: { userName: string }) {
  const [characterName, setCharacterName] = useState('')
  const [banReason, setBanReason] = useState('')
  const [explanation, setExplanation] = useState('')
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
        body: JSON.stringify({ characterName, banReason, explanation }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Failed to submit ban appeal')
      }

      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-online/30 bg-online/10 p-6 text-center">
        <CheckCircle2 className="mx-auto size-8 text-online" />
        <h2 className="mt-3 text-lg font-bold">Appeal Submitted</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Thanks, {userName}. Your appeal has been logged for staff review. Watch Discord for updates.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border/70 bg-card/60 p-6">
      <div>
        <label className="block text-xs font-semibold text-foreground">
          Discord Account
        </label>
        <input
          type="text"
          disabled
          value={userName}
          className="mt-1.5 w-full rounded-lg border border-border bg-background/60 px-3 py-2 text-sm text-muted-foreground"
        />
      </div>

      <div>
        <label htmlFor="characterName" className="block text-xs font-semibold text-foreground">
          In-Game Character / Steam Name
        </label>
        <input
          id="characterName"
          type="text"
          required
          value={characterName}
          onChange={(e) => setCharacterName(e.target.value)}
          placeholder="e.g. Marcus Vance"
          className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="banReason" className="block text-xs font-semibold text-foreground">
          Reason Listed on Ban Screen
        </label>
        <input
          id="banReason"
          type="text"
          required
          value={banReason}
          onChange={(e) => setBanReason(e.target.value)}
          placeholder="e.g. RDM / Combat Logging"
          className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="explanation" className="block text-xs font-semibold text-foreground">
          Why should your ban be lifted?
        </label>
        <textarea
          id="explanation"
          rows={5}
          required
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          placeholder="Explain your side of what happened and any clips/evidence links..."
          className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </div>

      {error && (
        <p className="rounded-md bg-destructive/15 p-2.5 text-xs text-destructive">{error}</p>
      )}

      <Button type="submit" disabled={submitting} className="w-full gap-2">
        <Send className="size-4" />
        {submitting ? 'Submitting Appeal...' : 'Submit Ban Appeal'}
      </Button>
    </form>
  )
}

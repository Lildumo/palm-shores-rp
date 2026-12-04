'use client'

import { useState } from 'react'
import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export type BanAppealRecord = {
  id: string
  user_id: string
  discord_name: string
  discord_id: string
  character_name: string
  ban_reason: string
  appeal_message: string
  status: string
  staff_response: string | null
  reviewed_by: string | null
  reviewed_at: string | null
  created_at: string
}

type QueueProps = {
  appeals: BanAppealRecord[]
  staffDisplayName: string
  onUpdated: (updated: BanAppealRecord) => void
}

export function BanAppealQueue({ appeals, staffDisplayName, onUpdated }: QueueProps) {
  const [filter, setFilter] = useState<'pending' | 'approved' | 'denied' | 'all'>('pending')
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({})
  const [reviewingId, setReviewingId] = useState<string | null>(null)
  const [reviewError, setReviewError] = useState<string | null>(null)

  const filtered = filter === 'all' ? appeals : appeals.filter((a) => a.status === filter)

  async function handleDecision(id: string, status: 'approved' | 'denied') {
    setReviewingId(id)
    setReviewError(null)
    try {
      const res = await fetch('/api/ban-appeal', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, staffResponse: replyDrafts[id] || '' }),
      })
      const data = await res.json()
      if (!res.ok) {
        setReviewError(data.error || 'Failed to update appeal')
      } else if (data.appeal) {
        onUpdated(data.appeal)
      }
    } catch {
      setReviewError('Network error while saving decision')
    } finally {
      setReviewingId(null)
    }
  }

  return (
    <section className="space-y-4 rounded-2xl border border-primary/40 bg-card/70 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-accent">
            <ShieldCheck className="size-3.5" />
            PSRP | Ban Perms — {staffDisplayName}
          </p>
          <h2 className="mt-1 text-xl font-extrabold tracking-tight">Ban Appeal Review Queue</h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['pending', 'approved', 'denied', 'all'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize transition-colors ${
                filter === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border/70 bg-background/60 text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {reviewError && (
        <p className="rounded-lg bg-destructive/15 p-3 text-xs text-destructive">{reviewError}</p>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border/60 bg-background/40 p-8 text-center text-xs text-muted-foreground">
          No {filter === 'all' ? '' : filter} ban appeals right now.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((appeal) => (
            <article
              key={appeal.id}
              className="space-y-4 rounded-xl border border-border/80 bg-background/70 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-foreground">
                    {appeal.discord_name}{' '}
                    {appeal.discord_id && (
                      <span className="font-normal text-xs text-muted-foreground">
                        ({appeal.discord_id})
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Character / Steam:{' '}
                    <span className="font-semibold text-foreground">
                      {appeal.character_name || 'N/A'}
                    </span>{' '}
                    · Reason:{' '}
                    <span className="font-semibold text-sunset">{appeal.ban_reason}</span>
                  </p>
                </div>

                <span
                  className={`rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    appeal.status === 'approved'
                      ? 'bg-online/15 text-online'
                      : appeal.status === 'denied'
                        ? 'bg-destructive/15 text-destructive'
                        : 'bg-sunset/15 text-sunset'
                  }`}
                >
                  {appeal.status}
                </span>
              </div>

              <p className="whitespace-pre-line rounded-lg border border-border/60 bg-card/50 p-3 text-xs leading-relaxed text-foreground">
                {appeal.appeal_message}
              </p>

              {appeal.reviewed_by && (
                <div className="rounded-lg border border-border/70 bg-secondary/40 p-3 text-xs">
                  <p className="font-bold text-accent">{appeal.reviewed_by}:</p>
                  <p className="mt-1 whitespace-pre-line text-foreground">
                    {appeal.staff_response || 'No written response provided.'}
                  </p>
                </div>
              )}

              <div className="space-y-2.5">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Response as <span className="text-foreground">{staffDisplayName}:</span>
                </label>
                <textarea
                  rows={2}
                  value={replyDrafts[appeal.id] ?? appeal.staff_response ?? ''}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({ ...prev, [appeal.id]: e.target.value }))
                  }
                  placeholder="Type a message to the player (optional)..."
                  className="w-full rounded-lg border border-border bg-card px-3 py-2 text-xs outline-none focus:border-primary"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    disabled={reviewingId === appeal.id}
                    onClick={() => handleDecision(appeal.id, 'approved')}
                    className="gap-1.5 bg-online font-bold text-background hover:bg-online/90"
                  >
                    <CheckCircle2 className="size-3.5" />
                    {reviewingId === appeal.id ? 'Saving...' : 'Approve & Unban'}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    disabled={reviewingId === appeal.id}
                    onClick={() => handleDecision(appeal.id, 'denied')}
                    className="gap-1.5 font-bold"
                  >
                    <XCircle className="size-3.5" />
                    Deny Appeal
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}


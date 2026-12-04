'use client'

import { useState } from 'react'
import { MessageSquare, Plus, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Post = {
  id: number
  authorName: string
  authorImage: string | null
  category: string
  title: string
  body: string
  createdAt: string
}

const categories = ['All', 'Announcements', 'Server Rules', 'Suggestions', 'General']

export function ForumsBoard({ initialPosts }: { initialPosts: Post[] }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showNewPost, setShowNewPost] = useState(false)
  const [category, setCategory] = useState('General')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((p) => p.category === selectedCategory)

  async function handleCreatePost(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch('/api/forums', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, title, body }),
      })
      if (res.ok) {
        const data = await res.json()
        setPosts([data.post, ...posts])
        setTitle('')
        setBody('')
        setShowNewPost(false)
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
            Community Hub
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">
            Palm Shores RP Forums
          </h1>
        </div>
        <Button onClick={() => setShowNewPost(!showNewPost)} className="gap-2">
          <Plus className="size-4" />
          New Thread
        </Button>
      </div>

      {showNewPost && (
        <form
          onSubmit={handleCreatePost}
          className="space-y-4 rounded-xl border border-accent/40 bg-card/80 p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              >
                {categories.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold">Thread Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What's on your mind?"
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold">Message</label>
            <textarea
              rows={4}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your post..."
              className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setShowNewPost(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting} className="gap-2">
              <Send className="size-3.5" />
              {submitting ? 'Posting...' : 'Publish Thread'}
            </Button>
          </div>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === cat
                ? 'bg-primary text-primary-foreground'
                : 'border border-border/70 bg-card/50 text-muted-foreground hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredPosts.length === 0 ? (
          <div className="rounded-xl border border-border/70 bg-card/40 p-10 text-center">
            <MessageSquare className="mx-auto size-7 text-muted-foreground" />
            <p className="mt-2 font-semibold">No threads yet</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Click &ldquo;New Thread&rdquo; above to start the first discussion in Palm Shores RP.
            </p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-xl border border-border/70 bg-card/60 p-5 transition-colors hover:border-border"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-accent">
                    {post.category}
                  </span>
                  <span className="font-semibold text-foreground">{post.authorName}</span>
                </div>
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
              <h2 className="mt-2 text-base font-bold text-foreground">{post.title}</h2>
              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {post.body}
              </p>
            </article>
          ))
        )}
      </div>
    </div>
  )
}

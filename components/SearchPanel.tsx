'use client'

import { useState } from 'react'
import type { Candidate } from '@/types'

const DEFAULT_QUERY =
  'software developer or CS student who is active on Twitter/X, posts developer memes and technical content, builds open source projects or shares coding experiments, engages with the tech/dev community — but is NOT a professional social media manager or marketer'

interface Props {
  onResults: (candidates: Candidate[]) => void
  onSetupRequired: () => void
}

export default function SearchPanel({ onResults, onSetupRequired }: Props) {
  const [query, setQuery] = useState(DEFAULT_QUERY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSearch() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      })
      const data = await res.json()

      if (data.setupRequired) {
        onSetupRequired()
        return
      }
      if (!res.ok) {
        setError(data.error ?? 'Search failed')
        return
      }

      onResults(data.candidates ?? [])
    } catch {
      setError('Network error — please try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-3 py-1 mb-4">
          Powered by Apify · Twitter/X
        </div>
        <h1 className="text-3xl font-bold text-[#e8eaf0] mb-3">
          Find your next Social Media Manager
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed">
          Exa searches Twitter/X for CS-background personalities — developers, students, and builders
          who post memes and engage authentically with the developer community.
        </p>
      </div>

      <div className="rounded-xl border border-[#1e2030] bg-[#111218] p-6 flex flex-col gap-5">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">
            Search query (editable)
          </label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={4}
            className="w-full bg-[#0d0f1a] border border-[#1e2030] rounded-lg px-3 py-2.5 text-sm text-[#e8eaf0] placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 resize-none leading-relaxed"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
            ~45 candidates
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            AI-generated summaries
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
            Results in seconds
          </span>
        </div>

        {error && (
          <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          onClick={handleSearch}
          disabled={loading || !query.trim()}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Searching...
            </span>
          ) : (
            'Find Candidates'
          )}
        </button>
      </div>
    </div>
  )
}

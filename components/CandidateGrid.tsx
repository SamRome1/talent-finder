'use client'

import { useState, useMemo } from 'react'
import type { Candidate, FilterState } from '@/types'
import CandidateCard from './CandidateCard'

function followerToNumber(range: string): number {
  if (!range) return 0
  const match = range.match(/(\d+(?:\.\d+)?)\s*([KkMm]?)/)
  if (!match) return 0
  const num = parseFloat(match[1])
  const unit = match[2].toUpperCase()
  if (unit === 'M') return num * 1_000_000
  if (unit === 'K') return num * 1_000
  return num
}

const FOLLOWER_THRESHOLDS: Record<string, number> = {
  any: 0,
  '1k': 1000,
  '5k': 5000,
  '10k': 10000,
  '50k': 50000,
}

interface Props {
  candidates: Candidate[]
}

export default function CandidateGrid({ candidates }: Props) {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    minFollowers: 'any',
    topic: '',
    sortKey: 'name',
    sortDir: 'asc',
  })

  const filtered = useMemo(() => {
    let list = [...candidates]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.twitterHandle.toLowerCase().includes(q) ||
          c.bio.toLowerCase().includes(q) ||
          c.topics.some((t) => t.toLowerCase().includes(q)) ||
          c.whyGoodFit.toLowerCase().includes(q)
      )
    }

    if (filters.topic) {
      const t = filters.topic.toLowerCase()
      list = list.filter((c) =>
        c.topics.some((topic) => topic.toLowerCase().includes(t))
      )
    }

    const threshold = FOLLOWER_THRESHOLDS[filters.minFollowers] ?? 0
    if (threshold > 0) {
      list = list.filter((c) => followerToNumber(c.followerRange) >= threshold)
    }

    list.sort((a, b) => {
      let cmp = 0
      if (filters.sortKey === 'name') {
        cmp = a.name.localeCompare(b.name)
      } else {
        cmp = followerToNumber(a.followerRange) - followerToNumber(b.followerRange)
      }
      return filters.sortDir === 'asc' ? cmp : -cmp
    })

    return list
  }, [candidates, filters])

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-6 items-center">
        <input
          type="text"
          placeholder="Search by name, bio, topics..."
          value={filters.search}
          onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          className="flex-1 min-w-[200px] bg-[#111218] border border-[#1e2030] rounded-lg px-3 py-2 text-sm text-[#e8eaf0] placeholder-gray-600 focus:outline-none focus:border-cyan-500/50"
        />
        <input
          type="text"
          placeholder="Filter by topic..."
          value={filters.topic}
          onChange={(e) => setFilters((f) => ({ ...f, topic: e.target.value }))}
          className="w-40 bg-[#111218] border border-[#1e2030] rounded-lg px-3 py-2 text-sm text-[#e8eaf0] placeholder-gray-600 focus:outline-none focus:border-cyan-500/50"
        />
        <select
          value={filters.minFollowers}
          onChange={(e) =>
            setFilters((f) => ({ ...f, minFollowers: e.target.value as FilterState['minFollowers'] }))
          }
          className="bg-[#111218] border border-[#1e2030] rounded-lg px-3 py-2 text-sm text-[#e8eaf0] focus:outline-none focus:border-cyan-500/50"
        >
          <option value="any">Any followers</option>
          <option value="1k">1K+</option>
          <option value="5k">5K+</option>
          <option value="10k">10K+</option>
          <option value="50k">50K+</option>
        </select>
        <select
          value={`${filters.sortKey}-${filters.sortDir}`}
          onChange={(e) => {
            const [key, dir] = e.target.value.split('-') as [FilterState['sortKey'], FilterState['sortDir']]
            setFilters((f) => ({ ...f, sortKey: key, sortDir: dir }))
          }}
          className="bg-[#111218] border border-[#1e2030] rounded-lg px-3 py-2 text-sm text-[#e8eaf0] focus:outline-none focus:border-cyan-500/50"
        >
          <option value="name-asc">Name A–Z</option>
          <option value="name-desc">Name Z–A</option>
          <option value="followerRange-desc">Most followers</option>
          <option value="followerRange-asc">Fewest followers</option>
        </select>
        <span className="text-sm text-gray-500 ml-auto">
          {filtered.length} of {candidates.length} candidates
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          No candidates match your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => (
            <CandidateCard key={c.id} candidate={c} />
          ))}
        </div>
      )}
    </div>
  )
}

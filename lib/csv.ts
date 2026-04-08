import type { Candidate } from '@/types'

const COLUMNS = [
  'Name',
  'Twitter Handle',
  'Twitter URL',
  'Follower Range',
  'Topics',
  'Bio',
  'Why Good Fit for Supabase',
  'Source URL',
]

function escape(value: string): string {
  return `"${(value ?? '').replace(/"/g, '""')}"`
}

export function candidatesToCSV(candidates: Candidate[]): string {
  const header = COLUMNS.join(',')
  const rows = candidates.map((c) =>
    [
      escape(c.name),
      escape(c.twitterHandle),
      escape(c.twitterUrl),
      escape(c.followerRange),
      escape(c.topics.join('; ')),
      escape(c.bio),
      escape(c.whyGoodFit),
      escape(c.sourceUrl),
    ].join(',')
  )
  return [header, ...rows].join('\n')
}

export interface Candidate {
  id: string
  name: string
  twitterHandle: string
  twitterUrl: string
  bio: string
  followerRange: string
  topics: string[]
  whyGoodFit: string
  sourceUrl: string
}

export type SearchStatus = 'idle' | 'loading' | 'completed' | 'failed'

export interface FilterState {
  search: string
  minFollowers: 'any' | '1k' | '5k' | '10k' | '50k'
  topic: string
  sortKey: 'name' | 'followerRange'
  sortDir: 'asc' | 'desc'
}

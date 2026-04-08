import type { Candidate } from '@/types'

const APIFY_BASE = 'https://api.apify.com/v2'
const ACTOR_ID = 'watcher.data~search-x-by-keywords'

function apifyToken(): string {
  const token = process.env.APIFY_TOKEN
  if (!token) throw new Error('APIFY_TOKEN is not configured')
  return token
}

const DEFAULT_KEYWORD_SETS = [
  'developer memes programming humor CS',
  'software engineer building in public open source',
  'computer science student side project indie hacker',
]

interface ApifyTweetResult {
  author?: string        // "@handle"
  author_name?: string   // display name
  raw_data?: {
    user?: {
      userId?: string
      username?: string   // "@handle"
      userFullName?: string
      description?: string
      totalFollowers?: number
      totalFollowing?: number
      totalTweets?: number
      url?: string
      location?: string
      isBlueVerified?: boolean
      profileImageUrl?: string
    }
  }
  [key: string]: unknown
}

export async function searchXUsers(customKeywords?: string): Promise<Candidate[]> {
  const keywordSets = customKeywords ? [customKeywords] : DEFAULT_KEYWORD_SETS
  const token = apifyToken()

  const requests = keywordSets.map((keywords) =>
    fetch(
      `${APIFY_BASE}/acts/${ACTOR_ID}/run-sync-get-dataset-items?token=${token}&timeout=120`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          keywords: [keywords],
          count: 20,
        }),
      }
    ).then(async (res) => {
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Apify actor failed: ${res.status} ${text}`)
      }
      return res.json() as Promise<ApifyTweetResult[]>
    })
  )

  const responses = await Promise.all(requests)
  const allTweets = responses.flat()

  // Extract unique users from tweet authors, deduplicate by userId
  const seen = new Set<string>()
  const candidates: Candidate[] = []

  for (const tweet of allTweets) {
    const user = tweet.raw_data?.user
    if (!user) continue
    const userId = user.userId ?? user.username ?? ''
    if (!userId || seen.has(userId)) continue
    seen.add(userId)
    candidates.push(normalizeUser(user, tweet))
  }

  return candidates
}

function normalizeUser(
  user: NonNullable<NonNullable<ApifyTweetResult['raw_data']>['user']>,
  tweet: ApifyTweetResult
): Candidate {
  const handle = user.username ?? tweet.author ?? ''
  const cleanHandle = handle.startsWith('@') ? handle : handle ? `@${handle}` : ''
  const name = user.userFullName ?? tweet.author_name ?? cleanHandle.replace('@', '') ?? 'Unknown'
  const profileUrl = user.url ?? (handle ? `https://x.com/${handle.replace('@', '')}` : '')
  const followers = user.totalFollowers ?? 0

  return {
    id: user.userId ?? handle,
    name,
    twitterHandle: cleanHandle,
    twitterUrl: profileUrl,
    bio: user.description ?? '',
    followerRange: toFollowerRange(followers),
    topics: [],
    whyGoodFit: '',
    sourceUrl: profileUrl,
  }
}

function toFollowerRange(n: number): string {
  if (n >= 1_000_000) return '1M+'
  if (n >= 100_000) return '100K+'
  if (n >= 50_000) return '50K–100K'
  if (n >= 10_000) return '10K–50K'
  if (n >= 5_000) return '5K–10K'
  if (n >= 1_000) return '1K–5K'
  if (n > 0) return '<1K'
  return 'Unknown'
}

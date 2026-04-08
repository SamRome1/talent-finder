import type { Candidate } from '@/types'

const EXA_BASE = 'https://api.exa.ai'

function exaHeaders(): HeadersInit {
  const key = process.env.EXA_API_KEY
  if (!key) throw new Error('EXA_API_KEY is not configured')
  return {
    'x-api-key': key,
    'Content-Type': 'application/json',
  }
}

interface ExaSearchResult {
  url: string
  title: string
  author?: string
  text?: string
  summary?: string
  highlights?: string[]
}

interface ExaSearchResponse {
  results: ExaSearchResult[]
}

const SEARCH_QUERIES = [
  'software developer or CS student who posts developer memes, funny programming content, and builds side projects on Twitter',
  'computer science engineer with an engaging Twitter presence who posts open source projects and technical humor',
  'developer who posts viral coding content and genuinely engages with the tech community on Twitter or X',
]

export async function searchCandidates(customQuery?: string): Promise<Candidate[]> {
  const queries = customQuery ? [customQuery] : SEARCH_QUERIES

  const requests = queries.map((query) =>
    fetch(`${EXA_BASE}/search`, {
      method: 'POST',
      headers: exaHeaders(),
      body: JSON.stringify({
        query,
        type: 'neural',
        numResults: 15,
        includeDomains: ['twitter.com', 'x.com'],
        contents: {
          text: { maxCharacters: 800, verbosity: 'compact' },
          summary: {
            query:
              'Why would this person be a strong Social Media Manager for Supabase, an open source Postgres developer platform? Focus on their content style, technical credibility, and community engagement.',
          },
        },
      }),
    }).then(async (res) => {
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Exa search failed: ${res.status} ${text}`)
      }
      return res.json() as Promise<ExaSearchResponse>
    })
  )

  const responses = await Promise.all(requests)
  const allResults = responses.flatMap((r) => r.results)

  // Deduplicate by URL
  const seen = new Set<string>()
  const unique = allResults.filter((r) => {
    if (seen.has(r.url)) return false
    seen.add(r.url)
    return true
  })

  return unique.map(normalizeCandidate)
}

function normalizeCandidate(result: ExaSearchResult): Candidate {
  // Extract handle from URL: twitter.com/username or x.com/username
  const handleMatch = result.url.match(/(?:twitter|x)\.com\/([^/?#]+)/)
  const rawHandle = handleMatch ? handleMatch[1] : ''
  // Filter out non-profile paths
  const skipPaths = new Set(['search', 'explore', 'home', 'notifications', 'messages', 'i'])
  const handle = rawHandle && !skipPaths.has(rawHandle) ? `@${rawHandle}` : ''

  // Extract name: titles like "John Doe (@johndoe) / Twitter" or "John Doe | X"
  const nameMatch = result.title?.match(/^([^(@|/]+)/)
  const name = nameMatch ? nameMatch[1].trim() : result.author ?? rawHandle ?? 'Unknown'

  // Try to extract follower count from text: "10.5K Followers" or "10,500 followers"
  const followerMatch = result.text?.match(/(\d[\d,.]*[KkMm]?)\s+[Ff]ollowers/)
  let followerRange = 'Unknown'
  if (followerMatch) {
    const raw = followerMatch[1].replace(/,/g, '')
    const num = parseFloat(raw) * (raw.match(/[Kk]/) ? 1000 : raw.match(/[Mm]/) ? 1_000_000 : 1)
    if (num >= 100_000) followerRange = '100K+'
    else if (num >= 50_000) followerRange = '50K–100K'
    else if (num >= 10_000) followerRange = '10K–50K'
    else if (num >= 5_000) followerRange = '5K–10K'
    else if (num >= 1_000) followerRange = '1K–5K'
    else followerRange = '<1K'
  }

  // Extract bio: first meaningful line of text that isn't a tweet
  const bio = extractBio(result.text ?? '')

  return {
    id: result.url,
    name,
    twitterHandle: handle,
    twitterUrl: result.url,
    bio,
    followerRange,
    topics: [],
    whyGoodFit: result.summary ?? '',
    sourceUrl: result.url,
  }
}

function extractBio(text: string): string {
  // Twitter profile text typically starts with the bio before tweets
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)
  // Take the first substantive line that looks like a bio (not a URL, not a date, not a retweet marker)
  for (const line of lines.slice(0, 6)) {
    if (line.startsWith('http') || line.startsWith('RT ') || /^\d{1,2}\/\d{1,2}/.test(line)) continue
    if (line.length > 20 && line.length < 300) return line
  }
  return lines[0] ?? ''
}

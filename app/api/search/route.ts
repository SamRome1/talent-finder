import { searchXUsers } from '@/lib/apify'

export async function POST(request: Request) {
  if (!process.env.APIFY_TOKEN) {
    return Response.json({ error: 'APIFY_TOKEN is not configured', setupRequired: true }, { status: 400 })
  }

  let query: string | undefined
  try {
    const body = await request.json()
    query = body.query
  } catch {
    // No body — use default keyword sets
  }

  try {
    const candidates = await searchXUsers(query)
    return Response.json({ candidates })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return Response.json({ error: message }, { status: 502 })
  }
}

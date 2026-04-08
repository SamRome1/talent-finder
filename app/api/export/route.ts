import type { NextRequest } from 'next/server'
import type { Candidate } from '@/types'
import { candidatesToCSV } from '@/lib/csv'

export async function POST(request: NextRequest) {
  let candidates: Candidate[]
  try {
    const body = await request.json()
    candidates = body.candidates
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!Array.isArray(candidates)) {
    return Response.json({ error: 'candidates must be an array' }, { status: 400 })
  }

  const csv = candidatesToCSV(candidates)
  const date = new Date().toISOString().split('T')[0]

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="supabase-candidates-${date}.csv"`,
    },
  })
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Candidate, SearchStatus } from '@/types'
import SearchPanel from '@/components/SearchPanel'
import CandidateGrid from '@/components/CandidateGrid'
import ExportButton from '@/components/ExportButton'

export default function FinderPage() {
  const router = useRouter()
  const [status, setStatus] = useState<SearchStatus>('idle')
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [error, setError] = useState<string | null>(null)

  function handleResults(results: Candidate[]) {
    setCandidates(results)
    setStatus('completed')
  }

  function handleSetupRequired() {
    router.push('/setup')
  }

  function handleReset() {
    setStatus('idle')
    setCandidates([])
    setError(null)
  }

  return (
    <div>
      {status === 'idle' && (
        <SearchPanel onResults={handleResults} onSetupRequired={handleSetupRequired} />
      )}

      {status === 'failed' && (
        <div className="max-w-2xl mx-auto rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center">
          <p className="text-red-400 text-sm mb-4">{error ?? 'An error occurred'}</p>
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-lg bg-[#111218] border border-[#1e2030] text-sm text-[#e8eaf0] hover:border-cyan-500/50 transition-colors"
          >
            Try again
          </button>
        </div>
      )}

      {status === 'completed' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-[#e8eaf0]">Candidates</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                {candidates.length} potential Social Media Managers found
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ExportButton candidates={candidates} />
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-lg border border-[#1e2030] bg-[#111218] text-sm text-gray-400 hover:text-[#e8eaf0] hover:border-[#2a2d45] transition-colors"
              >
                New search
              </button>
            </div>
          </div>

          {candidates.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p>No candidates were returned. Try a different search query.</p>
              <button
                onClick={handleReset}
                className="mt-4 px-4 py-2 rounded-lg bg-[#111218] border border-[#1e2030] text-sm text-[#e8eaf0] hover:border-cyan-500/50 transition-colors"
              >
                Search again
              </button>
            </div>
          ) : (
            <CandidateGrid candidates={candidates} />
          )}
        </div>
      )}
    </div>
  )
}

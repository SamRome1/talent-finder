import type { Candidate } from '@/types'

function followerBadgeColor(range: string): string {
  const lower = range.toLowerCase()
  if (lower.includes('100k') || lower.includes('1m') || lower.includes('500k')) {
    return 'bg-purple-500/20 text-purple-300 border-purple-500/30'
  }
  if (lower.includes('50k') || lower.includes('100k')) {
    return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
  }
  if (lower.includes('10k') || lower.includes('20k') || lower.includes('30k') || lower.includes('40k')) {
    return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
  }
  return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
}

interface Props {
  candidate: Candidate
}

export default function CandidateCard({ candidate }: Props) {
  const badgeColor = followerBadgeColor(candidate.followerRange)

  return (
    <div className="rounded-xl border border-[#1e2030] bg-[#111218] p-5 flex flex-col gap-4 hover:border-[#2a2d45] transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <a
            href={candidate.twitterUrl || `https://twitter.com/${candidate.twitterHandle.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 font-mono text-sm hover:text-cyan-300 transition-colors"
          >
            {candidate.twitterHandle || '@unknown'}
          </a>
          <h3 className="text-[#e8eaf0] font-semibold text-base mt-0.5 leading-tight">
            {candidate.name}
          </h3>
        </div>
        {candidate.followerRange && candidate.followerRange !== 'Unknown' && (
          <span className={`text-xs px-2 py-0.5 rounded-full border whitespace-nowrap ${badgeColor}`}>
            {candidate.followerRange}
          </span>
        )}
      </div>

      {/* Bio */}
      {candidate.bio && (
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
          {candidate.bio}
        </p>
      )}

      {/* Topics */}
      {candidate.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {candidate.topics.slice(0, 5).map((topic) => (
            <span
              key={topic}
              className="text-xs px-2 py-0.5 rounded-full bg-[#1a1d2e] border border-[#2a2d45] text-gray-300"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      {/* Why good fit */}
      {candidate.whyGoodFit && (
        <div className="bg-[#0d0f1a] border border-[#1e2030] rounded-lg p-3">
          <p className="text-xs text-gray-400 leading-relaxed">
            <span className="text-gray-500 font-medium">Why Supabase: </span>
            {candidate.whyGoodFit}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto pt-1">
        <a
          href={candidate.twitterUrl || `https://twitter.com/${candidate.twitterHandle.replace('@', '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-cyan-400 transition-colors"
        >
          View on Twitter
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  )
}

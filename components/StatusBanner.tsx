interface StatusBannerProps {
  progress: number
  itemCount: number
}

export default function StatusBanner({ progress, itemCount }: StatusBannerProps) {
  return (
    <div className="rounded-xl border border-[#1e2030] bg-[#111218] p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500" />
        </span>
        <span className="text-sm font-medium text-[#e8eaf0]">
          Exa is finding candidates...
        </span>
        {itemCount > 0 && (
          <span className="ml-auto text-sm text-cyan-400 font-mono">
            {itemCount} found so far
          </span>
        )}
      </div>

      <div className="w-full h-2 bg-[#1e2030] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
          style={{ width: `${Math.max(progress, 3)}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-gray-500">
        This usually takes 1–5 minutes. You can leave this tab open — results will appear automatically.
      </p>
    </div>
  )
}

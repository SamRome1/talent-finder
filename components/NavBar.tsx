import Link from 'next/link'

export default function NavBar() {
  return (
    <nav className="border-b border-[#1e2030] bg-[#0a0b14]/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
            S
          </div>
          <Link href="/finder" className="font-semibold text-sm text-[#e8eaf0]">
            Supabase Talent Finder
          </Link>
        </div>
        <div className="flex items-center gap-6 text-sm text-gray-400">
          <Link href="/finder" className="hover:text-[#e8eaf0] transition-colors">
            Finder
          </Link>
          <a
            href="https://exa.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#e8eaf0] transition-colors"
          >
            Exa.ai
          </a>
        </div>
      </div>
    </nav>
  )
}

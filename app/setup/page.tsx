export default function SetupPage() {
  return (
    <div className="max-w-lg mx-auto py-12">
      <div className="rounded-xl border border-[#1e2030] bg-[#111218] p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center">
            <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 3a9 9 0 100 18A9 9 0 0012 3z" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-[#e8eaf0]">API Token Required</h1>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This app uses{' '}
          <a href="https://apify.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">
            Apify
          </a>{' '}
          to search Twitter/X for candidates. You need to configure your API token before searching.
        </p>

        <ol className="space-y-4 text-sm text-gray-300 mb-6">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs flex items-center justify-center font-bold">1</span>
            <span>
              Sign up at{' '}
              <a href="https://apify.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">
                apify.com
              </a>{' '}
              — the free tier gives you $5/month in credits, which is plenty.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs flex items-center justify-center font-bold">2</span>
            <span>
              Get your API token from{' '}
              <a href="https://console.apify.com/account/integrations" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">
                console.apify.com/account/integrations
              </a>
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs flex items-center justify-center font-bold">3</span>
            <span>
              Add it to <code className="text-cyan-300 bg-[#0d0f1a] px-1 py-0.5 rounded">.env.local</code> in the project root:
            </span>
          </li>
        </ol>

        <div className="bg-[#0d0f1a] border border-[#1e2030] rounded-lg p-4 mb-6">
          <code className="text-sm font-mono text-cyan-300">
            APIFY_TOKEN=your_token_here
          </code>
        </div>

        <ol className="space-y-4 text-sm text-gray-300 mb-8" start={4}>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs flex items-center justify-center font-bold">4</span>
            <span>
              Restart the dev server (<code className="text-cyan-300 bg-[#0d0f1a] px-1 py-0.5 rounded">npm run dev</code>) and return to the Finder.
            </span>
          </li>
        </ol>

        <a
          href="/finder"
          className="block w-full text-center py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Back to Finder
        </a>
      </div>
    </div>
  )
}

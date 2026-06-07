import { useState } from 'react'

export default function ApiKeyModal({ onSubmit, onDemoMode }) {
  const [key, setKey] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = () => {
    const trimmed = key.trim()
    if (!trimmed.startsWith('sk-ant-')) {
      setError('Key should start with sk-ant- — check and try again.')
      return
    }
    setError('')
    onSubmit(trimmed)
  }

  return (
    <div className="min-h-screen bg-mirror-bg flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm flex flex-col gap-8">
        {/* Logo */}
        <div className="text-center flex flex-col gap-2">
          <div className="text-6xl font-black tracking-tighter text-gradient-green">MIRROR</div>
          <div className="text-sm text-zinc-500 tracking-widest uppercase font-medium">
            AI Party Game · by ZYMIX
          </div>
        </div>

        {/* Card */}
        <div className="bg-mirror-card border border-mirror-border rounded-3xl p-6 flex flex-col gap-5">
          <div>
            <p className="text-white font-semibold text-lg mb-1">Add your AI</p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Enter your Anthropic API key to generate live drama. Your key stays on-device.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <input
              type="password"
              placeholder="sk-ant-..."
              value={key}
              onChange={(e) => { setKey(e.target.value); setError('') }}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 text-base focus:outline-none focus:border-mirror-green transition-colors"
            />
            {error && <p className="text-red-400 text-xs">{error}</p>}
          </div>

          <button
            onClick={handleSubmit}
            disabled={!key.trim()}
            className="w-full py-3.5 rounded-xl font-bold text-base text-white transition-all pressable disabled:opacity-40"
            style={{ background: '#1D9E75' }}
          >
            Play with AI →
          </button>
        </div>

        {/* Demo mode */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-3 w-full">
            <div className="flex-1 h-px bg-mirror-border" />
            <span className="text-zinc-600 text-xs">or</span>
            <div className="flex-1 h-px bg-mirror-border" />
          </div>

          <button
            onClick={onDemoMode}
            className="w-full max-w-sm py-3.5 rounded-xl font-bold text-base border border-mirror-border text-zinc-300 bg-transparent hover:bg-zinc-900 transition-all pressable"
          >
            ⚡ Demo Mode — Skip setup
          </button>
          <p className="text-zinc-600 text-xs text-center">
            Pre-loads 3 characters. No API key needed. Perfect for a quick stage demo.
          </p>
        </div>
      </div>
    </div>
  )
}

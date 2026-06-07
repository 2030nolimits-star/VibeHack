export default function VerdictCard({ players, verdicts, scenario, winner }) {
  const date = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const sortedVerdicts = [...verdicts].sort((a, b) => b.accuracy - a.accuracy)

  return (
    <div
      id="verdict-card"
      className="verdict-card-brand rounded-3xl overflow-hidden w-full max-w-sm mx-auto"
      style={{ fontFamily: 'inherit' }}
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4" style={{ borderBottom: '1px solid rgba(29,158,117,0.2)' }}>
        <div className="flex items-start justify-between">
          <div>
            <div className="text-2xl font-black tracking-tight text-gradient-green">MIRROR</div>
            <div className="text-xs text-zinc-600 tracking-widest uppercase mt-0.5">by ZYMIX</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-zinc-600">{date}</div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Scenario</div>
          <div className="text-white font-semibold text-base leading-snug">"{scenario}"</div>
        </div>
      </div>

      {/* Results */}
      <div className="px-6 py-4 flex flex-col gap-3">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">The Verdict</div>
        {sortedVerdicts.map((v, i) => {
          const player = players.find((p) => p.name === v.name)
          const color = player?.color?.bg || '#555'
          const isWinner = v.name === winner?.name
          const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'

          return (
            <div
              key={v.name}
              className="rounded-2xl p-4"
              style={{
                background: isWinner
                  ? 'rgba(29,158,117,0.08)'
                  : 'rgba(255,255,255,0.03)',
                border: isWinner
                  ? '1px solid rgba(29,158,117,0.35)'
                  : '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{medal}</span>
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: color }}
                  >
                    {v.name.slice(0, 1)}
                  </div>
                  <span className="font-bold text-white">{v.name}</span>
                  {isWinner && (
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(29,158,117,0.2)', color: '#1D9E75' }}
                    >
                      WINNER
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <span className="font-black text-xl" style={{ color: isWinner ? '#1D9E75' : '#fff' }}>
                    {v.accuracy}%
                  </span>
                </div>
              </div>

              {/* Accuracy bar */}
              <div className="h-1 bg-zinc-800 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${v.accuracy}%`, background: color }}
                />
              </div>

              <div className="text-zinc-400 text-xs leading-snug">{v.title}</div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div
        className="px-6 py-4 flex items-center justify-between"
        style={{ borderTop: '1px solid rgba(29,158,117,0.15)' }}
      >
        <div className="text-xs text-zinc-600">Powered by AI + chaos</div>
        <div className="text-xs font-bold" style={{ color: '#1D9E75' }}>
          MIRROR × ZYMIX
        </div>
      </div>
    </div>
  )
}

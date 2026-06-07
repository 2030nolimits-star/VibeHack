import { useState, useEffect } from 'react'
import { VOTE_OPTIONS } from '../data/constants.js'
import { generateVerdicts } from '../lib/ai.js'
import { DEMO_VERDICT_TITLES } from '../data/fallbacks.js'
import VerdictCard from '../components/VerdictCard.jsx'

function VotingRound({ player, onVote }) {
  const [tapped, setTapped] = useState(null)

  const handleTap = (score) => {
    setTapped(score)
    setTimeout(() => onVote(score), 350)
  }

  return (
    <div className="flex flex-col items-center gap-8 px-5 animate-slide-up">
      {/* Player card */}
      <div className="w-full max-w-sm">
        <div className="text-center text-zinc-500 text-sm mb-6 uppercase tracking-widest">
          Rate the AI version of
        </div>
        <div
          className="rounded-3xl p-6 border flex flex-col items-center gap-3"
          style={{
            background: player.color?.light || 'rgba(255,255,255,0.05)',
            borderColor: player.color?.border || '#333',
          }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center font-black text-3xl text-white"
            style={{ background: player.color?.bg }}
          >
            {player.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="text-2xl font-black text-white">{player.name}</div>
          <div className="text-zinc-500 text-sm text-center">
            Did the AI nail who they are?
          </div>
        </div>
      </div>

      {/* Vote options */}
      <div className="flex flex-col gap-3 w-full max-w-sm">
        {VOTE_OPTIONS.map((opt) => {
          const isSelected = tapped === opt.score
          return (
            <button
              key={opt.score}
              onClick={() => handleTap(opt.score)}
              disabled={tapped !== null}
              className="option-btn flex items-center gap-4 px-5 py-4 rounded-2xl border text-left font-bold text-base transition-all"
              style={{
                background: isSelected ? 'rgba(29,158,117,0.15)' : '#1C1C1C',
                borderColor: isSelected ? '#1D9E75' : '#2A2A2A',
                color: isSelected ? '#1D9E75' : '#fff',
                transform: isSelected ? 'scale(0.97)' : 'scale(1)',
              }}
            >
              <span className="text-3xl">{opt.emoji}</span>
              <div>
                <div>{opt.label}</div>
                <div className="text-xs font-normal opacity-60">{opt.score}/5</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function VerdictScreen({ players, scene, scenario, apiKey, onRunItBack, onStartOver, isDemoMode }) {
  const [phase, setPhase] = useState('voting') // voting | loading | results
  const [voteIdx, setVoteIdx] = useState(0)
  const [rawVotes, setRawVotes] = useState([]) // [{name, score}]
  const [verdicts, setVerdicts] = useState([])

  const currentVotePlayer = players[voteIdx]

  const handleVote = async (score) => {
    const newVote = { name: currentVotePlayer.name, score }
    const newVotes = [...rawVotes, newVote]
    setRawVotes(newVotes)

    if (voteIdx + 1 >= players.length) {
      // All voted — compute scores and get AI verdicts
      setPhase('loading')
      const scores = newVotes.map((v) => ({
        name: v.name,
        accuracy: Math.round((v.score / 5) * 100),
      }))

      let finalVerdicts
      if (isDemoMode) {
        // Map demo verdicts to actual player names
        finalVerdicts = scores.map((s, i) => ({
          name: s.name,
          accuracy: s.accuracy,
          title: DEMO_VERDICT_TITLES[i % DEMO_VERDICT_TITLES.length].title.replace(
            /AI-\w+:/,
            `AI-${s.name}:`
          ),
        }))
      } else {
        finalVerdicts = await generateVerdicts(players, scores, apiKey)
      }

      setVerdicts(finalVerdicts)
      setPhase('results')
    } else {
      setVoteIdx((prev) => prev + 1)
    }
  }

  const winner = verdicts.length
    ? verdicts.reduce((best, v) => (v.accuracy > best.accuracy ? v : best), verdicts[0])
    : null

  // PHASE: Voting
  if (phase === 'voting') {
    return (
      <div className="min-h-screen bg-mirror-bg flex flex-col max-w-lg mx-auto">
        {/* Header */}
        <div className="px-5 pt-10 pb-6 text-center">
          <div className="text-xs text-zinc-600 uppercase tracking-widest mb-1">
            Player {voteIdx + 1} of {players.length}
          </div>
          {/* Progress */}
          <div className="flex gap-1.5 justify-center mt-3">
            {players.map((_, i) => (
              <div
                key={i}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i < voteIdx ? 28 : i === voteIdx ? 36 : 20,
                  background: i <= voteIdx ? '#1D9E75' : '#2A2A2A',
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center pb-12">
          <VotingRound
            key={currentVotePlayer.id}
            player={currentVotePlayer}
            onVote={handleVote}
          />
        </div>
      </div>
    )
  }

  // PHASE: Loading verdicts
  if (phase === 'loading') {
    return (
      <div className="min-h-screen bg-mirror-bg flex flex-col items-center justify-center gap-6 max-w-lg mx-auto px-5">
        <div className="text-5xl animate-pulse-slow">⚖️</div>
        <div className="text-center">
          <div className="text-2xl font-black mb-2">Calculating the verdict...</div>
          <div className="text-zinc-500 text-sm">AI is writing your roast titles</div>
        </div>
      </div>
    )
  }

  // PHASE: Results
  return (
    <div className="min-h-screen bg-mirror-bg flex flex-col max-w-lg mx-auto">
      {/* Results header */}
      <div className="px-5 pt-10 pb-4 text-center">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2">
          The scene is over
        </div>
        <div className="text-4xl font-black mb-1 text-gradient-green">VERDICT IS IN</div>
        {winner && (
          <div className="text-zinc-400 text-base">
            🏆 {winner.name} was most accurately mirrored — {winner.accuracy}%
          </div>
        )}
      </div>

      {/* Scrollable results */}
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        {/* Verdict card */}
        <VerdictCard
          players={players}
          verdicts={verdicts}
          scenario={scenario}
          winner={winner}
        />

        {/* Screenshot hint */}
        <div className="text-center text-zinc-600 text-xs mt-4 mb-2">
          📸 Screenshot the card above to share with friends
        </div>

        {/* Individual result bars */}
        <div className="flex flex-col gap-3 mt-6">
          {[...verdicts].sort((a, b) => b.accuracy - a.accuracy).map((v, i) => {
            const player = players.find((p) => p.name === v.name)
            const color = player?.color?.bg || '#555'
            return (
              <div
                key={v.name}
                className="rounded-2xl p-4 border animate-slide-up"
                style={{
                  background: '#1C1C1C',
                  borderColor: '#2A2A2A',
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm"
                    style={{ background: color }}
                  >
                    {v.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{v.name}</span>
                      <span className="font-black text-lg" style={{ color }}>
                        {v.accuracy}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${v.accuracy}%`, background: color }}
                      />
                    </div>
                  </div>
                </div>
                <div className="text-zinc-400 text-sm leading-snug">{v.title}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Action buttons */}
      <div
        className="px-5 py-6 border-t border-mirror-border flex flex-col gap-3"
        style={{ background: 'rgba(10,10,10,0.95)' }}
      >
        <button
          onClick={onRunItBack}
          className="w-full py-4 rounded-2xl font-black text-xl text-white pressable glow-green"
          style={{ background: '#1D9E75' }}
        >
          Run it back 🔁
        </button>
        <button
          onClick={onStartOver}
          className="w-full py-3.5 rounded-2xl font-bold text-base border border-zinc-700 text-zinc-400 pressable hover:border-zinc-500 transition-all"
        >
          New players
        </button>
      </div>
    </div>
  )
}

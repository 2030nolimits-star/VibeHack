import { useState } from 'react'
import QuestionFlow from '../components/QuestionFlow.jsx'
import { PLAYER_COLORS } from '../data/constants.js'

function PlayerChip({ player, index }) {
  const color = player.color?.bg || PLAYER_COLORS[index % PLAYER_COLORS.length].bg
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-2xl border animate-bounce-in"
      style={{
        background: player.color?.light || 'rgba(255,255,255,0.04)',
        borderColor: player.color?.border || '#333',
      }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white flex-shrink-0"
        style={{ background: color }}
      >
        {player.name.slice(0, 2).toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-white font-bold text-base truncate">{player.name}</div>
        <div className="text-zinc-500 text-xs">Ready to be mirrored</div>
      </div>
      <div className="text-lg">✓</div>
    </div>
  )
}

export default function OnboardingScreen({ players, setPlayers, onStart }) {
  const [isAdding, setIsAdding] = useState(players.length === 0)

  const handlePlayerComplete = ({ name, answers }) => {
    const colorIdx = players.length % PLAYER_COLORS.length
    const newPlayer = {
      id: `player_${Date.now()}`,
      name,
      color: PLAYER_COLORS[colorIdx],
      answers,
    }
    setPlayers((prev) => [...prev, newPlayer])
    setIsAdding(false)
  }

  if (isAdding) {
    return (
      <div className="min-h-screen bg-mirror-bg flex flex-col max-w-lg mx-auto">
        <QuestionFlow
          onComplete={handlePlayerComplete}
          onCancel={() => {
            if (players.length === 0) return // can't cancel with 0 players
            setIsAdding(false)
          }}
        />
      </div>
    )
  }

  const canStart = players.length >= 2
  const canAdd = players.length < 4

  return (
    <div className="min-h-screen bg-mirror-bg flex flex-col max-w-lg mx-auto px-5">
      {/* Header */}
      <div className="pt-12 pb-8 text-center">
        <div className="text-5xl font-black tracking-tight text-gradient-green mb-1">MIRROR</div>
        <div className="text-zinc-500 text-sm tracking-widest uppercase">Build your crew</div>
      </div>

      {/* Roster */}
      <div className="flex flex-col gap-3 flex-1">
        {players.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
            <div className="text-5xl">🪞</div>
            <div>
              <div className="text-white font-bold text-lg">No players yet</div>
              <div className="text-zinc-500 text-sm mt-1">
                Add 2-4 players to start the game
              </div>
            </div>
          </div>
        ) : (
          players.map((p, i) => <PlayerChip key={p.id} player={p} index={i} />)
        )}

        {/* Add player button */}
        {canAdd && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center justify-center gap-3 px-4 py-4 rounded-2xl border border-dashed border-zinc-700 text-zinc-400 font-semibold text-base pressable hover:border-mirror-green hover:text-mirror-green transition-all"
          >
            <span className="text-xl">+</span>
            {players.length === 0 ? 'Add first player' : 'Add another player'}
          </button>
        )}

        {players.length >= 2 && (
          <div className="text-center text-zinc-600 text-xs mt-1">
            {players.length}/4 players · {players.length === 4 ? 'Crew is full' : 'Pass the phone to add more'}
          </div>
        )}
      </div>

      {/* Bottom actions */}
      <div className="py-8 flex flex-col gap-3">
        {!canStart && players.length > 0 && (
          <div className="text-center text-zinc-500 text-sm">
            Need at least 2 players to start
          </div>
        )}

        <button
          onClick={onStart}
          disabled={!canStart}
          className="w-full py-4 rounded-2xl font-black text-xl text-white transition-all pressable disabled:opacity-30 glow-green"
          style={{ background: canStart ? '#1D9E75' : '#333' }}
        >
          Start Game →
        </button>

        {players.length > 0 && (
          <button
            onClick={() => setPlayers([])}
            className="text-zinc-600 text-sm text-center pressable"
          >
            Reset roster
          </button>
        )}
      </div>
    </div>
  )
}

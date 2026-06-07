import { useState, useEffect, useRef } from 'react'
import { SCENARIOS } from '../data/scenarios.js'
import { generateScene } from '../lib/ai.js'
import ChatMessage from '../components/ChatMessage.jsx'
import TypingIndicator from '../components/TypingIndicator.jsx'

function ScenarioCard({ scenario, selected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(scenario)}
      className="flex flex-col gap-1.5 p-4 rounded-2xl border text-left pressable transition-all"
      style={{
        background: selected ? 'rgba(29,158,117,0.1)' : '#1C1C1C',
        borderColor: selected ? '#1D9E75' : '#2A2A2A',
      }}
    >
      <span className="text-2xl">{scenario.emoji}</span>
      <span className="text-white font-bold text-sm leading-tight">{scenario.title}</span>
      <span className="text-zinc-500 text-xs leading-tight">{scenario.description}</span>
    </button>
  )
}

export default function StageScreen({ players, apiKey, onComplete }) {
  const [phase, setPhase] = useState('select') // select | loading | playing
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [customText, setCustomText] = useState('')
  const [useCustom, setUseCustom] = useState(false)

  // Chat animation state
  const [pending, setPending] = useState([])
  const [displayed, setDisplayed] = useState([])
  const [msgIdx, setMsgIdx] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [typingSpeaker, setTypingSpeaker] = useState(null)
  const [sceneComplete, setSceneComplete] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  const bottomRef = useRef(null)
  const chatRef = useRef(null)

  const activeScenarioText = useCustom
    ? customText.trim()
    : selectedScenario?.title || ''

  const canStart = activeScenarioText.length > 0

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [displayed, isTyping])

  // Message animation engine
  useEffect(() => {
    if (!pending.length) return
    if (msgIdx >= pending.length) {
      setIsTyping(false)
      setSceneComplete(true)
      return
    }

    const nextMsg = pending[msgIdx]
    const delay = 850 + Math.random() * 650

    setIsTyping(true)
    setTypingSpeaker(nextMsg.speaker)

    const timer = setTimeout(() => {
      setIsTyping(false)
      setTypingSpeaker(null)
      setDisplayed((prev) => [...prev, nextMsg])
      setMsgIdx((prev) => prev + 1)
    }, delay)

    return () => clearTimeout(timer)
  }, [pending, msgIdx])

  const startScene = async () => {
    setPhase('loading')
    try {
      const messages = await generateScene(players, activeScenarioText, apiKey)
      setPhase('playing')
      setPending(messages)
      setMsgIdx(0)
      setDisplayed([])
      setSceneComplete(false)
    } catch {
      // generateScene has internal fallback, this shouldn't fire
      setPhase('select')
    }
  }

  const handleKeepGoing = async () => {
    setSceneComplete(false)
    setIsLoadingMore(true)
    const moreMessages = await generateScene(
      players,
      activeScenarioText,
      apiKey,
      displayed
    )
    setIsLoadingMore(false)
    setPending(moreMessages)
    setMsgIdx(0)
  }

  const getPlayer = (speakerName) =>
    players.find((p) => p.name.toLowerCase() === speakerName.toLowerCase())

  // PHASE: Scenario selection
  if (phase === 'select') {
    return (
      <div className="min-h-screen bg-mirror-bg flex flex-col max-w-lg mx-auto">
        <div className="px-5 pt-10 pb-4">
          <div className="text-3xl font-black mb-1">Pick a scenario</div>
          <div className="text-zinc-500 text-sm">What's the drama tonight?</div>
        </div>

        <div className="flex-1 px-5 overflow-y-auto">
          <div className="grid grid-cols-2 gap-3 pb-6">
            {SCENARIOS.map((s) => (
              <ScenarioCard
                key={s.id}
                scenario={s}
                selected={!useCustom && selectedScenario?.id === s.id}
                onSelect={(sc) => {
                  setSelectedScenario(sc)
                  setUseCustom(false)
                }}
              />
            ))}
          </div>

          {/* Custom scenario */}
          <div className="pb-4">
            <button
              onClick={() => { setUseCustom(true); setSelectedScenario(null) }}
              className="w-full flex items-center gap-3 p-4 rounded-2xl border border-dashed text-left pressable transition-all"
              style={{
                borderColor: useCustom ? '#1D9E75' : '#333',
                background: useCustom ? 'rgba(29,158,117,0.08)' : 'transparent',
              }}
            >
              <span className="text-2xl">✏️</span>
              <span className="text-zinc-400 font-semibold text-sm">Write your own scenario</span>
            </button>

            {useCustom && (
              <textarea
                autoFocus
                placeholder="e.g. The group is trying to plan a Secret Santa with a $20 limit and someone already spent $80..."
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                rows={3}
                className="w-full mt-2 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-mirror-green resize-none transition-colors"
              />
            )}
          </div>
        </div>

        <div className="px-5 pb-8 pt-2">
          {/* Player avatars */}
          <div className="flex items-center gap-2 mb-4">
            {players.map((p) => (
              <div
                key={p.id}
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: p.color?.bg }}
              >
                {p.name.slice(0, 2).toUpperCase()}
              </div>
            ))}
            <span className="text-zinc-500 text-xs ml-1">
              {players.length} AI characters ready
            </span>
          </div>

          <button
            onClick={startScene}
            disabled={!canStart}
            className="w-full py-4 rounded-2xl font-black text-xl text-white pressable disabled:opacity-30 glow-green transition-all"
            style={{ background: '#1D9E75' }}
          >
            Let's go →
          </button>
        </div>
      </div>
    )
  }

  // PHASE: Loading
  if (phase === 'loading') {
    return (
      <div className="min-h-screen bg-mirror-bg flex flex-col items-center justify-center gap-8 max-w-lg mx-auto px-5">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-pulse-slow">🪞</div>
          <div className="text-2xl font-black mb-2">AI is writing your story...</div>
          <div className="text-zinc-500 text-sm">Building your characters. This takes 5-10 seconds.</div>
        </div>
        <div className="flex gap-2">
          {players.map((p) => (
            <div
              key={p.id}
              className="flex flex-col items-center gap-1"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white animate-pulse-slow"
                style={{ background: p.color?.bg }}
              >
                {p.name.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-xs text-zinc-600">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // PHASE: Playing
  return (
    <div className="min-h-screen bg-mirror-bg flex flex-col max-w-lg mx-auto">
      {/* Sticky header */}
      <div
        className="px-5 py-3 border-b border-mirror-border flex items-center gap-3"
        style={{ background: 'rgba(10,10,10,0.9)', backdropFilter: 'blur(12px)' }}
      >
        <div className="flex -space-x-2">
          {players.map((p) => (
            <div
              key={p.id}
              className="w-7 h-7 rounded-full border-2 border-mirror-bg flex items-center justify-center text-xs font-bold text-white"
              style={{ background: p.color?.bg }}
            >
              {p.name.slice(0, 1)}
            </div>
          ))}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-bold text-sm truncate">{activeScenarioText}</div>
        </div>
        <div
          className="text-xs px-2 py-1 rounded-full font-bold"
          style={{ background: 'rgba(29,158,117,0.15)', color: '#1D9E75' }}
        >
          LIVE
        </div>
      </div>

      {/* Chat messages */}
      <div ref={chatRef} className="flex-1 overflow-y-auto py-4 flex flex-col gap-4">
        {displayed.map((msg, i) => (
          <ChatMessage
            key={i}
            message={msg}
            player={getPlayer(msg.speaker)}
            index={i}
          />
        ))}

        {isTyping && typingSpeaker && (
          <TypingIndicator
            speaker={typingSpeaker}
            player={getPlayer(typingSpeaker)}
          />
        )}

        {isLoadingMore && (
          <div className="text-center text-zinc-600 text-sm py-4 animate-pulse-slow">
            More drama incoming...
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Controls */}
      {sceneComplete && (
        <div
          className="px-5 py-5 border-t border-mirror-border flex flex-col gap-3 animate-slide-up"
          style={{ background: 'rgba(10,10,10,0.95)' }}
        >
          <div className="flex gap-3">
            <button
              onClick={handleKeepGoing}
              className="flex-1 py-3.5 rounded-xl border border-zinc-700 text-zinc-300 font-bold text-base pressable hover:border-zinc-500 transition-all"
            >
              Keep going 🔥
            </button>
            <button
              onClick={() => onComplete(displayed, activeScenarioText)}
              className="flex-1 py-3.5 rounded-xl font-bold text-base text-white pressable glow-green"
              style={{ background: '#1D9E75' }}
            >
              Vote →
            </button>
          </div>
          <div className="text-center text-zinc-600 text-xs">
            {displayed.length} messages · Scroll up to re-read
          </div>
        </div>
      )}
    </div>
  )
}

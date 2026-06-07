import { useState } from 'react'
import { QUESTIONS } from '../data/questions.js'

export default function QuestionFlow({ onComplete, onCancel }) {
  const [step, setStep] = useState(0) // 0 = name, 1..N = questions
  const [name, setName] = useState('')
  const [answers, setAnswers] = useState({})
  const [selected, setSelected] = useState(null) // for tap animation

  const isNameStep = step === 0
  const questionIdx = step - 1
  const currentQ = QUESTIONS[questionIdx]
  const progress = step / (QUESTIONS.length + 1)

  const handleNameNext = () => {
    if (name.trim().length < 1) return
    setStep(1)
  }

  const handleAnswer = (questionId, value) => {
    setSelected(value)
    setTimeout(() => {
      const newAnswers = { ...answers, [questionId]: value }
      setAnswers(newAnswers)
      setSelected(null)

      if (questionIdx === QUESTIONS.length - 1) {
        // Done — compile and return
        onComplete({ name: name.trim(), answers: newAnswers })
      } else {
        setStep((s) => s + 1)
      }
    }, 220)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 pt-5 pb-3">
        <button onClick={onCancel} className="text-zinc-500 text-sm pressable">
          ← Back
        </button>
        <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progress * 100}%`, background: '#1D9E75' }}
          />
        </div>
        <span className="text-zinc-500 text-xs w-10 text-right">
          {step}/{QUESTIONS.length + 1}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center px-5 gap-8">
        {isNameStep ? (
          <div className="flex flex-col gap-6 animate-slide-up">
            <div>
              <div className="text-4xl font-black mb-1">What's your name?</div>
              <div className="text-zinc-500 text-base">The name your AI will carry</div>
            </div>
            <input
              autoFocus
              type="text"
              placeholder="Nickname, real name, whatever..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && name.trim() && handleNameNext()}
              maxLength={20}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-white text-lg placeholder-zinc-600 focus:outline-none focus:border-mirror-green transition-colors"
            />
            <button
              onClick={handleNameNext}
              disabled={!name.trim()}
              className="w-full py-4 rounded-2xl font-bold text-lg text-white transition-all pressable disabled:opacity-40"
              style={{ background: '#1D9E75' }}
            >
              Next →
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-6 animate-slide-up" key={step}>
            <div>
              <div className="text-2xl mb-1 opacity-70">{currentQ.emoji}</div>
              <div className="text-3xl font-black leading-tight">{currentQ.question}</div>
              <div className="text-zinc-500 text-sm mt-1">Tap to answer — no overthinking</div>
            </div>

            <div className="flex flex-col gap-3">
              {currentQ.options.map((opt) => {
                const isSelected = selected === opt.value
                return (
                  <button
                    key={opt.value}
                    onClick={() => handleAnswer(currentQ.id, opt.value)}
                    className="option-btn w-full flex items-center gap-4 px-5 py-4 rounded-2xl border text-left font-semibold text-base transition-all"
                    style={{
                      background: isSelected ? 'rgba(29,158,117,0.15)' : '#1C1C1C',
                      borderColor: isSelected ? '#1D9E75' : '#2A2A2A',
                      color: isSelected ? '#1D9E75' : '#fff',
                      transform: isSelected ? 'scale(0.97)' : 'scale(1)',
                    }}
                  >
                    <span className="text-2xl">{opt.emoji}</span>
                    <span>{opt.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

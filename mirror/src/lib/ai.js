import { buildPersonaDescription } from './personas.js'
import { createFallbackScene, createFallbackVerdicts } from '../data/fallbacks.js'
import { MODEL } from '../data/constants.js'

async function callClaude(apiKey, prompt, maxTokens = 1600) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`API ${res.status}: ${err}`)
  }

  const data = await res.json()
  return data.content[0].text.trim()
}

function safeParseJsonArray(text) {
  // Strip markdown code fences if present
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '').trim()
  const match = cleaned.match(/\[[\s\S]*\]/)
  if (!match) throw new Error('No JSON array in response')
  return JSON.parse(match[0])
}

export async function generateScene(players, scenario, apiKey, existingMessages = []) {
  if (!apiKey) return createFallbackScene(players)

  const personas = players.map(buildPersonaDescription)

  const personaBlock = personas
    .map((p) => `CHARACTER: ${p.name}\n${p.description}`)
    .join('\n\n')

  const continuationBlock =
    existingMessages.length > 0
      ? `\n\nCONTINUATION — these messages already happened (do not repeat them, just continue from here):\n${existingMessages
          .slice(-6)
          .map((m) => `${m.speaker}: ${m.message}`)
          .join('\n')}\n\nWrite 6-8 MORE messages that escalate further from this point.`
      : ''

  const prompt = `You are writing a live group chat drama for a party game called Mirror. Real people took personality quizzes — you're playing their AI versions. Your job: make each character feel EXACTLY like their description, with their flaws cranked up for comedy.

PERSONAS (read carefully — these are the entire game):
${personaBlock}

SCENARIO: ${scenario}${continuationBlock}

${existingMessages.length === 0 ? 'Write 14-17 group chat messages.' : ''} Rules:
- Messages are SHORT (1-3 sentences max). These are texts, not essays.
- Each character must be recognizable from their FIRST message
- Use each character's signature phrase at least once, naturally
- Conflict emerges from CLASHING personalities (not just the scenario)
- Start casual, escalate to chaos, end on something unresolved or chaotically funny
- NO character should be the "reasonable" one — everyone's flaws must show
- Gen Z voice throughout — punchy, authentic, emoji where it fits

Return ONLY a raw JSON array. No markdown fences. No explanation. Just:
[{"speaker":"Name","message":"text"},...]`

  try {
    const text = await callClaude(apiKey, prompt, 1600)
    const parsed = safeParseJsonArray(text)

    if (!Array.isArray(parsed) || parsed.length === 0) throw new Error('Empty array')

    // Validate every entry has speaker + message
    const valid = parsed.filter((m) => m.speaker && m.message)
    if (valid.length < 3) throw new Error('Too few valid messages')

    // Ensure speakers match player names (fuzzy match)
    const playerNames = players.map((p) => p.name.toLowerCase())
    return valid.map((m) => {
      const matched = players.find(
        (p) => p.name.toLowerCase() === m.speaker.toLowerCase()
      )
      return { speaker: matched ? matched.name : m.speaker, message: m.message }
    })
  } catch (err) {
    console.warn('[Mirror] Scene generation failed, using fallback:', err.message)
    return createFallbackScene(players)
  }
}

export async function generateVerdicts(players, scores, apiKey) {
  if (!apiKey) return createFallbackVerdicts(scores)

  const personas = players.map(buildPersonaDescription)

  const scoreSummary = scores
    .map((s) => {
      const p = personas.find((pe) => pe.name === s.name)
      const shortDesc = p?.description.slice(0, 120) || ''
      return `${s.name} — ${s.accuracy}% accuracy. Persona summary: ${shortDesc}...`
    })
    .join('\n')

  const prompt = `You're writing verdict titles for a party game called Mirror. AI characters just acted out a group chat drama based on real people's personality quizzes.

CHARACTERS + ACCURACY SCORES:
${scoreSummary}

Write ONE punchy, funny, slightly roast-y one-liner verdict title per character. Format each like:
AI-[Name]: [accuracy]% accurate — [short roast/observation]

Rules:
- Reference their specific personality trait and score creatively
- Under 15 words after the dash
- Gen Z energy — fun, not mean
- Each should feel unique and specific, not generic
- One line per character, same order as above

Return ONLY the lines, no JSON, no extra text.`

  try {
    const text = await callClaude(apiKey, prompt, 500)
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)

    return scores.map((s, i) => ({
      name: s.name,
      accuracy: s.accuracy,
      title: lines[i] || `AI-${s.name}: ${s.accuracy}% accurate — the mirror doesn't lie`,
    }))
  } catch (err) {
    console.warn('[Mirror] Verdict generation failed, using fallback:', err.message)
    return createFallbackVerdicts(scores)
  }
}

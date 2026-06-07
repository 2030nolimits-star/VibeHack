export function createFallbackScene(players) {
  const names = players.map(p => p.name)
  const a = names[0] || 'Alex'
  const b = names[1] || 'Jordan'
  const c = names[2] || names[0] || 'Sam'

  return [
    { speaker: a, message: "ok so I may have already made a reservation without asking. you're welcome btw" },
    { speaker: b, message: `literally ${a} when did anyone agree to this` },
    { speaker: c, message: '😭' },
    { speaker: a, message: "we're going at 9. it's confirmed. it's done." },
    { speaker: b, message: 'I had THREE backup options. with yelp reviews. researched. prepared.' },
    { speaker: a, message: 'the backups were not going to be as good' },
    { speaker: b, message: "you haven't even SEEN them" },
    { speaker: a, message: 'I could tell' },
    { speaker: c, message: "this is the funniest thing I've watched in weeks" },
    { speaker: b, message: "ok I'm going to write out exactly what's wrong with this situation. give me a second." },
    { speaker: a, message: 'oh no' },
    { speaker: c, message: "it's giving... paragraph incoming" },
    {
      speaker: b,
      message:
        "OK. so. first of all: group decisions require GROUP input. second: that place has a 2.8 on yelp. third of all—",
    },
    { speaker: a, message: "I'm already there" },
    { speaker: c, message: 'I am SO sorry for laughing' },
    { speaker: b, message: 'literally.' },
  ]
}

export function createFallbackVerdicts(scores) {
  const templates = [
    (name, acc) => `AI-${name}: ${acc}% accurate — the AI said what everyone was already thinking`,
    (name, acc) => `AI-${name}: ${acc}% accurate — accurate enough to be slightly concerning`,
    (name, acc) => `AI-${name}: ${acc}% accurate — the mirror doesn't lie bestie`,
    (name, acc) => `AI-${name}: ${acc}% accurate — certified, documented, on the record`,
  ]
  return scores.map((s, i) => ({
    name: s.name,
    accuracy: s.accuracy,
    title: templates[i % templates.length](s.name, s.accuracy),
  }))
}

export const DEMO_VERDICT_TITLES = [
  { name: 'Alex', accuracy: 87, title: "AI-Alex: 87% accurate — showed up late to their own reservation" },
  { name: 'Jordan', accuracy: 74, title: "AI-Jordan: 74% accurate — sent the paragraph. we felt it." },
  { name: 'Sam', accuracy: 91, title: "AI-Sam: 91% accurate — it's giving... scarily accurate" },
]

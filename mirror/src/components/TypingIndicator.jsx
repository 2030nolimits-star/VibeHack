export default function TypingIndicator({ speaker, player }) {
  const color = player?.color?.bg || '#555'
  const initials = speaker ? speaker.slice(0, 2).toUpperCase() : '...'
  const lightBg = player?.color?.light || 'rgba(85,85,85,0.1)'
  const border = player?.color?.border || 'rgba(85,85,85,0.3)'

  return (
    <div className="flex gap-3 items-start px-4 animate-fade-in">
      <div
        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5"
        style={{ background: color }}
      >
        {initials}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-xs font-semibold" style={{ color }}>
          {speaker}
        </span>
        <div
          className="rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5 items-center"
          style={{ background: lightBg, border: `1px solid ${border}` }}
        >
          <span className="typing-dot" />
          <span className="typing-dot" />
          <span className="typing-dot" />
        </div>
      </div>
    </div>
  )
}

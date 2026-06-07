export default function ChatMessage({ message, player, index }) {
  const initials = player?.name
    ? player.name.slice(0, 2).toUpperCase()
    : message.speaker.slice(0, 2).toUpperCase()

  const color = player?.color?.bg || '#555'
  const lightBg = player?.color?.light || 'rgba(85,85,85,0.1)'
  const border = player?.color?.border || 'rgba(85,85,85,0.3)'

  return (
    <div
      className="msg-in flex gap-3 items-start px-4"
      style={{ animationDelay: `${index * 0.02}s` }}
    >
      {/* Avatar */}
      <div
        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5"
        style={{ background: color }}
      >
        {initials}
      </div>

      {/* Bubble */}
      <div className="flex flex-col gap-0.5 max-w-[82%]">
        <span className="text-xs font-semibold" style={{ color }}>
          {message.speaker}
        </span>
        <div
          className="rounded-2xl rounded-tl-sm px-4 py-2.5 text-base leading-snug text-white"
          style={{
            background: lightBg,
            border: `1px solid ${border}`,
          }}
        >
          {message.message}
        </div>
      </div>
    </div>
  )
}

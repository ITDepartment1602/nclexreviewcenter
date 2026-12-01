// Horizontal criterion bar. Width is final in the markup; the fill-in animation
// is a GPU transform driven by the parent's .rv-hide class (see index.css).
export default function ScoreBar({ label, value, from, to, delay = 0 }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[12.5px] font-medium text-muted">{label}</span>
        <span className="nums text-[12.5px] font-semibold text-ink">{value}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-line/70">
        <div
          className="bar-fill h-full rounded-full"
          style={{
            width: `${value}%`,
            transitionDelay: `${delay}ms`,
            background: `linear-gradient(90deg, ${from}, ${to})`,
          }}
        />
      </div>
    </div>
  )
}

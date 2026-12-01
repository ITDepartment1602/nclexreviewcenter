import { useInView } from '../hooks/useInView'

// Horizontal criterion bar that fills when scrolled into view.
export default function ScoreBar({ label, value, from, to, delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.3 })

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[12.5px] font-medium text-muted">{label}</span>
        <span className="nums text-[12.5px] font-semibold text-ink">{value}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-line/70">
        <div
          className="h-full rounded-full transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: inView ? `${value}%` : '0%',
            transitionDelay: `${delay}ms`,
            background: `linear-gradient(90deg, ${from}, ${to})`,
          }}
        />
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'

// Animated count-up that runs once when scrolled into view.
export default function CountUp({ to, decimals = 0, duration = 1300, suffix = '', prefix = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [value, setValue] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true

    let raf
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
      setValue(to * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])

  return (
    <span ref={ref} className="nums">
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}

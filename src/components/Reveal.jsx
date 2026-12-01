import { useInView } from '../hooks/useInView'

// Scroll-reveal wrapper. Adds .is-visible when scrolled into view.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  const delayClass =
    delay === 1 ? 'reveal-delay-1' : delay === 2 ? 'reveal-delay-2' : delay === 3 ? 'reveal-delay-3' : ''

  return (
    <Tag
      ref={ref}
      className={`reveal ${delayClass} ${inView ? 'is-visible' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

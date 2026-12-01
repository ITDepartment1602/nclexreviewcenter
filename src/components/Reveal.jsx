// Scroll-reveal wrapper. Pure markup: public/enhance.js arms it on capable
// devices only, so low-end devices (and crawlers / no-JS) just see the content.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  return (
    <Tag
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay * 80}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}

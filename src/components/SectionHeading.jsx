import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, sub, center = false, id }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <Reveal className={`eyebrow mb-3 ${center ? 'justify-center' : ''}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          {eyebrow}
        </Reveal>
      )}
      <Reveal
        as="h2"
        id={id}
        delay={1}
        className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink text-balance sm:text-[40px]"
      >
        {title}
      </Reveal>
      {sub && (
        <Reveal as="p" delay={2} className="mt-4 text-[16px] leading-relaxed text-muted">
          {sub}
        </Reveal>
      )}
    </div>
  )
}

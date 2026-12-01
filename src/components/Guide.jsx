import { criteria } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Buyer's guide: what to look for in an NCLEX review center. Student-facing
// advice (not methodology) — reuses the criteria copy from site.js.
export default function Guide() {
  return (
    <section id="guide" aria-labelledby="guide-title" className="cv container-rail scroll-mt-20 py-12 sm:py-16">
      <SectionHeading
        id="guide-title"
        eyebrow="Buyer’s guide"
        title="How to choose an NCLEX review center in the Philippines"
        sub="Passing the NCLEX takes more than a famous name. Weigh these six things before you enroll in any NCLEX review program — online, on-site or hybrid."
      />

      <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {criteria.map((cr, i) => (
          <li key={cr.key}>
            <Reveal className="h-full rounded-2xl border border-line bg-panel p-5 shadow-card">
              <span className="nums font-display text-3xl font-semibold text-gold-500">{i + 1}</span>
              <h3 className="mt-2 font-display text-[18px] font-semibold text-ink">{cr.label}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{cr.blurb}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <p className="mt-8 max-w-3xl text-[16px] leading-relaxed text-muted">
        Ready to compare? Jump to the{' '}
        <a href="#rankings" className="font-semibold text-brand-700 underline decoration-gold-300 underline-offset-4 hover:text-brand-900">
          full Top 10 ranking
        </a>{' '}
        or see how every center stacks up in the{' '}
        <a href="#compare" className="font-semibold text-brand-700 underline decoration-gold-300 underline-offset-4 hover:text-brand-900">
          side-by-side comparison
        </a>
        .
      </p>
    </section>
  )
}

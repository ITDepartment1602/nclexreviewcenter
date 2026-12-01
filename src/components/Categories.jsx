import { ArrowRight, Award } from 'lucide-react'
import { centers } from '../data/centers'
import Logo from './Logo'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// "Best NCLEX review center for …" — one tile per center, driven by each
// center's badge in centers.js.
export default function Categories() {
  return (
    <section id="categories" aria-labelledby="categories-title" className="cv container-rail scroll-mt-20 py-12 sm:py-16">
      <SectionHeading
        id="categories-title"
        eyebrow="Find your fit"
        title="Best NCLEX review center by category"
        sub="Not sure which program suits you? Here’s the top pick for the things Filipino nurses care about most."
      />

      <Reveal as="ul" className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {centers.map((c) => (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-panel p-4 shadow-card transition-colors hover:border-brand-300"
            >
              <Logo center={c} size={48} rounded={14} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-600">
                  <Award className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
                  {c.badge}
                </span>
                <span className="mt-1 block font-display text-[16px] font-semibold leading-snug text-ink">
                  {c.name}
                </span>
                <span className="mt-0.5 block text-[12.5px] text-muted">
                  #{c.rank} · {c.format} · Score {c.score.toFixed(1)}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-brand-500 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </li>
        ))}
      </Reveal>
    </section>
  )
}

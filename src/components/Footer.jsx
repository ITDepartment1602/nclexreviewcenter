import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import { centers } from '../data/centers'

const navCols = [
  {
    title: 'Explore',
    links: [
      { label: 'Full Top 10 ranking', href: '#rankings' },
      { label: '#1 NCLEX review center', href: '#spotlight' },
      { label: 'Best by category', href: '#categories' },
      { label: 'Compare centers', href: '#compare' },
      { label: 'How to choose', href: '#guide' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Top 10 centers',
    links: centers.map((c) => ({ label: `${c.rank}. ${c.short}`, href: `#${c.id}` })),
  },
]

export default function Footer() {
  return (
    <footer className="cv border-t border-line bg-panel">
      <div className="container-rail py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl ring-1 ring-gold-400/30">
                <img src="/logo.svg" alt="" width="40" height="40" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </span>
              <span className="font-display text-[19px] font-bold text-ink">{site.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              {site.tagline} We rank the best NCLEX review centers in the Philippines so
              aspiring nurses can choose with clarity and confidence.
            </p>
            <a
              href={centers[0].website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 h-10 px-4 py-0 text-[13px]"
            >
              Visit our #1 center <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {navCols.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[15px] text-muted transition-colors hover:text-brand-700">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-[13px] text-muted sm:flex-row">
          <p>© {site.year} {site.name}. All rights reserved.</p>
          <p>
            Ranked #1:{' '}
            <a
              href={centers[0].website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-700 hover:text-brand-900"
            >
              {centers[0].short}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

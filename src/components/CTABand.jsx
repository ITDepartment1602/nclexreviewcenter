import { ArrowUpRight, Crown } from 'lucide-react'
import { centers } from '../data/centers'
import Reveal from './Reveal'

export default function CTABand() {
  const top = centers[0]
  return (
    <section aria-labelledby="cta-title" className="cv container-rail py-8 sm:py-12">
      <Reveal className="relative overflow-hidden rounded-[28px] border border-gold-300/50 bg-gradient-to-br from-paper to-brand-50 p-8 text-center shadow-card sm:p-12">
        <div className="glow pointer-events-none absolute -right-24 -top-24 h-72 w-72 [--glow:rgba(236,215,155,0.55)]" />
        <div className="glow pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 [--glow:rgba(233,174,184,0.5)]" />

        <span className="relative inline-flex items-center gap-2 rounded-full bg-gold-300/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600 ring-1 ring-gold-300/50">
          <Crown className="h-3.5 w-3.5" /> Our #1 rated center
        </span>
        <h2 id="cta-title" className="relative mx-auto mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-ink text-balance sm:text-[40px]">
          Give yourself the best shot at passing the NCLEX
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-muted">
          {top.short} tops the 2026 ranking with a 94.7% passing rate and unlimited review
          until you pass. Take the next step with confidence.
        </p>
        <div className="relative mt-7 flex flex-wrap justify-center gap-3">
          <a href={top.website} target="_blank" rel="noopener noreferrer" className="btn-gold">
            Visit {top.short} <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#rankings" className="btn-ghost">
            Compare all 10 centers
          </a>
        </div>
      </Reveal>
    </section>
  )
}

import { ArrowRight, ArrowUpRight, Check, Star, Trophy } from 'lucide-react'
import { site } from '../data/site'
import { centers } from '../data/centers'
import CountUp from './CountUp'
import Logo from './Logo'
import Reveal from './Reveal'
import FacebookButton from './FacebookButton'

function FeaturedCard({ center }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-gold-300 bg-panel p-6 shadow-gold">
      {/* corner glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gold-200/50 blur-3xl" />
      {/* shine sweep */}
      <span className="pointer-events-none absolute -left-1/4 top-0 h-full w-1/4 bg-white/40 animate-shine" />

      <div className="relative mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-700 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-gold-200">
          <Trophy className="h-3.5 w-3.5" /> #1 Best Overall · 2026
        </span>
        <span className="flex">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
          ))}
        </span>
      </div>

      <div className="relative flex items-center gap-4">
        <div className="rounded-2xl ring-2 ring-gold-300 ring-offset-2 ring-offset-panel">
          <Logo center={center} size={64} rounded={16} />
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-[22px] font-bold leading-tight text-ink">{center.short}</h3>
          <p className="text-[12.5px] text-muted">{center.location}</p>
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-gold-100 to-gold-200/60 px-4 py-3 ring-1 ring-gold-200">
          <div className="nums font-display text-[28px] font-bold leading-none text-brand-800">
            {center.score.toFixed(1)}
          </div>
          <div className="mt-1 text-[10px] font-bold uppercase tracking-wide text-brand-600">
            Overall score
          </div>
        </div>
        <div className="rounded-2xl bg-brand-50 px-4 py-3 ring-1 ring-brand-100">
          <div className="nums font-display text-[28px] font-bold leading-none text-brand-800">94.7%</div>
          <div className="mt-1 text-[10px] font-bold uppercase tracking-wide text-brand-600">
            passing rate
          </div>
        </div>
      </div>

      <div className="relative mt-4 flex flex-wrap gap-2">
        {['Unlimited review until you pass', 'Mentor-led & NGN-aligned'].map((h) => (
          <span key={h} className="inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-[11.5px] font-medium text-ink ring-1 ring-line">
            <Check className="h-3 w-3 text-brand-600" strokeWidth={3} />
            {h}
          </span>
        ))}
      </div>

      <div className="relative mt-5 flex gap-2.5">
        <a
          href={center.website}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold flex-1"
        >
          Visit {center.short} <ArrowUpRight className="h-4 w-4" />
        </a>
        <FacebookButton href={center.facebook} />
      </div>
    </div>
  )
}

function MiniCard({ center }) {
  return (
    <a
      href={center.website || center.facebook}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col rounded-2xl border border-line bg-panel p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-300"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-lg font-bold text-muted">#{center.rank}</span>
        <Logo center={center} size={38} rounded={11} />
      </div>
      <p className="mt-2.5 line-clamp-1 font-display text-[14px] font-bold text-ink">{center.short}</p>
      <div className="mt-1.5 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[13px] font-bold text-brand-700">
          <Star className="h-3 w-3 fill-gold-400 text-gold-400" />
          <span className="nums">{center.score.toFixed(1)}</span>
        </span>
        <span className="text-[11px] text-muted">{center.format}</span>
      </div>
    </a>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      {/* backdrop with moving gold lights */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-faint [background-size:46px_46px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div className="absolute left-[15%] top-8 h-80 w-80 rounded-full bg-gold-300/45 blur-[120px] animate-drift-1" />
        <div className="absolute right-[8%] top-44 h-72 w-72 rounded-full bg-gold-200/55 blur-[110px] animate-drift-2" />
        <div className="absolute left-[55%] top-[-4rem] h-72 w-72 rounded-full bg-gold-400/30 blur-[120px] animate-drift-3" />
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-brand-200/30 blur-[130px]" />
      </div>

      <div className="container-rail grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Copy */}
        <div>
          <Reveal className="eyebrow mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            {site.edition} · Updated {site.lastUpdated}
          </Reveal>

          <Reveal as="h1" delay={1} className="font-display text-[2.6rem] font-bold leading-[1.04] tracking-tight text-ink text-balance sm:text-6xl">
            The Top 10 <span className="text-brand-700">NCLEX</span> Review Centers in the Philippines
          </Reveal>

          <Reveal as="p" delay={2} className="mt-5 max-w-xl text-[18px] leading-relaxed text-muted">
            Your definitive guide to the country’s best NCLEX review centers —
            ranked by passing results, teaching quality, and real student outcomes.
          </Reveal>

          <Reveal delay={2} className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#spotlight" className="btn-gold">
              See the #1 pick <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#rankings" className="btn-ghost">
              View full ranking
            </a>
          </Reveal>

          <Reveal delay={3} className="mt-6 flex items-center gap-2.5 text-[13.5px] text-muted">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
              ))}
            </span>
            Trusted by thousands of aspiring Filipino nurses
          </Reveal>

          <Reveal delay={3} className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6">
            <Stat value={<CountUp to={site.centersReviewed} />} label="centers reviewed" />
            <Divider />
            <Stat value={<CountUp to={10} />} label="in the ranking" />
            <Divider />
            <Stat value={<CountUp to={94.7} decimals={1} suffix="%" />} label="top pass rate" />
          </Reveal>
        </div>

        {/* Featured #1 spotlight + runners-up */}
        <Reveal delay={2} className="relative">
          <div className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.2rem] bg-gradient-to-br from-gold-200/40 via-transparent to-brand-200/30 blur-2xl" />

          <div className="mb-4 flex items-center justify-between">
            <p className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Trophy className="h-5 w-5 text-gold-500" /> 2026 Top Picks
            </p>
            <span className="chip">Top 3 of {site.centersReviewed}</span>
          </div>

          <FeaturedCard center={centers[0]} />

          <div className="mt-4 grid grid-cols-2 gap-4">
            <MiniCard center={centers[1]} />
            <MiniCard center={centers[2]} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="font-display text-3xl font-bold text-ink">{value}</div>
      <div className="text-[12px] font-medium uppercase tracking-wide text-muted">{label}</div>
    </div>
  )
}

function Divider() {
  return <span className="hidden h-9 w-px bg-line sm:block" />
}

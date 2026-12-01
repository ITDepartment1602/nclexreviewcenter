import { ArrowRight, ArrowUpRight, Check, Star, Trophy } from 'lucide-react'
import { site } from '../data/site'
import { centers } from '../data/centers'
import Logo from './Logo'
import FacebookButton from './FacebookButton'

function FeaturedCard({ center }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-gold-300 bg-panel p-6 shadow-gold">
      {/* corner glow */}
      <div className="glow pointer-events-none absolute -right-20 -top-20 h-60 w-60 [--glow:rgba(236,215,155,0.65)]" />
      {/* shine sweep */}
      <span className="shine pointer-events-none absolute -left-1/4 top-0 h-full w-1/4 bg-white/40" />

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
          <Logo center={center} size={64} rounded={16} priority />
        </div>
        <div className="min-w-0">
          <p className="font-display text-[22px] font-bold leading-tight text-ink">{center.short}</p>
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
        <Logo center={center} size={38} rounded={11} priority />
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
      {/* static backdrop (radial gradients — no blur filters, no animation) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-faint [background-size:46px_46px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(36rem 20rem at 18% 8%, rgba(221,188,96,0.34), transparent 70%), radial-gradient(30rem 18rem at 88% 28%, rgba(236,215,155,0.42), transparent 70%), radial-gradient(40rem 24rem at 52% -6%, rgba(233,174,184,0.32), transparent 72%)',
          }}
        />
      </div>

      <div className="container-rail grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Copy */}
        <div>
          <div className="eyebrow mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            {site.edition} · Updated {site.lastUpdated}
          </div>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.04] tracking-tight text-ink text-balance sm:text-6xl">
            The Top 10 <span className="text-brand-700">NCLEX</span> Review Centers in the Philippines
          </h1>

          <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-muted">
            Your definitive guide to the best NCLEX review centers in the Philippines —
            ranked by passing results, teaching quality, and real student outcomes. See
            which online and on-site NCLEX review program is right for you.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#spotlight" className="btn-gold">
              See the #1 pick <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#rankings" className="btn-ghost">
              View full ranking
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2.5 text-[13.5px] text-muted">
            <span className="flex" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
              ))}
            </span>
            Trusted by thousands of aspiring Filipino nurses
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6">
            <Stat value={site.centersReviewed} label="centers reviewed" />
            <Divider />
            <Stat value={10} label="in the ranking" />
            <Divider />
            <Stat value="94.7%" label="top pass rate" />
          </div>
        </div>

        {/* Featured #1 spotlight + runners-up */}
        <div className="relative">
          <div
            className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.2rem]"
            style={{ backgroundImage: 'radial-gradient(60% 55% at 30% 20%, rgba(236,215,155,0.45), transparent 75%), radial-gradient(55% 50% at 80% 85%, rgba(233,174,184,0.35), transparent 75%)' }}
          />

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
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="nums font-display text-3xl font-bold text-ink">{value}</div>
      <div className="text-[12px] font-medium uppercase tracking-wide text-muted">{label}</div>
    </div>
  )
}

function Divider() {
  return <span className="hidden h-9 w-px bg-line sm:block" />
}

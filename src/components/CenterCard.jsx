import { ArrowUpRight, MapPin, Check, Medal, Crown, Star } from 'lucide-react'
import { criteria } from '../data/site'
import Logo from './Logo'
import ScoreBar from './ScoreBar'
import FacebookButton from './FacebookButton'

const medalColor = {
  1: 'text-gold-400',
  2: 'text-slate-400',
  3: 'text-amber-600',
}

export default function CenterCard({ center }) {
  const isTop = center.rank === 1

  return (
    <article
      id={center.id}
      className={`group relative scroll-mt-24 overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
        isTop
          ? 'border-2 border-gold-400 bg-gradient-to-br from-white via-panel to-gold-50 shadow-gold ring-2 ring-gold-200/50 hover:shadow-[0_42px_80px_-28px_rgba(176,133,42,0.6)]'
          : 'border-line bg-panel shadow-card hover:shadow-lift'
      }`}
    >
      {isTop && (
        <>
          {/* premium glow accents */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-brand-200/25 blur-3xl" />
          {/* shine sweep */}
          <span className="pointer-events-none absolute -left-1/4 top-0 h-full w-1/4 bg-white/50 animate-shine" />

          {/* ribbon badge */}
          <div className="absolute right-0 top-0 z-10">
            <div className="flex items-center gap-1.5 rounded-bl-2xl bg-gradient-to-r from-gold-400 to-gold-300 px-5 py-2 text-[11px] font-bold uppercase tracking-wide text-brand-900 shadow-[0_6px_14px_-4px_rgba(176,133,42,0.6)]">
              <Crown className="h-3.5 w-3.5" /> #1 Best Overall
            </div>
          </div>
        </>
      )}

      <div className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.35fr_1fr]">
        {/* Left: identity + story */}
        <div className="flex gap-4 sm:gap-5">
          {/* Rank rail */}
          <div className="flex w-12 shrink-0 flex-col items-center pt-1">
            {isTop ? (
              <div className="relative grid h-14 w-14 place-items-center">
                <div className="absolute inset-0 rounded-full bg-gold-300/45 blur-md" />
                <span className="relative font-display text-4xl font-bold leading-none text-gold-500 sm:text-5xl">
                  {center.rank}
                </span>
              </div>
            ) : (
              <span className="font-display text-4xl font-semibold leading-none text-ink/85 sm:text-5xl">
                {center.rank}
              </span>
            )}
            {center.rank <= 3 && (
              <Medal className={`mt-2 h-5 w-5 ${medalColor[center.rank]}`} strokeWidth={1.8} />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-start gap-3">
              <div className={isTop ? 'rounded-2xl ring-2 ring-gold-300/70 ring-offset-2 ring-offset-panel' : ''}>
                <Logo center={center} size={48} rounded={14} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold leading-tight text-ink">
                  {center.name}
                </h3>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-[12.5px] text-muted">
                  <MapPin className="h-3.5 w-3.5" /> {center.location}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  isTop
                    ? 'bg-gradient-to-r from-gold-200 to-gold-100 text-gold-600 ring-1 ring-gold-300/60'
                    : center.badgeType === 'best-overall'
                      ? 'bg-gold-100 text-gold-600'
                      : 'bg-brand-50 text-brand-700'
                }`}
              >
                {isTop && <Star className="h-2.5 w-2.5 fill-current" />}
                {center.badge}
              </span>
              <span className="chip">{center.format}</span>
            </div>

            <p className="mt-3.5 text-[14px] leading-relaxed text-muted">{center.summary}</p>

            <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
              {center.highlights.slice(0, 4).map((h) => (
                <li key={h} className="flex items-start gap-2 text-[13px] text-ink/80">
                  <Check
                    className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${isTop ? 'text-gold-500' : 'text-brand-500'}`}
                    strokeWidth={3}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: score panel */}
        <div
          className={`flex flex-col rounded-2xl border p-5 ${
            isTop
              ? 'border-gold-300/60 bg-gradient-to-br from-gold-50 via-panel to-gold-100/50 shadow-sm ring-1 ring-gold-200/50'
              : 'border-line bg-paper/60'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <div
                className={`text-[11px] font-medium uppercase tracking-[0.16em] ${
                  isTop ? 'text-gold-600/80' : 'text-muted'
                }`}
              >
                Overall Score
              </div>
              <div
                className={`nums font-display text-4xl font-semibold ${
                  isTop ? 'text-gold-500' : 'text-brand-700'
                }`}
              >
                {center.score.toFixed(1)}
              </div>
            </div>
            <div
              className={`rounded-xl px-3 py-2 text-right shadow-sm ${
                isTop ? 'bg-white ring-1 ring-gold-300/60' : 'bg-panel ring-1 ring-line'
              }`}
            >
              <div className="nums text-sm font-semibold text-ink">{center.statline.value}</div>
              <div className="text-[10px] uppercase tracking-wide text-muted">
                {center.statline.label}
              </div>
            </div>
          </div>

          <div className="mt-4 grid flex-1 grid-cols-1 gap-x-5 gap-y-2.5 sm:grid-cols-2">
            {criteria.map((cr, i) => (
              <ScoreBar
                key={cr.key}
                label={cr.label}
                value={center.metrics[cr.key]}
                from={center.brand.from}
                to={center.brand.to}
                delay={i * 60}
              />
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            {center.website && (
              <a
                href={center.website}
                target="_blank"
                rel="noopener noreferrer"
                className={`${isTop ? 'btn-gold' : 'btn-primary'} flex-1`}
              >
                Visit {center.short} <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <FacebookButton
              href={center.facebook}
              className={center.website ? 'sm:w-auto' : 'flex-1'}
              label={center.website ? 'Facebook' : 'Facebook Page'}
            />
          </div>
        </div>
      </div>
    </article>
  )
}

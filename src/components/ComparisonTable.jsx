import { ArrowUpRight, Crown, Star } from 'lucide-react'
import { centers } from '../data/centers'
import { criteria } from '../data/site'
import Logo from './Logo'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { FacebookIcon } from './FacebookButton'

// shared column template so the header, the detached #1 card, and the rows align
const COLS = 'grid-cols-[44px_1.7fr_repeat(7,minmax(0,0.9fr))_112px]'

function Cells({ c, isTop }) {
  return (
    <>
      {/* rank */}
      <div className="flex justify-center">
        {isTop ? (
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 font-display text-[16px] font-bold text-brand-900 shadow-sm ring-1 ring-gold-400/60">
            1
          </span>
        ) : (
          <span className="nums font-display text-lg font-semibold text-ink/70">{c.rank}</span>
        )}
      </div>

      {/* center */}
      <div className="flex min-w-0 items-center gap-3">
        <Logo center={c} size={isTop ? 42 : 34} rounded={isTop ? 12 : 10} />
        <div className="min-w-0 leading-tight">
          <div
            className={`flex items-center gap-1.5 ${
              isTop ? 'text-[16px] font-bold text-brand-900' : 'truncate font-semibold text-ink'
            }`}
          >
            {c.short}
            {isTop && <Crown className="h-4 w-4 shrink-0 text-gold-500" />}
          </div>
          {isTop ? (
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gold-200">
                <Star className="h-2.5 w-2.5 fill-current" /> Best Overall
              </span>
              <span className="text-[11.5px] text-muted">{c.format}</span>
            </div>
          ) : (
            <div className="text-[11.5px] text-muted">{c.format}</div>
          )}
        </div>
      </div>

      {/* score */}
      <div className="flex justify-center">
        <span
          className={`nums inline-block font-bold ${
            isTop
              ? 'rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 px-3 py-1.5 text-[16px] text-brand-900 shadow-sm ring-1 ring-gold-400/60'
              : 'rounded-lg bg-brand-50 px-2.5 py-1 text-sm text-brand-700'
          }`}
        >
          {c.score.toFixed(1)}
        </span>
      </div>

      {/* metrics */}
      {criteria.map((cr) => (
        <div
          key={cr.key}
          className={`nums text-center ${isTop ? 'text-[15px] font-bold text-brand-900' : 'text-ink/80'}`}
        >
          {c.metrics[cr.key]}
        </div>
      ))}

      {/* visit */}
      <div className="flex items-center justify-end gap-2">
        {!c.website ? null : isTop ? (
          <a
            href={c.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-brand-700 px-3 py-1.5 text-[12px] font-bold text-paper transition-colors hover:bg-brand-800"
          >
            Visit <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <a
            href={c.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-brand-700 hover:text-brand-900"
          >
            Visit <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {c.facebook && (
          <a
            href={c.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${c.short} on Facebook`}
            title="Facebook page"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200 transition-colors hover:bg-brand-700 hover:text-paper"
          >
            <FacebookIcon className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </>
  )
}

// short labels for the compact mobile metric grid
const SHORT = {
  outcomes: 'Outcomes',
  faculty: 'Faculty',
  curriculum: 'Curriculum',
  support: 'Support',
  resources: 'Resources',
  value: 'Value',
}

function MobileRow({ c, isTop }) {
  return (
    <div
      className={`relative h-full rounded-2xl p-4 ${
        isTop
          ? 'border-2 border-gold-400 bg-gradient-to-br from-gold-200 via-gold-100 to-gold-200/70 shadow-gold'
          : 'border border-line bg-panel shadow-card'
      }`}
    >
      {isTop && (
        <span className="absolute -top-3 left-4 inline-flex items-center gap-1 rounded-full bg-brand-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gold-200 shadow-sm">
          <Crown className="h-3 w-3" /> #1 Ranked
        </span>
      )}

      {/* header: rank · logo · name · score */}
      <div className="flex items-center gap-3">
        {isTop ? (
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 font-display text-[15px] font-bold text-brand-900 ring-1 ring-gold-400/60">
            1
          </span>
        ) : (
          <span className="nums w-8 shrink-0 text-center font-display text-lg font-semibold text-ink/70">
            {c.rank}
          </span>
        )}
        <Logo center={c} size={40} rounded={11} />
        <div className="min-w-0 flex-1 leading-tight">
          <div className={`truncate font-display text-[15.5px] font-bold ${isTop ? 'text-brand-900' : 'text-ink'}`}>
            {c.short}
          </div>
          <div className="mt-0.5 truncate text-[12px] text-muted">{c.format}</div>
        </div>
        <span
          className={`nums shrink-0 font-bold ${
            isTop
              ? 'rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 px-2.5 py-1 text-[16px] text-brand-900 ring-1 ring-gold-400/60'
              : 'rounded-lg bg-brand-50 px-2.5 py-1 text-[15px] text-brand-700'
          }`}
        >
          {c.score.toFixed(1)}
        </span>
      </div>

      {/* metrics */}
      <div
        className={`mt-3.5 grid grid-cols-3 gap-px overflow-hidden rounded-xl ${
          isTop ? 'bg-gold-300/70 ring-1 ring-gold-300/70' : 'bg-line ring-1 ring-line'
        }`}
      >
        {criteria.map((cr) => (
          <div key={cr.key} className={`px-1.5 py-2 text-center ${isTop ? 'bg-panel/85' : 'bg-paper/80'}`}>
            <div className={`nums text-[15px] font-bold ${isTop ? 'text-brand-900' : 'text-ink'}`}>
              {c.metrics[cr.key]}
            </div>
            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
              {SHORT[cr.key]}
            </div>
          </div>
        ))}
      </div>

      {/* actions */}
      <div className="mt-3.5 flex gap-2">
        {c.website && (
          <a
            href={c.website}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-[13.5px] font-semibold transition-colors ${
              isTop
                ? 'bg-brand-700 text-paper hover:bg-brand-800'
                : 'border-[1.5px] border-brand-700/80 bg-panel text-brand-700 hover:bg-brand-700 hover:text-paper'
            }`}
          >
            Visit <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
        {c.facebook && (
          <a
            href={c.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${c.short} on Facebook`}
            className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-brand-700/30 bg-panel/80 px-4 text-[13.5px] font-semibold text-brand-700 transition-colors hover:border-brand-700 hover:bg-brand-700 hover:text-paper ${
              c.website ? '' : 'flex-1'
            }`}
          >
            <FacebookIcon className="h-4 w-4" /> {c.website ? 'Facebook' : 'Facebook Page'}
          </a>
        )}
      </div>
    </div>
  )
}

export default function ComparisonTable() {
  const top = centers[0]
  const rest = centers.slice(1)

  return (
    <section id="compare" aria-labelledby="compare-title" className="cv container-rail scroll-mt-20 py-12 sm:py-16">
      <SectionHeading
        id="compare-title"
        eyebrow="Side by side"
        title="Compare NCLEX review centers in the Philippines"
        sub="The full scorecard for all ten centers — pass outcomes, faculty, curriculum, support, resources and value, side by side."
      />

      {/* mobile / tablet: stacked cards — no sideways scrolling */}
      <Reveal className="mt-8 grid gap-4 pt-3 sm:grid-cols-2 xl:hidden">
        {centers.map((c, i) => (
          <div key={c.id} className={i === 0 ? 'sm:col-span-2' : ''}>
            <MobileRow c={c} isTop={i === 0} />
          </div>
        ))}
      </Reveal>

      {/* desktop: full scorecard table */}
      <Reveal className="mt-9 hidden xl:block">
        <div className="pb-6 pt-4">
          <div className="min-w-[900px] px-6">
            {/* header */}
            <div className={`grid ${COLS} items-center gap-x-3 px-4 pb-3 text-[12px] uppercase tracking-wide text-muted`}>
              <div className="text-center font-semibold">#</div>
              <div className="font-semibold">Review center</div>
              <div className="text-center font-semibold">Score</div>
              {criteria.map((cr) => (
                <div key={cr.key} className="text-center font-semibold leading-tight">
                  {cr.label}
                </div>
              ))}
              <div />
            </div>

            {/* detached, lifted #1 card */}
            <div
              className={`relative z-10 mt-2 mb-5 grid ${COLS} items-center gap-x-3 rounded-2xl border-2 border-gold-400 bg-gradient-to-r from-gold-200 via-gold-100 to-gold-200/70 px-4 py-4 transition-transform lg:-translate-y-1 lg:hover:-translate-y-2`}
              style={{
                boxShadow:
                  '0 2px 3px rgba(0,0,0,0.06), 0 26px 50px -18px rgba(90,40,15,0.45), 0 14px 26px -12px rgba(176,133,42,0.55)',
              }}
            >
              {/* cast shadow onto the table below — sells the lifted / detached look */}
              <span className="pointer-events-none absolute inset-x-8 -bottom-4 -z-10 h-7 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.3),transparent)]" />
              {/* floating "#1" tab */}
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-brand-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gold-200 shadow-sm">
                <Crown className="h-3 w-3" /> #1 Ranked
              </span>
              <Cells c={top} isTop />
            </div>

            {/* the rest, with a recessed slot where #1 lifted off */}
            <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[inset_0_11px_15px_-11px_rgba(0,0,0,0.16)]">
              {rest.map((c) => (
                <div
                  key={c.id}
                  className={`grid ${COLS} items-center gap-x-3 border-b border-line/70 px-4 py-3 text-sm transition-colors last:border-0 hover:bg-paper/60`}
                >
                  <Cells c={c} isTop={false} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

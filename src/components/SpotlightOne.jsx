import {
  ArrowUpRight,
  Check,
  Crown,
  MapPin,
  Infinity as InfinityIcon,
} from "lucide-react";
import { centers } from "../data/centers";
import { criteria } from "../data/site";
import Logo from "./Logo";
import FacebookButton from "./FacebookButton";
import Reveal from "./Reveal";
import { useInView } from "../hooks/useInView";

function ScoreRing({ value }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const r = 52;
  const c = 2 * Math.PI * r;
  const pct = inView ? value / 100 : 0;

  return (
    <div ref={ref} className="relative grid h-36 w-36 place-items-center">
      <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="9"
        />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#goldgrad)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - c * pct}
          style={{
            transition: "stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1)",
          }}
        />
        <defs>
          <linearGradient id="goldgrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7ECCF" />
            <stop offset="100%" stopColor="#C9A33A" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <div className="nums font-display text-3xl font-semibold text-white">
          {value.toFixed(1)}
        </div>
        <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-gold-200">
          Score
        </div>
      </div>
    </div>
  );
}

export default function SpotlightOne() {
  const c = centers[0];

  return (
    <section
      id="spotlight"
      className="container-rail scroll-mt-24 py-12 sm:py-16"
    >
      <Reveal className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-7 text-paper shadow-lift sm:p-10">
        {/* glow accents */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-300/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-200 ring-1 ring-gold-300/30">
              <Crown className="h-4 w-4" />
              <span className="font-display text-[22px] font-bold leading-none tracking-normal text-gold-100">
                #1
              </span>
              <span aria-hidden="true">·</span> Editor’s Choice 2026
            </span>

            <div className="mt-5 flex items-center gap-4">
              <div className="rounded-2xl ring-2 ring-gold-300/60 ring-offset-2 ring-offset-brand-800">
                <Logo center={c} size={64} rounded={16} />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  {c.name}
                </h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-brand-100">
                  <MapPin className="h-4 w-4 text-gold-200" /> {c.location}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-brand-50/90">
              {c.summary}
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {c.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-[14px] text-brand-50"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-300 text-brand-900">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={c.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Visit {c.short} <ArrowUpRight className="h-4 w-4" />
              </a>
              <FacebookButton href={c.facebook} dark />
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[13px] font-medium text-gold-100 ring-1 ring-white/15">
                <InfinityIcon className="h-4 w-4" /> Unlimited review until you
                pass
              </span>
            </div>
          </div>

          {/* Right — score panel */}
          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <ScoreRing value={c.score} />
              <div className="text-right">
                <div className="nums font-display text-4xl font-semibold text-gold-200">
                  {c.statline.value}
                </div>
                <div className="text-[11px] uppercase tracking-wide text-brand-100">
                  {c.statline.label}
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {criteria.map((cr) => (
                <div key={cr.key}>
                  <div className="mb-1 flex justify-between text-[12px] text-brand-100">
                    <span>{cr.label}</span>
                    <span className="nums font-semibold text-white">
                      {c.metrics[cr.key]}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <Bar value={c.metrics[cr.key]} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Bar({ value }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <div
      ref={ref}
      className="h-full rounded-full bg-gradient-to-r from-gold-200 to-gold-400 transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ width: inView ? `${value}%` : "0%" }}
    />
  );
}

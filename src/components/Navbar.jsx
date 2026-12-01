import { Menu, X, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'

const links = [
  { href: '#rankings', label: 'Rankings' },
  { href: '#spotlight', label: '#1 Pick' },
  { href: '#categories', label: 'Best by Category' },
  { href: '#compare', label: 'Compare' },
  { href: '#faq', label: 'FAQ' },
]

// Static markup — the sticky surface and the mobile menu are wired up by
// enhance.js (no framework JS shipped to the browser).
export default function Navbar() {
  return (
    <header id="site-header" className="site-header fixed inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="container-rail flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl shadow-sm">
            <img src="/logo.svg" alt="" width="40" height="40" className="h-full w-full object-cover" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[19px] font-bold tracking-tight text-ink">
              {site.name}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              Top 10 Rankings
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm font-medium text-muted transition-colors hover:text-ink after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-brand-500 after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={site.topCenterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden h-10 px-4 py-0 text-[13px] sm:inline-flex"
          >
            Visit our #1 <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            id="menu-btn"
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel text-ink lg:hidden"
            aria-label="Toggle menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" data-icon="open" />
            <X className="hidden h-5 w-5" data-icon="close" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div id="mobile-menu" hidden className="border-t border-line bg-paper lg:hidden">
        <div className="container-rail flex flex-col py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="border-b border-line/70 py-3 text-sm font-medium text-ink last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a href={site.topCenterUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
            Visit our #1 pick <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  )
}

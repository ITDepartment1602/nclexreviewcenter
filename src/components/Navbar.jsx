import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'

const links = [
  { href: '#rankings', label: 'Rankings' },
  { href: '#spotlight', label: '#1 Pick' },
  { href: '#compare', label: 'Compare' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-paper/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-rail flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl shadow-sm transition-transform group-hover:scale-105">
            <img src="/logo.svg" alt={`${site.name} icon`} className="h-full w-full object-cover" />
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

        <div className="hidden items-center gap-7 md:flex">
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
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel text-ink md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-line bg-paper/95 backdrop-blur-md md:hidden">
          <div className="container-rail flex flex-col py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-3 text-sm font-medium text-ink last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href={site.topCenterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4"
            >
              Visit our #1 pick <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

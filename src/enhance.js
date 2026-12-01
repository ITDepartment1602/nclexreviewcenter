// The only JavaScript the page ships (~1 KB gzipped). The HTML is fully
// pre-rendered at build time, so everything below is progressive enhancement:
// header surface, mobile menu, and (on capable devices only) scroll effects.
import './index.css'

const root = document.documentElement
const nav = navigator
const conn = nav.connection || {}

const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
const lowEnd =
  prefersReducedMotion ||
  conn.saveData === true ||
  (nav.deviceMemory && nav.deviceMemory <= 4) ||
  (nav.hardwareConcurrency && nav.hardwareConcurrency <= 4)

// 1) Header surface once the page scrolls — IntersectionObserver, no scroll handler
const header = document.getElementById('site-header')
const sentinel = document.getElementById('top-sentinel')
if (header && sentinel && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('is-stuck', !entry.isIntersecting)
  }).observe(sentinel)
}

// 2) Mobile menu
const menuBtn = document.getElementById('menu-btn')
const menu = document.getElementById('mobile-menu')
if (menuBtn && menu) {
  const iconOpen = menuBtn.querySelector('[data-icon="open"]')
  const iconClose = menuBtn.querySelector('[data-icon="close"]')
  const setOpen = (open) => {
    menu.hidden = !open
    menuBtn.setAttribute('aria-expanded', String(open))
    iconOpen.classList.toggle('hidden', open)
    iconClose.classList.toggle('hidden', !open)
  }
  menuBtn.addEventListener('click', () => setOpen(menu.hidden))
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false)
  })
}

// 3) Motion — skipped entirely on low-end devices, reduced-motion and Save-Data
if (!lowEnd) {
  root.classList.add('fx') // enables smooth scrolling + decorative shine

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('rv-hide')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    // Everything below the hero fades/slides in once; the hero never waits on JS.
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.closest('#top')) return
      el.classList.add('rv-hide')
      io.observe(el)
    })
  }
}

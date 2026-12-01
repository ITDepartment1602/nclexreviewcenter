# NCLEX Review Center — Top 10 NCLEX Review Centers in the Philippines

A static, single-page React site that ranks NCLEX review centers in the
Philippines as a polished "best-of" guide. **NCLEX Amplified Review Center is
featured at #1** with a podium, a dedicated spotlight, a full ranked list, a
side-by-side comparison table, and an FAQ.

**Look & feel:** Academic Burgundy & Cream theme with a modern **serif** pairing
(**Fraunces** for headings + **Newsreader** for body), a custom gold "official
seal" brand emblem, and light scroll-reveal animations (disabled automatically on
low-end devices).

Built with **React + Vite + Tailwind CSS**. No backend — deploy the `dist/`
folder anywhere static (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3…).

## Performance & SEO (how it works)

- **Pre-rendered at build time.** `npm run build` runs `vite build` and then
  `scripts/prerender.mjs`, which renders the whole React app to plain static HTML
  and inlines the CSS + JS. The browser ships **no React** — only a ~1 KB script
  (`src/enhance.js`) for the mobile menu, sticky header and scroll effects. Search
  engines read all the content without executing JavaScript.
- **Low-end devices:** blur filters and infinite animations were removed; scroll
  effects switch off when the device has ≤4 cores / ≤4 GB RAM, Save-Data or
  reduced-motion is on. Below-the-fold sections use `content-visibility: auto`.
- **Self-hosted, subsetted serif fonts** (`public/fonts`) — no Google Fonts requests.
- **Logos are 128 px WebP** (`public/logos`, ~2–6 KB each).
- **SEO:** title/description/canonical/Open Graph/Twitter tags and JSON-LD
  (Organization, WebSite, CollectionPage, ItemList of the 10 centers, FAQPage) are
  generated from the same data as the page in `src/seo-head.js`. `robots.txt` and
  `sitemap.xml` (fresh `lastmod` every build) live in `public/`. Cache + security
  headers are in `vercel.json`.
- Edit the page title / meta description in `seo` inside `src/data/site.js`.

## Run it locally

```bash
npm install
npm run dev        # start the dev server (hot reload)
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

Then open the URL printed in the terminal (dev defaults to http://localhost:5173).

## Project structure

```
src/
  data/
    centers.js     # the 10 review centers + scores, descriptions, brand colors
    site.js        # site copy, SEO title/description, score sub-metric labels, FAQ
  components/       # Navbar, Hero, SpotlightOne (#1), RankingList + CenterCard,
                    # Categories, ComparisonTable, Guide, FAQ, CTABand, Footer,
                    # Logo, ScoreBar, Reveal, SectionHeading (all pure markup)
  App.jsx           # page composition
  entry-server.jsx  # build-time render entry (used by scripts/prerender.mjs)
  seo-head.js       # meta tags + JSON-LD generated from the data files
  enhance.js        # the only client-side JS (menu, sticky header, reveals)
  main.jsx          # dev-server entry only
  index.css         # Tailwind layers, self-hosted @font-face, effect utilities
scripts/prerender.mjs # static HTML generation + sitemap
vercel.json         # caching + security headers
tailwind.config.js  # colors (burgundy + gold + cream), fonts (Fraunces / Newsreader, serif)
```

## How to edit the content

- **Change a ranking, score, or description:** edit `src/data/centers.js`. Each
  center has a `rank`, `score` (the composite "Review Score"), a `metrics`
  object (the six sub-scores), `highlights`, `summary`, `location`, `website`,
  and brand colors. The order on the page follows the array order — keep
  `rank: 1` (NCLEX Amplified) first.
- **Rename the score sub-metrics:** edit `criteria` in `src/data/site.js`.
- **Change the FAQ:** edit `faqs` in `src/data/site.js`.
- **Change the brand emblem:** edit `public/logo.svg` and `public/favicon.svg`.

## Using real logo images instead of the monograms

Each center currently shows a clean gradient **monogram** built from its initials
and brand colors (`<Logo />`). To use an official logo image instead:

1. Resize it to a square **128×128 WebP** (keeps the page fast on slow phones) and
   drop it into `public/logos/` with a simple lowercase name, e.g.
   `public/logos/amplified.webp`.
2. Add `logo: '/logos/amplified.webp'` to that center in `src/data/centers.js`.

Logos are shown with `object-cover`, so they fill the tile and the rounded corners
crop them; use roughly square images for the cleanest result.

`<Logo />` will automatically render the image when `logo` is present (all ten
centers are already wired up).

## Before publishing — a few practical notes

Every listed center is real and described neutrally-to-positively (no invented
negative statistics about named competitors). Before going live, you should:

- Confirm each competitor's **name, website, and logo usage** is acceptable to you.
- Keep NCLEX Amplified's headline stats (**94.7% passing rate**, **unlimited
  review until you pass**) accurate to what you can substantiate.
- Consider adding your own contact details / domain and analytics.
```

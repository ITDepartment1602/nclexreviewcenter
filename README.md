# NCLEX Review Center — Top 10 NCLEX Review Centers in the Philippines

A static, single-page React site that ranks NCLEX review centers in the
Philippines as a polished "best-of" guide. **NCLEX Amplified Review Center is
featured at #1** with a podium, a dedicated spotlight, a full ranked list, a
side-by-side comparison table, and an FAQ.

**Look & feel:** Academic Burgundy & Cream theme with a modern **serif** pairing
(**Fraunces** for headings + **Newsreader** for body), a custom gold "official
seal" brand emblem, and scroll-reveal animations.

Built with **React + Vite + Tailwind CSS**. No backend — deploy the `dist/`
folder anywhere static (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3…).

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
    site.js        # site copy, the score sub-metric labels, FAQ
  components/       # Navbar, Hero (podium), SpotlightOne (#1), CenterCard,
                    # RankingList, ComparisonTable, FAQ, CTABand, Footer,
                    # Logo, ScoreBar, CountUp, Reveal, SectionHeading
  App.jsx           # page composition
  index.css         # Tailwind layers + design tokens / animations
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
- **Change the brand emblem:** edit `src/components/Brand.jsx` (and
  `public/favicon.svg` to match).

## Using real logo images instead of the monograms

Each center currently shows a clean gradient **monogram** built from its initials
and brand colors (`<Logo />`). To use an official logo image instead:

1. Drop the image into `public/logos/` (e.g. `public/logos/amplified.png`).
2. Add `logo: '/logos/amplified.png'` to that center in `src/data/centers.js`.

If the filename contains spaces, URL-encode them — a space becomes `%20`
(e.g. `St. Louis Review.jpg` → `'/logos/St.%20Louis%20Review.jpg'`). Logos are
shown with `object-cover`, so they fill the tile and the rounded corners crop
them; use roughly square images for the cleanest result.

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

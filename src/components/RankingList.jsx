import { centers } from '../data/centers'
import CenterCard from './CenterCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function RankingList() {
  return (
    <section id="rankings" aria-labelledby="rankings-title" className="container-rail scroll-mt-20 py-12 sm:py-16">
      <SectionHeading
        id="rankings-title"
        eyebrow="The full ranking"
        title="All 10 NCLEX review centers in the Philippines, ranked"
        sub="From the #1 pick to the rest of the best — each center’s score, standout strengths, and who it’s best for."
      />

      {/* Each card skips rendering until near the viewport (content-visibility).
          Padding + negative margin keep its shadow/hover lift from being clipped. */}
      <ol className="mt-8">
        {centers.map((center, i) => (
          <li key={center.id} className="cv-card mt-4 -mb-16 pb-16 pt-2">
            <Reveal delay={i % 2 === 0 ? 1 : 2}>
              <CenterCard center={center} />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

import { centers } from '../data/centers'
import CenterCard from './CenterCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function RankingList() {
  return (
    <section id="rankings" className="container-rail scroll-mt-20 py-12 sm:py-16">
      <SectionHeading
        eyebrow="The full ranking"
        title="All 10 centers, ranked"
        sub="From the #1 pick to the rest of the best — each center’s score, standout strengths, and who it’s best for."
      />

      <div className="mt-10 space-y-6">
        {centers.map((center, i) => (
          <Reveal key={center.id} delay={i % 2 === 0 ? 1 : 2}>
            <CenterCard center={center} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

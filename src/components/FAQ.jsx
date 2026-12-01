import { Plus } from 'lucide-react'
import { faqs } from '../data/site'
import SectionHeading from './SectionHeading'

// Native <details> accordion: zero JavaScript, and every answer stays in the
// HTML for search engines. `name` makes it exclusive in supporting browsers.
export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="cv container-rail scroll-mt-20 py-12 sm:py-16">
      <SectionHeading
        id="faq-title"
        eyebrow="Questions, answered"
        title="NCLEX review center FAQs"
        sub="Straight answers for Filipino nurses choosing an NCLEX review center."
      />

      <div className="mx-auto mt-9 max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel shadow-card">
        {faqs.map((item, i) => (
          <details key={item.q} name="faq" open={i === 0} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-[16px] font-semibold text-ink">{item.q}</h3>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-brand-700 transition-transform duration-200 group-open:rotate-45 group-open:bg-brand-700 group-open:text-paper">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-muted sm:px-6">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

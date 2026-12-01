import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../data/site'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="container-rail scroll-mt-20 py-12 sm:py-16">
      <SectionHeading
        eyebrow="Questions, answered"
        title="How the ranking works"
        sub="Straight answers on our method, independence, and why the order is what it is."
      />

      <div className="mx-auto mt-9 max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel shadow-card">
        {faqs.map((item, i) => {
          const isOpen = open === i
          return (
            <Reveal key={item.q} as="div">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                aria-expanded={isOpen}
              >
                <span className="font-display text-[16px] font-semibold text-ink">{item.q}</span>
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-brand-700 transition-transform duration-300 ${
                    isOpen ? 'rotate-45 bg-brand-700 text-paper' : ''
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
              <div
                className="grid overflow-hidden transition-all duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
              >
                <div className="min-h-0">
                  <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-muted sm:px-6">
                    {item.a}
                  </p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../../data/contact'
import Reveal from '../ui/Reveal'

/**
 * Accordion of frequently asked questions. One answer is open at a time.
 */
function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y scroll-mt-20">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <Reveal as="header" className="lg:col-span-4">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="mt-3 text-3xl md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-sm text-muted md:text-base">
            Can’t find what you’re looking for? Send us a message using the form above.
          </p>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-8">
          <ul className="divide-y divide-line border-y border-line">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              const panelId = `faq-panel-${index}`

              return (
                <li key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold"
                    >
                      <span className="transition-colors group-hover:text-forest-700">
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen ? 'rotate-45 bg-forest-900 text-white' : 'bg-mint-100'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  {/* grid-rows trick animates the height smoothly */}
                  <div
                    id={panelId}
                    role="region"
                    className={`grid transition-[grid-template-rows] duration-500 ease-smooth ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <p className="overflow-hidden pr-12 text-sm leading-relaxed text-muted">
                      <span className="block pb-5">{faq.answer}</span>
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default FaqSection

import { ArrowRight, CheckCircle2, Leaf } from 'lucide-react'
import { impact } from '../../data/home'
import CountUp from '../ui/CountUp'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

/**
 * Light mint section with animated impact numbers, a short story
 * about how funds are used and a strip of partner logos.
 */
function ImpactSection() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-title"
      className="scroll-mt-20 bg-mint-100 py-16 md:py-24"
    >
      <div className="container-x">
        {/* Animated stats */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-forest-900/10 pb-10 md:grid-cols-4 md:pb-12">
          {impact.stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 100}
              className="group flex flex-col-reverse"
            >
              <dt className="mt-1 text-xs text-forest-900/70 md:text-sm">{stat.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-forest-700 md:text-5xl">
                <CountUp end={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>

        {/* Story + CTA */}
        <Reveal className="grid gap-8 py-10 md:py-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="impact-title" className="text-2xl md:text-3xl">
              {impact.title}
            </h2>
            <Button
              href={impact.cta.href}
              variant="light"
              size="sm"
              className="group mt-6"
            >
              <span className="h-2 w-2 rounded-full bg-ink" />
              {impact.cta.label}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-ink/75 md:text-base lg:col-span-8">
            {impact.paragraphs.map((text) => (
              <p key={text.slice(0, 20)}>{text}</p>
            ))}
            <ul className="flex flex-wrap gap-2 pt-2">
              {impact.highlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-forest-900"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-mint-500" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-xs text-forest-900/50">{impact.footnote}</p>
          </div>
        </Reveal>

        {/* Partners */}
        <Reveal
          id="partners"
          className="grid scroll-mt-24 items-center gap-6 border-t border-forest-900/10 pt-10 md:grid-cols-12"
        >
          <p className="text-xs text-forest-900/70 md:col-span-3">
            {impact.partnersLabel}
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:col-span-9 lg:grid-cols-6">
            {impact.partners.map((name) => (
              <li
                key={name}
                className="flex items-center justify-center gap-1.5 text-base font-bold tracking-tight text-ink/50 grayscale transition-all duration-300 hover:scale-105 hover:text-forest-900 md:justify-start"
              >
                <Leaf className="h-4 w-4" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default ImpactSection

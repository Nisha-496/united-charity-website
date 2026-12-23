import { ArrowRight, Heart, Quote } from 'lucide-react'
import { hero } from '../../data/home'
import SmartLink from '../ui/SmartLink'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { unsplashSrcSet } from '../../utils/image'

/**
 * Home hero: page title, large photo card and a "results" stats card.
 */
function HeroSection() {
  const { card, results } = hero

  return (
    <section className="container-x pt-8 pb-10 md:pt-12 md:pb-14">
      {/* Title block */}
      <Reveal className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-mint-500" />
          {hero.badge}
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
          {hero.title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          {hero.intro}
        </p>
      </Reveal>

      {/* Cards */}
      <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3">
        {/* Photo card */}
        <Reveal delay={150} className="lg:col-span-2">
          <article className="group relative h-full min-h-[360px] overflow-hidden rounded-card bg-forest-900 md:min-h-[440px]">
            <img
              src={card.image}
              srcSet={unsplashSrcSet(card.image)}
              sizes="(min-width: 1024px) 66vw, 100vw"
              alt={card.imageAlt}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[60%_center] grayscale transition-transform duration-[1.2s] ease-smooth group-hover:scale-105"
              fetchPriority="high"
            />
            {/* Dark gradient keeps the white text readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/10" />

            <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-6 md:p-8">
              <h2 className="max-w-xs text-2xl leading-tight text-white md:text-4xl">
                {card.heading.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <SmartLink
                  href={card.cta.href}
                  className="group/cta inline-flex w-fit items-center gap-2 text-sm font-medium text-white"
                >
                  {card.cta.label}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover/cta:translate-x-1">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </SmartLink>

                <blockquote className="hidden max-w-[240px] sm:block rounded-2xl bg-white/10 p-4 text-xs leading-relaxed text-white/90 backdrop-blur-md">
                  <Quote className="mb-2 h-4 w-4 text-mint-300" />
                  {card.quote}
                </blockquote>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Results card */}
        <Reveal delay={300}>
          <aside className="flex h-full flex-col rounded-card bg-mint-300 p-6 md:p-8">
            <p className="text-sm font-medium text-forest-900">{results.title}</p>

            <ul className="mt-4 flex-1 divide-y divide-forest-900/15 sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:block lg:divide-x-0 lg:divide-y">
              {results.stats.map((stat) => (
                <li key={stat.label} className="py-4 sm:px-4 sm:first:pl-0 lg:px-0">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                      {stat.value}
                    </span>
                    <span className="text-xs text-forest-900/80">{stat.label}</span>
                  </p>
                </li>
              ))}
            </ul>

            {/* Goal progress */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-forest-900/80">
                <span>{results.goal.label}</span>
                <span className="font-semibold text-forest-900">
                  {results.goal.percent}%
                </span>
              </div>
              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-forest-900/15"
                role="progressbar"
                aria-valuenow={results.goal.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={results.goal.label}
              >
                <div
                  className="h-full origin-left animate-[grow_1.6s_var(--ease-smooth)_0.6s_both] rounded-full bg-forest-900"
                  style={{ width: `${results.goal.percent}%` }}
                />
              </div>
            </div>

            <Button href="#donate" className="mt-6 w-full">
              <Heart className="h-4 w-4" /> Donate Now
            </Button>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}

export default HeroSection

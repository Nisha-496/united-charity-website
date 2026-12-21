import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../../data/home'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import Reveal from '../ui/Reveal'

const AUTOPLAY_MS = 6000

// "Priya Sharma" -> "PS"
const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

/**
 * Testimonial slider: auto-plays, pauses on hover/focus and can be
 * controlled with the arrow buttons or dots.
 */
function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const total = testimonials.length

  const goTo = useCallback((next) => setIndex((next + total) % total), [total])

  useEffect(() => {
    if (paused || reducedMotion) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [paused, reducedMotion, total])

  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      className="scroll-mt-20 bg-forest-900 py-16 text-white md:py-24"
    >
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal as="header" className="min-w-0 lg:col-span-4">
          <p className="text-xs font-medium tracking-wide text-mint-300 uppercase">
            Success Stories
          </p>
          <h2 id="stories-title" className="mt-3 text-3xl text-white md:text-4xl">
            Voices of the lives we touch
          </h2>
          <p className="mt-4 max-w-sm text-sm text-white/60">
            Real words from the students, parents, volunteers and village leaders we work
            with every day.
          </p>

          {/* Controls */}
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous story"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-mint-300 hover:bg-mint-300 hover:text-forest-900"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next story"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-mint-300 hover:bg-mint-300 hover:text-forest-900"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="ml-2 text-sm text-white/50 tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
        </Reveal>

        {/* Slides */}
        <Reveal
          delay={150}
          className="relative min-w-0 lg:col-span-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-card bg-white/5 ring-1 ring-white/10">
            <ul
              className="flex transition-transform duration-700 ease-smooth"
              style={{ transform: `translateX(-${index * 100}%)` }}
              aria-live="polite"
            >
              {testimonials.map((item, i) => (
                <li
                  key={item.name}
                  className="w-full shrink-0 p-6 md:p-10"
                  aria-hidden={i !== index}
                >
                  <Quote className="h-8 w-8 rotate-180 fill-mint-300 text-mint-300" />
                  <blockquote className="mt-5 text-lg leading-relaxed text-white/90 md:text-2xl">
                    “{item.quote}”
                  </blockquote>
                  <div className="mt-8 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-300 text-sm font-semibold text-forest-900">
                      {initials(item.name)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{item.name}</span>
                      <span className="block text-xs text-white/50">{item.role}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Dots */}
          <div className="mt-5 flex justify-center gap-2 lg:justify-start">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show story ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === index ? 'w-8 bg-mint-300' : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default TestimonialsSection

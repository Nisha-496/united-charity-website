import { useId, useState } from 'react'
import { ArrowRight, Asterisk, Quote } from 'lucide-react'
import { timeline } from '../../data/home'
import CurvedMarquee from '../ui/CurvedMarquee'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

/* ------------------------------------------------------------------
   Asterisk-shaped photo: three rounded bars rotated 0°, 60° and 120°
   are used as a clip path over the image.
------------------------------------------------------------------- */
function AsteriskImage({ src, alt }) {
  const clipId = useId()

  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={alt} className="h-full w-full">
      <defs>
        <clipPath id={clipId}>
          {[0, 60, 120].map((angle) => (
            <rect
              key={angle}
              x="72"
              y="0"
              width="56"
              height="200"
              rx="4"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </clipPath>
      </defs>
      <image
        href={src}
        width="200"
        height="200"
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
        style={{ filter: 'grayscale(1) contrast(1.05)' }}
      />
    </svg>
  )
}

/* ------------------------------------------------------------------
   Decorative hero area with the curved ribbons and floating cards
------------------------------------------------------------------- */
function TimelineVisual() {
  return (
    <div className="relative left-1/2 mt-10 aspect-[12/7] w-[180%] max-w-none -translate-x-1/2 sm:w-[130%] md:mt-6 md:w-full md:max-w-5xl">
      {/* Ribbons — share one coordinate system with the layout */}
      <svg
        viewBox="0 0 1200 700"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <CurvedMarquee
          d="M -700 640 C -200 610, 380 480, 640 390"
          text={timeline.marquee}
          speed={45}
        />
        <CurvedMarquee
          d="M 560 330 C 800 230, 1100 200, 1900 260"
          text={timeline.marquee}
          speed={45}
          reverse
        />
      </svg>

      {/* Centre image */}
      <div className="group absolute top-1/2 left-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2">
        <div className="h-full w-full transition-transform duration-700 ease-smooth group-hover:rotate-[30deg]">
          <AsteriskImage src={timeline.image} alt={timeline.imageAlt} />
        </div>
      </div>

      {/* Floating chip (top-left) */}
      <div className="absolute top-[6%] left-[4%] hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2 pr-4 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 md:flex">
        <img
          src={timeline.avatar}
          alt=""
          className="h-9 w-9 rounded-full object-cover grayscale"
          loading="lazy"
          decoding="async"
        />
        <p className="max-w-[170px] text-xs leading-snug text-white/80">
          {timeline.chip}
        </p>
      </div>

      {/* Large quote mark */}
      <Quote
        aria-hidden="true"
        className="absolute top-[38%] left-[16%] hidden h-12 w-12 rotate-180 fill-mint-300 text-mint-300 md:block"
      />

      {/* Floating card (right) */}
      <div className="absolute top-[42%] right-[6%] hidden w-44 rounded-xl bg-white p-4 text-ink shadow-lift transition-transform duration-500 hover:-translate-y-1 hover:rotate-1 md:block">
        <Asterisk className="h-10 w-10 text-mint-400" strokeWidth={3} />
        <p className="mt-2 text-xs leading-relaxed">{timeline.card}</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------
   Milestones — click or hover a year to highlight it
------------------------------------------------------------------- */
function Milestones() {
  const [active, setActive] = useState(timeline.milestones.length - 1)

  return (
    <ol className="relative mt-10 grid gap-8 border-l border-white/15 pl-6 md:mt-4 md:grid-cols-4 md:gap-6 md:border-l-0 md:pl-0">
      {/* Horizontal line on desktop */}
      <span
        aria-hidden="true"
        className="absolute top-[34px] right-0 left-0 hidden h-px bg-white/15 md:block"
      />

      {timeline.milestones.map((item, index) => {
        const isActive = index === active

        return (
          <li key={item.year} className="relative">
            <button
              type="button"
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              aria-pressed={isActive}
              className="w-full text-left focus:outline-none"
            >
              {/* Year + dot */}
              <span
                className={`block text-xs transition-colors md:text-center ${
                  isActive ? 'text-mint-300' : 'text-white/50'
                }`}
              >
                {item.year}
              </span>
              <span
                aria-hidden="true"
                className={`absolute top-1 -left-[29px] block rounded-full transition-all duration-500 ease-smooth md:static md:mx-auto md:mt-3 ${
                  isActive
                    ? 'h-3 w-3 bg-mint-300 shadow-[0_0_0_6px_rgb(168_230_161/0.2)]'
                    : 'h-2.5 w-2.5 bg-mint-300/60'
                }`}
              />

              <span
                className={`mt-2 block text-sm font-semibold transition-colors md:mt-6 ${
                  isActive ? 'text-white' : 'text-white/60'
                }`}
              >
                {item.title}
              </span>
              <span
                className={`mt-2 block text-xs leading-relaxed transition-colors ${
                  isActive ? 'text-white/90' : 'text-white/60'
                }`}
              >
                {item.text}
              </span>
              <span
                className={`mt-3 inline-block rounded-full px-2.5 py-1 text-[11px] font-medium transition-all duration-300 ${
                  isActive ? 'bg-mint-300 text-forest-900' : 'bg-white/5 text-white/50'
                }`}
              >
                {item.stat}
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

/* ------------------------------------------------------------------
   Section
------------------------------------------------------------------- */
function TimelineSection() {
  const { eyebrow } = timeline

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-title"
      className="scroll-mt-20 overflow-hidden bg-forest-900 py-16 text-white md:py-24"
    >
      <div className="container-x">
        <Reveal as="header" className="text-center">
          <p className="text-xs text-white/70 md:text-sm">
            {eyebrow.before}{' '}
            <span className="relative inline-block font-medium text-white">
              {eyebrow.highlight}
              {/* Hand-drawn style underline */}
              <svg
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-2 w-full text-mint-300"
              >
                <path
                  d="M2 7 Q 50 1 98 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            {eyebrow.after}
          </p>
          <h2 id="timeline-title" className="mt-4 text-4xl text-white md:text-6xl">
            {timeline.title}
          </h2>
        </Reveal>

        <Reveal variant="scale" delay={150}>
          <TimelineVisual />
        </Reveal>
        <Reveal>
          <Milestones />
        </Reveal>

        <div className="mt-12 flex justify-center md:mt-14">
          <Button href={timeline.cta.href} variant="light" className="group">
            {timeline.cta.label}
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="h-3 w-3" />
            </span>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default TimelineSection

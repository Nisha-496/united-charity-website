import { story } from '../../data/about'
import CountUp from '../ui/CountUp'
import Reveal from '../ui/Reveal'
import { unsplashSrcSet } from '../../utils/image'

/**
 * "Our Story" — photo collage on one side, history text and
 * quick facts on the other.
 */
function StorySection() {
  const [mainImage, ...smallImages] = story.images

  return (
    <section aria-labelledby="story-title" className="container-x pb-16 md:pb-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Photo collage */}
        <Reveal variant="scale" className="grid grid-cols-2 gap-3 md:gap-4">
          <div className="group col-span-2 aspect-[16/9] overflow-hidden rounded-card">
            <img
              src={mainImage.src}
              srcSet={unsplashSrcSet(mainImage.src)}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt={mainImage.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover grayscale transition-all duration-700 ease-smooth group-hover:scale-105 group-hover:grayscale-0"
            />
          </div>
          {smallImages.map((image) => (
            <div
              key={image.src}
              className="group aspect-square overflow-hidden rounded-card"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover grayscale transition-all duration-700 ease-smooth group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
          ))}
        </Reveal>

        {/* Text */}
        <Reveal delay={150}>
          <p className="eyebrow">{story.eyebrow}</p>
          <h2 id="story-title" className="mt-3 text-3xl md:text-4xl">
            {story.title}
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/75 md:text-base">
            {story.paragraphs.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>

          {/* Quick facts */}
          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {story.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col-reverse rounded-2xl bg-mint-100 p-4 transition-colors duration-300 hover:bg-mint-300"
              >
                <dt className="mt-1 text-xs text-forest-900/70">{fact.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight">
                  {/* The founding year should not be formatted as 1,997 */}
                  {fact.value === 1997 ? (
                    '1997'
                  ) : (
                    <CountUp end={fact.value} suffix={fact.suffix} />
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

export default StorySection

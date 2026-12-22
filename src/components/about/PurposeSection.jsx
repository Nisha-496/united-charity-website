import { Eye, HeartHandshake, ShieldCheck, Sprout, Target, Users } from 'lucide-react'
import { purpose } from '../../data/about'
import Reveal from '../ui/Reveal'

const iconMap = { Users, ShieldCheck, Sprout, HeartHandshake }

/**
 * Mission and vision cards followed by our four core values.
 */
function PurposeSection() {
  return (
    <section
      id="vision"
      aria-labelledby="purpose-title"
      className="scroll-mt-20 bg-mint-100 py-16 md:py-24"
    >
      <div className="container-x">
        <Reveal as="header" className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What drives us</p>
          <h2 id="purpose-title" className="mt-3 text-3xl md:text-5xl">
            Mission, Vision & Values
          </h2>
        </Reveal>

        {/* Mission + vision */}
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2">
          <Reveal className="h-full">
            <article className="h-full rounded-card bg-forest-900 p-7 text-white md:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-300 text-forest-900">
                <Target className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl text-white">{purpose.mission.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{purpose.mission.text}</p>
            </article>
          </Reveal>
          <Reveal delay={150} className="h-full">
            <article className="h-full rounded-card bg-mint-300 p-7 md:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 text-mint-300">
                <Eye className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl">{purpose.vision.title}</h3>
              <p className="mt-3 leading-relaxed text-forest-900/80">
                {purpose.vision.text}
              </p>
            </article>
          </Reveal>
        </div>

        {/* Values */}
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {purpose.values.map((value, index) => {
            const Icon = iconMap[value.icon]
            return (
              <Reveal as="li" key={value.title} delay={index * 100}>
                <div className="group h-full rounded-card bg-white p-6 transition-all duration-500 ease-smooth hover:-translate-y-1 hover:shadow-lift">
                  <Icon className="h-6 w-6 text-forest-700 transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="mt-4 text-base">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default PurposeSection

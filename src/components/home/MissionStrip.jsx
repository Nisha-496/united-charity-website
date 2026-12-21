import { useState } from 'react'
import { GraduationCap, HeartHandshake, Sun, Users } from 'lucide-react'
import { missionPillars } from '../../data/home'
import Reveal from '../ui/Reveal'

// Map icon names from the data file to actual components
const iconMap = { HeartHandshake, GraduationCap, Users, Sun }

/**
 * Four mission pillars shown under the hero.
 * The dark top bar follows whichever pillar is hovered or focused.
 */
function MissionStrip() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="mission"
      aria-label="Our mission"
      className="container-x scroll-mt-24 pb-16 md:pb-24"
    >
      <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        {missionPillars.map((pillar, index) => {
          const Icon = iconMap[pillar.icon]
          const isActive = index === active

          return (
            <Reveal
              as="li"
              delay={index * 120}
              key={pillar.label}
              tabIndex={0}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="group relative cursor-default border-t border-line pt-5 pb-8 focus:outline-none"
            >
              {/* Animated indicator bar */}
              <span
                aria-hidden="true"
                className={`absolute -top-px left-0 h-[3px] bg-ink transition-all duration-500 ease-smooth ${
                  isActive ? 'w-full' : 'w-0'
                }`}
              />

              <div className="flex items-center gap-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 ${
                    isActive
                      ? 'bg-mint-300 text-forest-900'
                      : 'bg-mint-100 text-forest-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs text-muted">{pillar.label}</span>
              </div>

              <h3 className="mt-3 text-sm leading-snug font-semibold md:text-base">
                {pillar.title}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed transition-colors duration-300 ${
                  isActive ? 'text-ink/70' : 'text-muted'
                }`}
              >
                {pillar.text}
              </p>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}

export default MissionStrip

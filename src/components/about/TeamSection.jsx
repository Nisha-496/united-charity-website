import { team } from '../../data/about'
import Reveal from '../ui/Reveal'

// "Dr. Sana Qureshi" -> "SQ"
const initials = (name) =>
  name
    .replace('Dr. ', '')
    .split(' ')
    .map((part) => part[0])
    .join('')

/**
 * Leadership team cards. Avatars use initials; the card flips to
 * the dark theme on hover.
 */
function TeamSection() {
  return (
    <section id="team" aria-labelledby="team-title" className="section-y scroll-mt-20">
      <div className="container-x">
        <Reveal
          as="header"
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="eyebrow">Our people</p>
            <h2 id="team-title" className="mt-3 text-3xl md:text-5xl">
              Meet the Leadership Team
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted md:text-base">
            Supported by 120+ staff members and 300+ volunteers working on the ground
            every day.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
          {team.map((member, index) => (
            <Reveal as="li" key={member.name} delay={(index % 3) * 120}>
              <article className="group flex h-full gap-4 rounded-card border border-line p-5 transition-all duration-500 ease-smooth hover:border-forest-900 hover:bg-forest-900 md:p-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-mint-100 text-lg font-semibold text-forest-900 transition-colors duration-500 group-hover:bg-mint-300">
                  {initials(member.name)}
                </span>
                <div>
                  <h3 className="text-base transition-colors duration-500 group-hover:text-white">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-forest-700 transition-colors duration-500 group-hover:text-mint-300">
                    {member.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/60">
                    {member.bio}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default TeamSection

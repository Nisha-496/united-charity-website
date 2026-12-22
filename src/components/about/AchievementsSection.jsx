import { Award, FileText, Mail } from 'lucide-react'
import { achievements } from '../../data/about'
import { contactInfo } from '../../data/footer'
import useInView from '../../hooks/useInView'
import Reveal from '../ui/Reveal'

/* Horizontal bars showing how every dollar is spent */
function FundsBreakdown() {
  const [ref, inView] = useInView({ threshold: 0.4 })

  return (
    <ul ref={ref} className="space-y-4">
      {achievements.funds.map((item, index) => (
        <li key={item.label}>
          <div className="flex justify-between text-sm">
            <span className="text-white/80">{item.label}</span>
            <span className="font-semibold text-mint-300">{item.percent}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-mint-300 transition-[width] duration-[1.4s] ease-smooth"
              style={{
                width: inView ? `${item.percent}%` : '0%',
                transitionDelay: `${index * 120}ms`,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

/**
 * Awards, how funds are used and links to request annual reports.
 */
function AchievementsSection() {
  return (
    <section
      id="reports"
      aria-labelledby="achievements-title"
      className="scroll-mt-20 bg-forest-900 py-16 text-white md:py-24"
    >
      <div className="container-x">
        <Reveal as="header" className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-mint-300 uppercase">
            Recognition & Accountability
          </p>
          <h2 id="achievements-title" className="mt-3 text-3xl text-white md:text-5xl">
            Achievements & Annual Reports
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-2 lg:gap-16">
          {/* Awards timeline */}
          <Reveal>
            <h3 className="text-lg text-white">Awards & Recognition</h3>
            <ol className="mt-5 space-y-3">
              {achievements.awards.map((award) => (
                <li
                  key={award.title}
                  className="group flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:ring-mint-300/50"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint-300/15 text-mint-300 transition-transform duration-300 group-hover:rotate-12">
                    <Award className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{award.title}</p>
                    <p className="text-xs text-white/50">{award.by}</p>
                  </div>
                  <span className="text-xs text-white/40 tabular-nums">{award.year}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Funds + reports */}
          <Reveal delay={150}>
            <h3 className="text-lg text-white">Where every dollar goes</h3>
            <p className="mt-1 text-sm text-white/50">
              Based on our audited 2025–26 accounts.
            </p>
            <div className="mt-5">
              <FundsBreakdown />
            </div>

            <h3 className="mt-10 text-lg text-white">Annual Reports</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {achievements.reports.map((report) => (
                <li key={report.year}>
                  <a
                    href={`mailto:${contactInfo.email}?subject=Annual report ${report.year}`}
                    className="group flex h-full flex-col rounded-2xl border border-white/15 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-mint-300"
                  >
                    <FileText className="h-5 w-5 text-mint-300" />
                    <span className="mt-3 text-sm font-semibold">
                      Report {report.year}
                    </span>
                    <span className="text-xs text-white/40">PDF · {report.size}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs text-mint-300">
                      <Mail className="h-3 w-3" /> Request a copy
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default AchievementsSection

import { ArrowRight, ArrowUpRight, Users } from 'lucide-react'
import { campaigns } from '../../data/campaigns'
import { campaignsIntro } from '../../data/home'
import SmartLink from '../ui/SmartLink'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

const formatMoney = (amount) => `$${amount.toLocaleString('en-US')}`

function CampaignCard({ campaign }) {
  const percent = Math.round((campaign.raised / campaign.goal) * 100)

  return (
    <article className="group flex h-full flex-col rounded-card border border-line bg-white p-3 transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:shadow-lift">
      {/* Title row */}
      <SmartLink
        href={`/campaigns/${campaign.slug}`}
        className="flex items-center justify-between px-1 pt-1 pb-3"
      >
        <h3 className="text-sm font-semibold md:text-base">{campaign.title}</h3>
        <span className="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-45 group-hover:bg-mint-300">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </SmartLink>

      {/* Image — turns from grayscale to colour on hover */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-line">
        <img
          src={campaign.image}
          alt={campaign.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover grayscale transition-all duration-700 ease-smooth group-hover:scale-105 group-hover:grayscale-0"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
          {campaign.category}
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
        <p className="text-sm leading-relaxed text-muted">{campaign.summary}</p>

        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between text-xs">
            <span>
              <strong className="text-sm text-ink">{formatMoney(campaign.raised)}</strong>{' '}
              <span className="text-muted">of {formatMoney(campaign.goal)}</span>
            </span>
            <span className="font-semibold text-forest-700">{percent}%</span>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-mint-100"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${campaign.title} funding progress`}
          >
            <div
              className="h-full rounded-full bg-mint-500 transition-[width] duration-1000 ease-smooth"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <Users className="h-3.5 w-3.5" /> {campaign.donors.toLocaleString()} donors
            </span>
            <Button href="#donate" campaign={campaign.slug} size="sm" variant="mint">
              Donate
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

/**
 * "Our Campaigns" preview on the Home page.
 */
function CampaignsSection() {
  return (
    <section aria-labelledby="campaigns-title" className="section-y">
      <div className="container-x">
        <Reveal as="header" className="mx-auto max-w-2xl text-center">
          <h2 id="campaigns-title" className="text-4xl md:text-5xl">
            {campaignsIntro.title}
          </h2>
          <p className="mt-4 text-sm text-muted md:text-base">{campaignsIntro.text}</p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
          {campaigns.map((campaign, index) => (
            <Reveal key={campaign.slug} delay={index * 150}>
              <CampaignCard campaign={campaign} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href={campaignsIntro.cta.href} variant="outline" className="group">
            {campaignsIntro.cta.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CampaignsSection

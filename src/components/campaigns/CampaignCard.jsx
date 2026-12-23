import { ArrowUpRight, Clock, MapPin, Users } from 'lucide-react'
import { daysLeft, formatMoney, fundingPercent } from '../../utils/campaign'
import SmartLink from '../ui/SmartLink'
import Button from '../ui/Button'
import { unsplashSrcSet } from '../../utils/image'

/**
 * Campaign card used on the Home page and the Campaigns page.
 * Hover lifts the card and reveals the photo in colour.
 */
function CampaignCard({ campaign }) {
  const percent = fundingPercent(campaign)
  const remaining = daysLeft(campaign)
  const detailUrl = `/campaigns/${campaign.slug}`

  return (
    <article className="group flex h-full flex-col rounded-card border border-line bg-white p-3 transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:shadow-lift">
      {/* Title row */}
      <SmartLink
        href={detailUrl}
        className="flex items-center justify-between px-1 pt-1 pb-3"
      >
        <h3 className="text-sm font-semibold md:text-base">{campaign.title}</h3>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-45 group-hover:bg-mint-300">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </SmartLink>

      {/* Image */}
      <SmartLink
        href={detailUrl}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-line"
      >
        <img
          src={campaign.image}
          srcSet={unsplashSrcSet(campaign.image)}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover grayscale transition-all duration-700 ease-smooth group-hover:scale-105 group-hover:grayscale-0"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
          {campaign.category}
        </span>
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-forest-900/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          <Clock className="h-3 w-3" /> {remaining} days left
        </span>
      </SmartLink>

      {/* Details */}
      <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
        <p className="inline-flex items-center gap-1 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5" /> {campaign.location}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{campaign.summary}</p>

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
              className="h-full rounded-full bg-mint-500"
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

export default CampaignCard

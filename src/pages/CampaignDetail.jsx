import { useState } from 'react'
import { useParams } from 'react-router'
import { Calendar, Check, CheckCircle2, Clock, Link2, MapPin } from 'lucide-react'
import { campaigns, galleryImage } from '../data/campaigns'
import { daysLeft, formatDate, formatMoney, fundingPercent } from '../utils/campaign'
import useDonate from '../hooks/useDonate'
import PageHeader from '../components/ui/PageHeader'
import CampaignCard from '../components/campaigns/CampaignCard'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import NotFound from './NotFound'
import { unsplashSrcSet } from '../utils/image'
import usePageMeta from '../hooks/usePageMeta'

/* Sticky card with progress, quick amounts and share button */
function DonationCard({ campaign }) {
  const { openDonate } = useDonate()
  const [copied, setCopied] = useState(false)
  const percent = fundingPercent(campaign)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked (e.g. insecure context) — fail silently
    }
  }

  return (
    <div className="rounded-card border border-line bg-white p-6 shadow-soft">
      <p className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight">
          {formatMoney(campaign.raised)}
        </span>
        <span className="text-sm text-muted">raised of {formatMoney(campaign.goal)}</span>
      </p>

      <div
        className="mt-4 h-2.5 overflow-hidden rounded-full bg-mint-100"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Funding progress"
      >
        <div
          className="h-full origin-left animate-[grow_1.4s_var(--ease-smooth)_0.3s_both] rounded-full bg-mint-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
        {[
          { label: 'Funded', value: `${percent}%` },
          { label: 'Donors', value: campaign.donors.toLocaleString() },
          { label: 'Days left', value: daysLeft(campaign) },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col-reverse rounded-xl bg-mint-50 py-3"
          >
            <dt className="text-[11px] text-muted">{item.label}</dt>
            <dd className="text-lg font-semibold">{item.value}</dd>
          </div>
        ))}
      </dl>

      <Button size="lg" className="mt-5 w-full" onClick={() => openDonate(campaign.slug)}>
        Donate to this campaign
      </Button>
      <Button
        variant="outline"
        size="md"
        className="mt-3 w-full"
        onClick={copyLink}
        aria-live="polite"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" /> Link copied
          </>
        ) : (
          <>
            <Link2 className="h-4 w-4" /> Share campaign
          </>
        )}
      </Button>
    </div>
  )
}

/**
 * Detail page for one campaign: /campaigns/:slug
 */
function CampaignDetail() {
  const { slug } = useParams()
  const campaign = campaigns.find((c) => c.slug === slug)

  usePageMeta({
    title: campaign?.title ?? 'Page not found',
    description: campaign?.summary,
  })

  if (!campaign) return <NotFound />

  // Suggest other campaigns, same category first
  const related = campaigns
    .filter((c) => c.slug !== campaign.slug)
    .sort(
      (a, b) => (b.category === campaign.category) - (a.category === campaign.category),
    )
    .slice(0, 3)

  return (
    <>
      <PageHeader
        title={campaign.title}
        crumb={campaign.title}
        parent={{ label: 'Campaigns', href: '/campaigns' }}
      />

      <div className="container-x">
        {/* Cover image */}
        <Reveal variant="scale" className="relative overflow-hidden rounded-card">
          <img
            src={campaign.image}
            srcSet={unsplashSrcSet(campaign.image)}
            sizes="(min-width: 1280px) 1200px, 100vw"
            alt={campaign.imageAlt}
            fetchPriority="high"
            className="aspect-[16/9] w-full object-cover grayscale md:aspect-[21/9]"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-black/60 to-transparent p-4 md:p-6">
            {[
              { icon: null, text: campaign.category },
              { icon: MapPin, text: campaign.location },
              { icon: Clock, text: `${daysLeft(campaign)} days left` },
            ].map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-medium backdrop-blur"
              >
                {Icon && <Icon className="h-3.5 w-3.5" />} {text}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="container-x grid gap-10 py-12 md:py-16 lg:grid-cols-12">
        {/* Main content */}
        <div className="space-y-12 lg:col-span-8">
          <Reveal as="section" aria-labelledby="about-campaign">
            <h2 id="about-campaign" className="text-2xl md:text-3xl">
              About this campaign
            </h2>
            <div className="mt-4 space-y-4 leading-relaxed text-ink/75">
              {campaign.story.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" aria-labelledby="impact-list">
            <h2 id="impact-list" className="text-2xl md:text-3xl">
              What your donation does
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {campaign.impact.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-2xl bg-mint-100 p-4 text-sm transition-colors duration-300 hover:bg-mint-200"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-mint-500" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" aria-labelledby="budget">
            <h2 id="budget" className="text-2xl md:text-3xl">
              How the funds are used
            </h2>
            {/* Stacked bar */}
            <div className="mt-5 flex h-4 overflow-hidden rounded-full">
              {campaign.budget.map((item, index) => (
                <span
                  key={item.label}
                  className={
                    ['bg-forest-900', 'bg-forest-700', 'bg-mint-400', 'bg-mint-200'][
                      index % 4
                    ]
                  }
                  style={{ width: `${item.percent}%` }}
                  title={`${item.label}: ${item.percent}%`}
                />
              ))}
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {campaign.budget.map((item, index) => (
                <li key={item.label} className="flex items-center gap-2 text-sm">
                  <span
                    className={`h-3 w-3 rounded-full ${
                      ['bg-forest-900', 'bg-forest-700', 'bg-mint-400', 'bg-mint-200'][
                        index % 4
                      ]
                    }`}
                  />
                  <span className="flex-1 text-ink/75">{item.label}</span>
                  <span className="font-semibold">{item.percent}%</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" aria-labelledby="updates">
            <h2 id="updates" className="text-2xl md:text-3xl">
              Latest updates
            </h2>
            <ol className="mt-5 space-y-6 border-l border-line pl-6">
              {campaign.updates.map((update) => (
                <li key={update.date} className="relative">
                  <span className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full bg-mint-500 ring-4 ring-mint-100" />
                  <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                    <Calendar className="h-3.5 w-3.5" /> {formatDate(update.date)}
                  </p>
                  <h3 className="mt-1 text-base">{update.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{update.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal as="section" aria-labelledby="gallery">
            <h2 id="gallery" className="text-2xl md:text-3xl">
              From the field
            </h2>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {campaign.gallery.map((id, index) => (
                <div key={id} className="group aspect-square overflow-hidden rounded-2xl">
                  <img
                    src={galleryImage(id)}
                    alt={`${campaign.title}, photo ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale transition-all duration-700 ease-smooth group-hover:scale-110 group-hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-28">
            <DonationCard campaign={campaign} />
            <p className="flex items-center gap-2 px-2 text-xs text-muted">
              <Calendar className="h-4 w-4" /> Started on {formatDate(campaign.startedOn)}{' '}
              · ends on {formatDate(campaign.endsOn)}
            </p>
          </div>
        </aside>
      </div>

      {/* Related campaigns */}
      <section aria-labelledby="related" className="bg-mint-100 py-16 md:py-20">
        <div className="container-x">
          <Reveal as="h2" id="related" className="text-2xl md:text-4xl">
            You may also like
          </Reveal>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * 120}>
                <CampaignCard campaign={item} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default CampaignDetail

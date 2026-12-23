import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Heart, Search, SearchX, X } from 'lucide-react'
import { campaigns, categories } from '../data/campaigns'
import { daysLeft, formatMoney, fundingPercent } from '../utils/campaign'
import PageHeader from '../components/ui/PageHeader'
import CampaignCard from '../components/campaigns/CampaignCard'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import usePageMeta from '../hooks/usePageMeta'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'funded', label: 'Most funded' },
  { value: 'ending', label: 'Ending soon' },
  { value: 'newest', label: 'Newest' },
]

const sorters = {
  featured: () => 0,
  funded: (a, b) => fundingPercent(b) - fundingPercent(a),
  ending: (a, b) => daysLeft(a) - daysLeft(b),
  newest: (a, b) => new Date(b.startedOn) - new Date(a.startedOn),
}

// Totals across all campaigns for the summary strip
const totals = {
  raised: campaigns.reduce((sum, c) => sum + c.raised, 0),
  donors: campaigns.reduce((sum, c) => sum + c.donors, 0),
}

/**
 * Campaigns page — filter by category, search and sort.
 * Filters live in the URL (?category=education&q=water&sort=funded)
 * so links from the menu open the right view and can be shared.
 */
function Campaigns() {
  usePageMeta({
    title: 'Our Campaigns',
    description:
      'Browse United campaigns in education, healthcare, community and emergency relief, and support the cause that matters to you.',
  })

  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'all'
  // Search text is kept in local state so typing is instant; the URL is
  // updated alongside it so the view can still be shared or bookmarked.
  const [query, setQuery] = useState(() => params.get('q') ?? '')
  const sort = params.get('sort') ?? 'featured'

  // Update one URL parameter, removing it when it is the default value.
  // The updater form always starts from the latest params, so quick
  // consecutive changes (fast typing, click then type) don't overwrite each other.
  const setParam = (key, value, defaultValue) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (!value || value === defaultValue) next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  }

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase()
    return campaigns
      .filter((c) => category === 'all' || c.category.toLowerCase() === category)
      .filter(
        (c) =>
          !text ||
          [c.title, c.summary, c.location, c.category].some((field) =>
            field.toLowerCase().includes(text),
          ),
      )
      .sort(sorters[sort] ?? sorters.featured)
  }, [category, query, sort])

  const countFor = (name) =>
    name === 'all'
      ? campaigns.length
      : campaigns.filter((c) => c.category.toLowerCase() === name).length

  const filterTabs = ['all', ...categories.map((c) => c.toLowerCase())]

  return (
    <>
      <PageHeader title="Our Campaigns" crumb="Campaigns" />

      {/* Summary strip */}
      <section className="container-x">
        <Reveal className="grid grid-cols-3 divide-x divide-forest-900/10 rounded-card bg-mint-100 py-5 text-center md:py-7">
          {[
            { value: campaigns.length, label: 'Active campaigns' },
            { value: formatMoney(totals.raised), label: 'Raised so far' },
            { value: totals.donors.toLocaleString(), label: 'Generous donors' },
          ].map((item) => (
            <div key={item.label} className="px-2">
              <p className="text-xl font-semibold tracking-tight md:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-[11px] text-forest-900/70 md:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      <section
        aria-label="Campaign list"
        className="container-x pt-10 pb-16 md:pt-12 md:pb-24"
      >
        {/* Toolbar: category tabs, search and sort */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter by category"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {filterTabs.map((name) => {
              const active = category === name
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setParam('category', name, 'all')}
                  aria-pressed={active}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium capitalize transition-all duration-300 ${
                    active
                      ? 'border-forest-900 bg-forest-900 text-white'
                      : 'border-line bg-white hover:border-forest-700'
                  }`}
                >
                  {name}
                  <span
                    className={`rounded-full px-1.5 text-[11px] ${
                      active
                        ? 'bg-mint-300 text-forest-900'
                        : 'bg-mint-100 text-forest-700'
                    }`}
                  >
                    {countFor(name)}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex gap-2">
            <label className="relative flex-1 lg:w-64 lg:flex-none">
              <span className="sr-only">Search campaigns</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setParam('q', e.target.value, '')
                }}
                placeholder="Search by name or place"
                className="w-full rounded-full border border-line bg-white py-2.5 pr-4 pl-10 text-sm transition-colors focus:border-forest-700 focus:ring-2 focus:ring-mint-300/50 focus:outline-none"
              />
            </label>
            <label>
              <span className="sr-only">Sort campaigns</span>
              <select
                value={sort}
                onChange={(e) => setParam('sort', e.target.value, 'featured')}
                className="h-full rounded-full border border-line bg-white px-4 text-sm focus:border-forest-700 focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted" aria-live="polite">
          Showing <strong className="text-ink">{visible.length}</strong> of{' '}
          {campaigns.length} campaigns
        </p>

        {/* Results */}
        {visible.length > 0 ? (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((campaign, index) => (
              // key includes the filters so cards re-animate when results change
              <Reveal
                as="li"
                key={`${campaign.slug}-${category}-${sort}`}
                delay={(index % 3) * 100}
              >
                <CampaignCard campaign={campaign} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-card border border-dashed border-line px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-muted" />
            <h2 className="mt-4 text-xl">No campaigns found</h2>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Try a different keyword or category to find a cause you care about.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-6"
              onClick={() => {
                setQuery('')
                setParams({}, { replace: true, preventScrollReset: true })
              }}
            >
              <X className="h-4 w-4" /> Clear filters
            </Button>
          </div>
        )}

        {/* General fund banner */}
        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-card bg-forest-900 p-7 text-white md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="text-2xl text-white md:text-3xl">
              Can’t decide where to give?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-white/60 md:text-base">
              Donate to our General Fund and we will direct your gift to the campaign that
              needs it most right now.
            </p>
          </div>
          <Button href="#donate" variant="mint" size="lg" className="shrink-0">
            <Heart className="h-4 w-4" /> Give to General Fund
          </Button>
        </Reveal>
      </section>
    </>
  )
}

export default Campaigns

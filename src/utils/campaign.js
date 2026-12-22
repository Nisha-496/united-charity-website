/**
 * Small helpers used wherever campaigns are shown.
 */

// Captured once so values stay stable between renders
const TODAY = new Date()
const DAY_MS = 24 * 60 * 60 * 1000

export const formatMoney = (amount) => `$${amount.toLocaleString('en-US')}`

export const fundingPercent = (campaign) =>
  Math.min(100, Math.round((campaign.raised / campaign.goal) * 100))

export const daysLeft = (campaign) =>
  Math.max(0, Math.ceil((new Date(campaign.endsOn) - TODAY) / DAY_MS))

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

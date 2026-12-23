import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Heart, Loader2, Lock, X } from 'lucide-react'
import useDonate from '../../hooks/useDonate'
import { campaigns } from '../../data/campaigns'
import { validateDonation } from './validateDonation'
import Button from '../ui/Button'
import { setScrollLocked } from '../../utils/smoothScroll'

const PRESET_AMOUNTS = [25, 50, 100, 250]

const EMPTY_FORM = {
  frequency: 'once',
  amount: '50',
  campaign: 'general',
  name: '',
  email: '',
  phone: '',
  message: '',
}

// What each amount can do — shown under the amount picker
const impactHint = (amount) => {
  const value = Number(amount)
  if (!value) return 'Every contribution, big or small, makes a difference.'
  if (value < 50)
    return `Provides a full set of school books for ${Math.max(1, Math.floor(value / 10))} child(ren).`
  if (value < 100)
    return `Covers one month of mid-day meals for ${Math.floor(value / 5)} children.`
  if (value < 250) return 'Funds a full health check-up camp for one family of five.'
  return `Sponsors ${Math.floor(value / 250)} child’s school fees for an entire year.`
}

/* Small helper for labelled inputs with an error message */
function Field({ id, label, error, optional, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex justify-between text-xs font-medium text-ink"
      >
        {label}
        {optional && <span className="font-normal text-muted">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClasses = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-2.5 text-sm transition-colors placeholder:text-muted/70 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-mint-300/50 ${
    hasError ? 'border-red-400' : 'border-line'
  }`

function DonateModal() {
  const { isOpen, campaign, closeDonate } = useDonate()
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success
  const dialogRef = useRef(null)
  const firstFieldRef = useRef(null)

  // Reset the form each time the modal opens (pre-selecting the campaign)
  const [lastOpen, setLastOpen] = useState(false)
  if (isOpen !== lastOpen) {
    setLastOpen(isOpen)
    if (isOpen) {
      setValues({ ...EMPTY_FORM, campaign })
      setErrors({})
      setStatus('idle')
    }
  }

  // Scroll lock, Escape to close, focus trap
  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement
    setScrollLocked(true)
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 50)

    const handleKey = (e) => {
      if (e.key === 'Escape') closeDonate()

      // Keep keyboard focus inside the dialog
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])',
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      clearTimeout(focusTimer)
      setScrollLocked(false)
      window.removeEventListener('keydown', handleKey)
      previousFocus?.focus?.()
    }
  }, [isOpen, closeDonate])

  const update = (field) => (e) => {
    const value = e.target.value
    setValues((prev) => ({ ...prev, [field]: value }))
    // Clear a field's error as soon as the user edits it
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateDonation(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      // Move focus to the first invalid field
      const firstInvalid = Object.keys(nextErrors)[0]
      dialogRef.current?.querySelector(`#donate-${firstInvalid}`)?.focus()
      return
    }

    // No real payment gateway yet — simulate processing
    setStatus('submitting')
    setTimeout(() => setStatus('success'), 1200)
  }

  const selectedCampaign =
    campaigns.find((c) => c.slug === values.campaign)?.title ?? 'General Fund'

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4 ${
        isOpen ? 'visible' : 'invisible'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={closeDonate}
        className={`absolute inset-0 bg-forest-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="donate-title"
        className={`relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white shadow-lift transition-all duration-500 ease-smooth sm:rounded-3xl ${
          isOpen
            ? 'translate-y-0 opacity-100 sm:scale-100'
            : 'translate-y-8 opacity-0 sm:scale-95'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white/95 px-6 py-5 backdrop-blur">
          <div>
            <h2 id="donate-title" className="flex items-center gap-2 text-xl">
              <Heart className="h-5 w-5 fill-mint-400 text-mint-500" /> Make a Donation
            </h2>
            <p className="mt-1 text-xs text-muted">
              92% of every donation goes directly to our programs.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDonate}
            aria-label="Close donation form"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-colors hover:bg-mint-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {status === 'success' ? (
          /* ---------- Success state ---------- */
          <div className="flex flex-col items-center px-6 py-12 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-100">
              <CheckCircle2 className="h-8 w-8 text-mint-500" />
            </span>
            <h3 className="mt-5 text-2xl">Thank you, {values.name.split(' ')[0]}!</h3>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Your {values.frequency === 'monthly' ? 'monthly' : 'one-time'} gift of{' '}
              <strong className="text-ink">
                ${Number(values.amount).toLocaleString()}
              </strong>{' '}
              to <strong className="text-ink">{selectedCampaign}</strong> has been
              recorded. A confirmation will be sent to {values.email}.
            </p>
            <p className="mt-4 rounded-full bg-mint-100 px-4 py-2 text-xs text-forest-900">
              {impactHint(values.amount)}
            </p>
            <Button onClick={closeDonate} className="mt-8">
              Done
            </Button>
          </div>
        ) : (
          /* ---------- Form ---------- */
          <form onSubmit={handleSubmit} noValidate className="space-y-5 px-6 py-6">
            {/* Frequency */}
            <fieldset>
              <legend className="sr-only">Donation frequency</legend>
              <div className="grid grid-cols-2 gap-1 rounded-full bg-mint-100 p-1">
                {[
                  { value: 'once', label: 'One-time' },
                  { value: 'monthly', label: 'Monthly' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-full py-2 text-center text-sm font-medium transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-forest-700 ${
                      values.frequency === option.value
                        ? 'bg-white text-ink shadow-soft'
                        : 'text-forest-900/70 hover:text-ink'
                    }`}
                  >
                    <input
                      type="radio"
                      name="frequency"
                      value={option.value}
                      checked={values.frequency === option.value}
                      onChange={update('frequency')}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Amount */}
            <fieldset>
              <legend className="mb-2 text-xs font-medium text-ink">
                Choose an amount (USD)
              </legend>
              <div className="grid grid-cols-4 gap-2">
                {PRESET_AMOUNTS.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() =>
                      update('amount')({ target: { value: String(amount) } })
                    }
                    aria-pressed={values.amount === String(amount)}
                    className={`rounded-xl border py-2.5 text-sm font-semibold transition-all duration-200 ${
                      values.amount === String(amount)
                        ? 'border-forest-900 bg-forest-900 text-white'
                        : 'border-line hover:border-forest-700'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm text-muted">
                  $
                </span>
                <input
                  id="donate-amount"
                  type="number"
                  inputMode="decimal"
                  min="1"
                  placeholder="Other amount"
                  value={values.amount}
                  onChange={update('amount')}
                  aria-invalid={!!errors.amount}
                  aria-describedby={
                    errors.amount ? 'donate-amount-error' : 'donate-amount-hint'
                  }
                  className={`${inputClasses(errors.amount)} [appearance:textfield] pl-8 [&::-webkit-inner-spin-button]:appearance-none`}
                />
              </div>
              {errors.amount ? (
                <p id="donate-amount-error" className="mt-1 text-xs text-red-600">
                  {errors.amount}
                </p>
              ) : (
                <p id="donate-amount-hint" className="mt-1.5 text-xs text-forest-700">
                  {impactHint(values.amount)}
                </p>
              )}
            </fieldset>

            {/* Campaign */}
            <Field id="donate-campaign" label="Support a campaign">
              <select
                id="donate-campaign"
                value={values.campaign}
                onChange={update('campaign')}
                className={inputClasses(false)}
              >
                <option value="general">General Fund — where it’s needed most</option>
                {campaigns.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>
            </Field>

            {/* Donor details */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field id="donate-name" label="Full name" error={errors.name}>
                  <input
                    ref={firstFieldRef}
                    id="donate-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Aarav Mehta"
                    value={values.name}
                    onChange={update('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'donate-name-error' : undefined}
                    className={inputClasses(errors.name)}
                  />
                </Field>
              </div>
              <Field id="donate-email" label="Email address" error={errors.email}>
                <input
                  id="donate-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={update('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'donate-email-error' : undefined}
                  className={inputClasses(errors.email)}
                />
              </Field>
              <Field id="donate-phone" label="Phone number" error={errors.phone}>
                <input
                  id="donate-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={values.phone}
                  onChange={update('phone')}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? 'donate-phone-error' : undefined}
                  className={inputClasses(errors.phone)}
                />
              </Field>
            </div>

            <Field id="donate-message" label="Message" optional error={errors.message}>
              <textarea
                id="donate-message"
                rows={3}
                maxLength={300}
                placeholder="Dedicate your gift or leave a note for our team"
                value={values.message}
                onChange={update('message')}
                className={`${inputClasses(errors.message)} resize-none`}
              />
              <p className="mt-1 text-right text-[11px] text-muted">
                {values.message.length}/300
              </p>
            </Field>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Processing…
                </>
              ) : (
                <>
                  <Heart className="h-4 w-4" /> Donate $
                  {Number(values.amount || 0).toLocaleString()}
                  {values.frequency === 'monthly' ? ' / month' : ''}
                </>
              )}
            </Button>

            <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
              <Lock className="h-3 w-3" /> Demo form — no real payment is processed.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

export default DonateModal

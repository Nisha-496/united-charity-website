import { useState } from 'react'
import { Check, CheckCircle2, HandHeart } from 'lucide-react'
import { volunteer } from '../../data/contact'
import { isValidEmail } from '../../utils/validation'
import { inputClasses } from '../../utils/formStyles'
import FormField from '../ui/FormField'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

const EMPTY = { name: '', email: '', city: '', interests: [], availability: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.'
  if (values.city.trim().length < 2) errors.city = 'Please enter your city.'
  if (!values.interests.length) errors.interests = 'Please choose at least one area.'
  if (!values.availability) errors.availability = 'Please choose when you are available.'
  return errors
}

/* Pill-style checkbox / radio used for interests and availability */
function ChoicePill({ type, name, value, checked, onChange }) {
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition-all duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-mint-300 ${
        checked
          ? 'border-mint-300 bg-mint-300 text-forest-900'
          : 'border-white/20 text-white/80 hover:border-white/50'
      }`}
    >
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      {checked && <Check className="h-3.5 w-3.5" />}
      {value}
    </label>
  )
}

/**
 * Volunteer sign-up: benefits on the left, a short form on the right.
 */
function VolunteerSection() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const setField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const toggleInterest = (interest) =>
    setField(
      'interests',
      values.interests.includes(interest)
        ? values.interests.filter((item) => item !== interest)
        : [...values.interests, interest],
    )

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  const darkInput = (hasError) => inputClasses(hasError, { dark: true })

  return (
    <section
      id="volunteer"
      aria-labelledby="volunteer-title"
      className="scroll-mt-20 bg-forest-900 py-16 text-white md:py-24"
    >
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Benefits */}
        <Reveal>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint-300 text-forest-900">
            <HandHeart className="h-6 w-6" />
          </span>
          <h2 id="volunteer-title" className="mt-5 text-3xl text-white md:text-5xl">
            {volunteer.title}
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-white/70">{volunteer.text}</p>
          <ul className="mt-8 space-y-3">
            {volunteer.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-sm text-white/85">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint-300/15 text-mint-300">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Form */}
        <Reveal delay={150}>
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center rounded-card bg-white/5 p-10 text-center ring-1 ring-white/10">
              <CheckCircle2 className="h-12 w-12 text-mint-300" />
              <h3 className="mt-4 text-2xl text-white">
                Welcome aboard, {values.name.split(' ')[0]}!
              </h3>
              <p className="mt-2 max-w-sm text-sm text-white/60">
                Our volunteer team will call you within 3 days to plan your orientation in{' '}
                {values.city}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Volunteer sign-up form"
              className="rounded-card bg-white/5 p-6 ring-1 ring-white/10 md:p-8 [&_label]:text-white"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="vol-name" label="Full name" error={errors.name}>
                  <input
                    id="vol-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    aria-invalid={!!errors.name}
                    className={darkInput(errors.name)}
                  />
                </FormField>
                <FormField id="vol-email" label="Email address" error={errors.email}>
                  <input
                    id="vol-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-invalid={!!errors.email}
                    className={darkInput(errors.email)}
                  />
                </FormField>
                <FormField
                  id="vol-city"
                  label="City"
                  error={errors.city}
                  className="sm:col-span-2"
                >
                  <input
                    id="vol-city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="e.g. New Delhi"
                    value={values.city}
                    onChange={(e) => setField('city', e.target.value)}
                    aria-invalid={!!errors.city}
                    className={darkInput(errors.city)}
                  />
                </FormField>
              </div>

              <fieldset className="mt-5">
                <legend className="mb-2 text-xs font-medium">
                  I would like to help with
                </legend>
                <div className="flex flex-wrap gap-2">
                  {volunteer.interests.map((interest) => (
                    <ChoicePill
                      key={interest}
                      type="checkbox"
                      name="interests"
                      value={interest}
                      checked={values.interests.includes(interest)}
                      onChange={() => toggleInterest(interest)}
                    />
                  ))}
                </div>
                {errors.interests && (
                  <p className="mt-1.5 text-xs text-red-300">{errors.interests}</p>
                )}
              </fieldset>

              <fieldset className="mt-5">
                <legend className="mb-2 text-xs font-medium">Availability</legend>
                <div className="flex flex-wrap gap-2">
                  {volunteer.availability.map((option) => (
                    <ChoicePill
                      key={option}
                      type="radio"
                      name="availability"
                      value={option}
                      checked={values.availability === option}
                      onChange={() => setField('availability', option)}
                    />
                  ))}
                </div>
                {errors.availability && (
                  <p className="mt-1.5 text-xs text-red-300">{errors.availability}</p>
                )}
              </fieldset>

              <Button type="submit" variant="mint" size="lg" className="mt-7 w-full">
                Sign Up as Volunteer
              </Button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

export default VolunteerSection

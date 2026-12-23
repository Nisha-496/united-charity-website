import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { subjects } from '../../data/contact'
import { isValidEmail, isValidPhone } from '../../utils/validation'
import { inputClasses } from '../../utils/formStyles'
import FormField from '../ui/FormField'
import Button from '../ui/Button'

const EMPTY = { name: '', email: '', phone: '', subject: subjects[0], message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.'
  // Phone is optional, but must be valid if filled in
  if (values.phone && !isValidPhone(values.phone)) {
    errors.phone = 'Please enter a valid phone number.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.'
  }
  return errors
}

/**
 * Contact form with client-side validation and a success message.
 * There is no backend yet, so sending is simulated.
 */
function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const update = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1000)
  }

  if (status === 'sent') {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-card border border-line p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-100">
          <CheckCircle2 className="h-8 w-8 text-mint-500" />
        </span>
        <h3 className="mt-5 text-2xl">Message sent!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Thank you, {values.name.split(' ')[0]}. We have received your message about “
          {values.subject}” and will reply to {values.email} within one working day.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setValues(EMPTY)
            setStatus('idle')
          }}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-title"
      className="rounded-card border border-line p-6 md:p-8"
    >
      <h2 id="contact-form-title" className="text-2xl md:text-3xl">
        Send us a message
      </h2>
      <p className="mt-2 text-sm text-muted">
        Fill in the form and the right person from our team will get back to you.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <FormField id="contact-name" label="Full name" error={errors.name}>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Aarav Mehta"
            value={values.name}
            onChange={update('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputClasses(errors.name)}
          />
        </FormField>
        <FormField id="contact-email" label="Email address" error={errors.email}>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={update('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputClasses(errors.email)}
          />
        </FormField>
        <FormField id="contact-phone" label="Phone number" optional error={errors.phone}>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className={inputClasses(errors.phone)}
          />
        </FormField>
        <FormField id="contact-subject" label="Subject">
          <select
            id="contact-subject"
            value={values.subject}
            onChange={update('subject')}
            className={inputClasses(false)}
          >
            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
        </FormField>
        <FormField
          id="contact-message"
          label="Message"
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id="contact-message"
            rows={5}
            maxLength={1000}
            placeholder="How can we help you?"
            value={values.message}
            onChange={update('message')}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${inputClasses(errors.message)} resize-none`}
          />
        </FormField>
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-6 w-full sm:w-auto"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send Message
          </>
        )}
      </Button>
    </form>
  )
}

export default ContactForm

import { useState } from 'react'
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { contactInfo, footerColumns, socialLinks } from '../../data/footer'
import SocialIcon from '../ui/SocialIcons'
import Logo from '../ui/Logo'
import SmartLink from '../ui/SmartLink'
import Button from '../ui/Button'

const CURRENT_YEAR = new Date().getFullYear()

/* Simple email check — good enough for a newsletter field */
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | success

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
  }

  if (status === 'success') {
    return (
      <p className="flex items-center gap-2 rounded-full bg-mint-300/15 px-5 py-3 text-sm text-mint-300">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        Thank you! You&apos;re now subscribed to our monthly impact letter.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div
        className={`flex items-center gap-2 rounded-full border bg-white/5 p-1.5 pl-5 transition-colors focus-within:border-mint-300 ${
          status === 'error' ? 'border-red-400' : 'border-white/15'
        }`}
      >
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === 'error') setStatus('idle')
          }}
          placeholder="Enter your email"
          className="w-full min-w-0 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <Button type="submit" variant="mint" size="sm" className="shrink-0">
          Subscribe <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
      {status === 'error' && (
        <p className="mt-2 pl-5 text-xs text-red-300">
          Please enter a valid email address.
        </p>
      )}
    </form>
  )
}

function Footer() {
  return (
    <footer className="bg-forest-950 text-white">
      {/* Newsletter / CTA band */}
      <div className="border-b border-white/10">
        <div className="container-x grid items-center gap-8 py-12 md:py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl md:text-4xl">
              Together, we can change a child&apos;s{' '}
              <span className="text-mint-300">tomorrow.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-white/60">
              Get one email a month with field stories, campaign updates and exactly where
              your donations went. No spam, ever.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Main footer links */}
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-12">
        {/* Brand + about */}
        <div className="col-span-2 lg:col-span-4">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            United is a registered non-profit working since 1997 to give children and
            families access to education, healthcare and safe communities across 14
            countries.
          </p>
          <ul className="mt-6 flex gap-2">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint-300 hover:bg-mint-300 hover:text-forest-900"
                >
                  <SocialIcon name={social.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Link columns */}
        {footerColumns.map((col) => (
          <div key={col.title} className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{col.title}</h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <SmartLink
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-mint-300"
                  >
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact details */}
        <div className="col-span-2 lg:col-span-4">
          <h3 className="text-sm font-semibold text-white">Get in Touch</h3>
          <ul className="mt-4 space-y-4 text-sm text-white/60">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mint-300" />
              {contactInfo.address}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-mint-300" />
              <a
                href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                className="hover:text-white"
              >
                {contactInfo.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-mint-300" />
              <a href={`mailto:${contactInfo.email}`} className="hover:text-white">
                {contactInfo.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-mint-300" />
              {contactInfo.hours}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 pt-6 pb-20 text-center text-xs text-white/50 md:flex-row md:pb-6">
          <p>© {CURRENT_YEAR} United Charity Foundation. All rights reserved.</p>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <li>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Terms of Use
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                80G Tax Receipts
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer

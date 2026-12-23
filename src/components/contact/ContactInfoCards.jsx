import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { contactInfo } from '../../data/footer'
import Reveal from '../ui/Reveal'

const cards = [
  {
    icon: MapPin,
    title: 'Visit us',
    value: contactInfo.address,
    href: 'https://www.openstreetmap.org/?mlat=28.6315&mlon=77.2167#map=16/28.6315/77.2167',
    external: true,
  },
  {
    icon: Phone,
    title: 'Call us',
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\s/g, '')}`,
  },
  {
    icon: Mail,
    title: 'Email us',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  { icon: Clock, title: 'Office hours', value: contactInfo.hours },
]

/**
 * Four quick-contact cards at the top of the Contact page.
 */
function ContactInfoCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ icon: Icon, title, value, href, external }, index) => {
        const content = (
          <>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-300 text-forest-900 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
              <Icon className="h-5 w-5" />
            </span>
            <span className="mt-4 block text-sm font-semibold">{title}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted group-hover:text-ink/80">
              {value}
            </span>
          </>
        )
        const classes =
          'group block h-full rounded-card bg-mint-100 p-6 transition-all duration-500 ease-smooth hover:-translate-y-1 hover:bg-mint-200'

        return (
          <Reveal as="li" key={title} delay={index * 100}>
            {href ? (
              <a
                href={href}
                className={classes}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {content}
              </a>
            ) : (
              <div className={classes}>{content}</div>
            )}
          </Reveal>
        )
      })}
    </ul>
  )
}

export default ContactInfoCards

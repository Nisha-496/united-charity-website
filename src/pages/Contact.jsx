import { contactIntro } from '../data/contact'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'
import ContactInfoCards from '../components/contact/ContactInfoCards'
import ContactForm from '../components/contact/ContactForm'
import OfficesMap from '../components/contact/OfficesMap'
import VolunteerSection from '../components/contact/VolunteerSection'
import FaqSection from '../components/contact/FaqSection'
import usePageMeta from '../hooks/usePageMeta'

/**
 * Contact page — ways to reach us, contact form, offices,
 * volunteer sign-up and FAQ.
 */
function Contact() {
  usePageMeta({
    title: 'Contact Us',
    description:
      'Get in touch with United, find our offices, sign up as a volunteer or read answers to common questions.',
  })

  return (
    <>
      <PageHeader title="Contact Us" crumb="Contact" />

      <section className="container-x pb-16 md:pb-24">
        <Reveal as="p" className="mx-auto -mt-2 mb-10 max-w-xl text-center text-muted">
          {contactIntro}
        </Reveal>

        <ContactInfoCards />

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5">
            <OfficesMap />
          </Reveal>
        </div>
      </section>

      <VolunteerSection />
      <FaqSection />
    </>
  )
}

export default Contact

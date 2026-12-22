import { ArrowRight, Heart } from 'lucide-react'
import { aboutCta } from '../../data/about'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

/**
 * Closing call-to-action band on the About page.
 */
function AboutCta() {
  return (
    <section className="container-x section-y">
      <Reveal
        variant="scale"
        className="relative overflow-hidden rounded-card bg-mint-300 px-6 py-12 text-center md:px-12 md:py-16"
      >
        {/* Decorative circles */}
        <span
          aria-hidden="true"
          className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-mint-200"
        />
        <span
          aria-hidden="true"
          className="absolute -right-10 -bottom-20 h-56 w-56 rounded-full bg-mint-400/40"
        />

        <div className="relative">
          <h2 className="text-3xl md:text-5xl">{aboutCta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-forest-900/80">{aboutCta.text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#donate" size="lg">
              <Heart className="h-4 w-4" /> Donate Now
            </Button>
            <Button href="/contact#volunteer" variant="light" size="lg" className="group">
              Become a Volunteer
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default AboutCta

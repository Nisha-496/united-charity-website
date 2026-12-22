import { ArrowRight } from 'lucide-react'
import { campaigns } from '../../data/campaigns'
import { campaignsIntro } from '../../data/home'
import CampaignCard from '../campaigns/CampaignCard'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

/**
 * "Our Campaigns" preview on the Home page.
 */
function CampaignsSection() {
  return (
    <section aria-labelledby="campaigns-title" className="section-y">
      <div className="container-x">
        <Reveal as="header" className="mx-auto max-w-2xl text-center">
          <h2 id="campaigns-title" className="text-4xl md:text-5xl">
            {campaignsIntro.title}
          </h2>
          <p className="mt-4 text-sm text-muted md:text-base">{campaignsIntro.text}</p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
          {campaigns.slice(0, 3).map((campaign, index) => (
            <Reveal key={campaign.slug} delay={index * 150}>
              <CampaignCard campaign={campaign} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href={campaignsIntro.cta.href} variant="outline" className="group">
            {campaignsIntro.cta.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CampaignsSection

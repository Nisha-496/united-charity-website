import PageHeader from '../components/ui/PageHeader'
import StorySection from '../components/about/StorySection'
import PurposeSection from '../components/about/PurposeSection'
import TeamSection from '../components/about/TeamSection'
import AchievementsSection from '../components/about/AchievementsSection'
import AboutCta from '../components/about/AboutCta'

/**
 * About Us page — our story, what we believe, the people behind
 * United and how we stay accountable.
 */
function About() {
  return (
    <>
      <PageHeader title="About Us" crumb="About" />
      <StorySection />
      <PurposeSection />
      <TeamSection />
      <AchievementsSection />
      <AboutCta />
    </>
  )
}

export default About

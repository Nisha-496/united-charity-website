import PageHeader from '../components/ui/PageHeader'
import StorySection from '../components/about/StorySection'
import PurposeSection from '../components/about/PurposeSection'
import TeamSection from '../components/about/TeamSection'
import AchievementsSection from '../components/about/AchievementsSection'
import AboutCta from '../components/about/AboutCta'
import usePageMeta from '../hooks/usePageMeta'

/**
 * About Us page — our story, what we believe, the people behind
 * United and how we stay accountable.
 */
function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'Learn how United grew from one evening classroom to programmes in 14 countries, and meet the people behind our work.',
  })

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

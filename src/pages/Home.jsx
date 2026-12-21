import HeroSection from '../components/home/HeroSection'
import MissionStrip from '../components/home/MissionStrip'
import TimelineSection from '../components/home/TimelineSection'
import ImpactSection from '../components/home/ImpactSection'

/**
 * Home page — built from individual section components.
 */
function Home() {
  return (
    <>
      <HeroSection />
      <MissionStrip />
      <TimelineSection />
      <ImpactSection />
    </>
  )
}

export default Home

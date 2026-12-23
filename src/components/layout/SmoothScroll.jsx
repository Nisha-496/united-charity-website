import { useEffect } from 'react'
import 'lenis/dist/lenis.css'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import { startSmoothScroll, stopSmoothScroll } from '../../utils/smoothScroll'

/**
 * Turns on Lenis smooth scrolling for the site.
 * Skipped when the user prefers reduced motion.
 */
function SmoothScroll() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    startSmoothScroll()
    return stopSmoothScroll
  }, [reducedMotion])

  return null
}

export default SmoothScroll

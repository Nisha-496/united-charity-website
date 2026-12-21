import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Handles scroll position on navigation:
 *  - new page  → jump to the top
 *  - "/#id"    → smooth scroll to that section once it has rendered
 * Also blurs the focused menu link so hover/focus dropdowns close.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.activeElement?.blur?.()

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }

    // Wait a frame so the target section exists in the DOM
    const frame = requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

export default ScrollManager

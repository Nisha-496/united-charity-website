import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { scrollToTarget } from '../../utils/smoothScroll'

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
      scrollToTarget(0, { immediate: true })
      return
    }

    let cancelled = false

    // Wait a frame so the target section exists in the DOM, then let the
    // page enter animation finish, otherwise its offset skews the position
    const frame = requestAnimationFrame(async () => {
      const page = document.querySelector('.page-enter')
      const animations = page?.getAnimations?.() ?? []
      await Promise.allSettled(animations.map((a) => a.finished))

      const target = document.querySelector(hash)
      if (target && !cancelled) scrollToTarget(target)
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [pathname, hash])

  return null
}

export default ScrollManager

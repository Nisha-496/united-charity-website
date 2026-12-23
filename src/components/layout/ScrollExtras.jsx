import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollToTarget } from '../../utils/smoothScroll'

/**
 * Thin reading-progress bar at the top of the page and a
 * "back to top" button that appears after scrolling down.
 */
function ScrollExtras() {
  const barRef = useRef(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    let frame = null

    const update = () => {
      frame = null
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      // Updating the style directly avoids re-rendering on every scroll event
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
      setShowTop(window.scrollY > 600)
    }

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[55] h-[3px] w-full origin-left bg-mint-500"
        style={{ transform: 'scaleX(0)' }}
      />

      <button
        type="button"
        onClick={() => scrollToTarget(0)}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`fixed right-4 bottom-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-lift transition-all duration-500 ease-smooth hover:-translate-y-1 hover:bg-forest-800 md:right-6 md:bottom-6 ${
          showTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  )
}

export default ScrollExtras

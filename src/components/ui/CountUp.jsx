import { useEffect, useState } from 'react'
import useInView from '../../hooks/useInView'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

// Ease-out so the numbers slow down near the end
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Animates a number from 0 to `end` the first time it becomes visible.
 */
function CountUp({ end, prefix = '', suffix = '', duration = 1800 }) {
  const [ref, inView] = useInView({ threshold: 0.6 })
  const reducedMotion = usePrefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    // Reduced motion shows the final number straight away (see below)
    if (!inView || reducedMotion) return

    let frame
    let start
    const tick = (time) => {
      start ??= time
      const progress = Math.min((time - start) / duration, 1)
      setValue(Math.round(easeOutCubic(progress) * end))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, end, duration, reducedMotion])

  const displayed = reducedMotion ? end : value

  return (
    <span ref={ref}>
      {/* screen readers get the final number, not every animation step */}
      <span className="sr-only">{`${prefix}${end.toLocaleString('en-IN')}${suffix}`}</span>
      <span aria-hidden="true">
        {prefix}
        {displayed.toLocaleString('en-IN')}
        {suffix}
      </span>
    </span>
  )
}

export default CountUp

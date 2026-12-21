import { useEffect, useId, useRef } from 'react'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

/**
 * A thick mint ribbon drawn along an SVG path with text that
 * scrolls endlessly along the curve.
 *
 * Must be rendered inside an <svg>. `d` is the path definition
 * in the parent SVG's coordinate system.
 */
function CurvedMarquee({
  d,
  text,
  speed = 40,
  reverse = false,
  thickness = 44,
  fontSize = 22,
}) {
  const pathId = useId()
  const textPathRef = useRef(null)
  const measureRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  // Repeat the phrase enough times to always cover the whole ribbon
  const repeated = Array.from({ length: 12 }, () => text).join('\u00A0\u00A0')

  useEffect(() => {
    const textPath = textPathRef.current
    const measure = measureRef.current
    if (!textPath || !measure) return

    // Width of one phrase + spacing = distance after which the loop repeats
    const loopLength = measure.getComputedTextLength()
    if (reducedMotion || !loopLength) {
      textPath.setAttribute('startOffset', String(-loopLength / 2))
      return
    }

    let frame
    let start
    const tick = (time) => {
      start ??= time
      const distance = (((time - start) / 1000) * speed) % loopLength
      const offset = reverse ? -loopLength + distance : -distance
      textPath.setAttribute('startOffset', String(offset))
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [speed, reverse, reducedMotion])

  return (
    <g>
      <path id={pathId} d={d} fill="none" />
      {/* Ribbon */}
      <use href={`#${pathId}`} stroke="#A8E6A1" strokeWidth={thickness} fill="none" />

      {/* Hidden text used only to measure one loop */}
      <text
        ref={measureRef}
        fontSize={fontSize}
        fontWeight="600"
        visibility="hidden"
        aria-hidden="true"
      >
        {`${text}\u00A0\u00A0`}
      </text>

      <text
        fontSize={fontSize}
        fontWeight="600"
        fill="#0F2419"
        dominantBaseline="central"
        aria-hidden="true"
      >
        <textPath ref={textPathRef} href={`#${pathId}`}>
          {repeated}
        </textPath>
      </text>
    </g>
  )
}

export default CurvedMarquee

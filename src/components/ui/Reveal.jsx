import useInView from '../../hooks/useInView'

/**
 * Fades + slides its content in the first time it scrolls into view.
 *
 * Props:
 *  - as      : element/tag to render (default "div")
 *  - delay   : delay in ms, handy for staggering lists
 *  - variant : "up" (default) | "fade" | "scale"
 *
 * Note: put Reveal on a wrapper rather than on an element that already
 * has its own `transition` classes, otherwise the two will clash.
 */
function Reveal({
  as: Tag = 'div',
  delay = 0,
  variant = 'up',
  className = '',
  style,
  children,
  ...props
}) {
  const [ref, inView] = useInView({ threshold: 0.15 })
  const variantClass =
    variant === 'fade' ? 'reveal-fade' : variant === 'scale' ? 'reveal-scale' : ''

  return (
    <Tag
      ref={ref}
      className={`reveal ${variantClass} ${inView ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Reveal

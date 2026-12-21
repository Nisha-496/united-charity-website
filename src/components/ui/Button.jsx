import SmartLink from './SmartLink'

/**
 * Reusable button component.
 * Renders a link when `href` is passed, otherwise a <button>.
 *
 * Variants:
 *  - primary : solid black pill (main CTAs like "Donate Now")
 *  - light   : white pill, used on dark backgrounds
 *  - mint    : brand accent pill
 *  - outline : bordered pill for secondary actions
 */
const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-smooth active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-ink text-white hover:bg-forest-800',
  light: 'bg-white text-ink hover:bg-mint-100',
  mint: 'bg-mint-300 text-forest-900 hover:bg-mint-400',
  outline: 'border border-current bg-transparent hover:bg-ink hover:text-white',
}

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

function Button({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <SmartLink href={href} className={classes} {...props}>
        {children}
      </SmartLink>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button

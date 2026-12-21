import { Link } from 'react-router'
import useDonate from '../../hooks/useDonate'

/**
 * Picks the right element for a link:
 *  - internal routes ("/about", "/#mission") → React Router <Link>
 *  - "#donate"        → opens the donation modal
 *                       (pass `campaign` to pre-select a campaign)
 *  - other hash links and external URLs → regular <a>
 */
function SmartLink({ href = '#', campaign, children, onClick, ...props }) {
  const { openDonate } = useDonate()
  const isInternalRoute = href.startsWith('/') && !href.startsWith('//')

  if (href === '#donate') {
    return (
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault()
          onClick?.(e)
          openDonate(campaign)
        }}
        {...props}
      >
        {children}
      </a>
    )
  }

  if (isInternalRoute) {
    return (
      <Link to={href} onClick={onClick} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} onClick={onClick} {...props}>
      {children}
    </a>
  )
}

export default SmartLink

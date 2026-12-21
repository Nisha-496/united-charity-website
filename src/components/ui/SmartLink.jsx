import { Link } from 'react-router'

/**
 * Picks the right element for a link:
 *  - internal routes ("/about", "/#mission") → React Router <Link>
 *  - hash-only links ("#donate") and external URLs → regular <a>
 */
function SmartLink({ href = '#', children, ...props }) {
  const isInternalRoute = href.startsWith('/') && !href.startsWith('//')

  if (isInternalRoute) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} {...props}>
      {children}
    </a>
  )
}

export default SmartLink

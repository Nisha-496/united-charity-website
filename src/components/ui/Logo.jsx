import { Link } from 'react-router'

/**
 * Brand logo — simple "U" mark followed by the wordmark.
 * `light` switches colours for use on dark backgrounds.
 */
function Logo({ light = false, className = '' }) {
  return (
    <Link
      to="/"
      aria-label="United — home"
      className={`inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight ${
        light ? 'text-white' : 'text-ink'
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill={light ? '#A8E6A1' : '#0B0B0B'} />
        <path
          d="M8 7v6a4 4 0 0 0 8 0V7"
          fill="none"
          stroke={light ? '#0F2419' : '#FFFFFF'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      United
    </Link>
  )
}

export default Logo

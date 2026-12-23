import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { ArrowUpRight, ChevronDown, Heart, Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import SmartLink from '../ui/SmartLink'
import { setScrollLocked } from '../../utils/smoothScroll'

/* ------------------------------------------------------------------
   Desktop: mega menu panel
------------------------------------------------------------------- */
function MegaMenu({ mega }) {
  return (
    <div className="grid grid-cols-4 gap-8 p-8">
      {mega.columns.map((col) => (
        <div key={col.title}>
          <p className="eyebrow mb-4">{col.title}</p>
          <ul className="space-y-4">
            {col.links.map((link) => (
              <li key={link.label}>
                <SmartLink
                  href={link.href}
                  className="group/link block rounded-xl p-2 -m-2 transition-colors hover:bg-mint-50"
                >
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-ink">
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100" />
                  </span>
                  {link.desc && (
                    <span className="mt-0.5 block text-xs text-muted">{link.desc}</span>
                  )}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* Featured campaign card */}
      <SmartLink
        href={mega.featured.href}
        className="group/card relative overflow-hidden rounded-card bg-forest-900 text-white"
      >
        <img
          src={mega.featured.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50 grayscale transition-transform duration-700 ease-smooth group-hover/card:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="relative flex h-full flex-col justify-end p-5">
          <span className="text-[11px] font-medium tracking-wide text-mint-300 uppercase">
            {mega.featured.eyebrow}
          </span>
          <span className="mt-1 font-semibold">{mega.featured.title}</span>
          <span className="mt-1 text-xs text-white/70">{mega.featured.text}</span>
        </div>
      </SmartLink>
    </div>
  )
}

/* ------------------------------------------------------------------
   Desktop: single nav item (plain link, dropdown or mega menu)
------------------------------------------------------------------- */
function DesktopNavItem({ item }) {
  const hasMenu = item.children || item.mega
  const linkClasses =
    'inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-ink/80 transition-colors hover:text-ink'

  if (!hasMenu) {
    return (
      <li>
        <NavLink
          to={item.href}
          end
          className={({ isActive }) =>
            `${linkClasses} ${isActive ? 'bg-mint-100 text-ink!' : ''}`
          }
        >
          {item.label}
        </NavLink>
      </li>
    )
  }

  return (
    // `group` lets the panel open on hover *and* keyboard focus
    <li className={`group ${item.mega ? 'static' : 'relative'}`}>
      <button type="button" className={linkClasses} aria-haspopup="true">
        {item.label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
      </button>

      <div
        className={`invisible absolute top-full z-50 translate-y-2 pt-3 opacity-0 transition-all duration-300 ease-smooth group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
          item.mega ? 'inset-x-0' : 'left-0 w-56'
        }`}
      >
        <div
          className={`overflow-hidden rounded-card border border-line bg-white shadow-lift ${
            item.mega ? '' : 'p-2'
          }`}
        >
          {item.mega ? (
            <MegaMenu mega={item.mega} />
          ) : (
            <ul>
              {item.children.map((child) => (
                <li key={child.label}>
                  <SmartLink
                    href={child.href}
                    className="block rounded-xl px-4 py-2.5 text-sm text-ink/80 transition-colors hover:bg-mint-100 hover:text-ink"
                  >
                    {child.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------
   Mobile: accordion item inside the slide-out drawer
------------------------------------------------------------------- */
function MobileNavItem({ item, onNavigate }) {
  const [open, setOpen] = useState(false)

  // Flatten mega menu columns into a simple list for small screens
  const subLinks = item.children || item.mega?.columns.flatMap((col) => col.links)

  if (!subLinks) {
    return (
      <li>
        <SmartLink
          href={item.href}
          onClick={onNavigate}
          className="block py-4 text-lg font-medium text-ink"
        >
          {item.label}
        </SmartLink>
      </li>
    )
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-lg font-medium text-ink"
      >
        {item.label}
        <ChevronDown
          className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* grid-rows trick animates height from 0 to auto */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-smooth ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <ul className="overflow-hidden">
          {subLinks.map((link) => (
            <li key={link.label}>
              <SmartLink
                href={link.href}
                onClick={onNavigate}
                className="block py-2 pl-4 text-sm text-muted hover:text-ink"
              >
                {link.label}
              </SmartLink>
            </li>
          ))}
          <li className="h-3" />
        </ul>
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------
   Navbar
------------------------------------------------------------------- */
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Add a subtle background + shadow once the user scrolls
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock page scroll while the mobile drawer is open + close on Escape
  useEffect(() => {
    setScrollLocked(isMenuOpen)

    const handleKey = (e) => e.key === 'Escape' && setIsMenuOpen(false)
    window.addEventListener('keydown', handleKey)

    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', handleKey)
    }
  }, [isMenuOpen])

  // Close the drawer if the viewport grows to desktop size
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const handleChange = (e) => e.matches && setIsMenuOpen(false)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-line/70 bg-white/85 shadow-soft backdrop-blur-md'
            : 'bg-white'
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="container-x relative flex h-16 items-center justify-between md:h-20"
        >
          <Logo />

          {/* Desktop links */}
          <ul className="hidden items-center lg:flex">
            {navLinks.map((item) => (
              <DesktopNavItem key={item.label} item={item} />
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Button href="#donate" size="sm" className="hidden sm:inline-flex">
              Donate Now
            </Button>

            {/* Hamburger (mobile + tablet) */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:bg-mint-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer + backdrop live outside <header>: the header's
          backdrop-blur would otherwise become their containing block */}
      {/* Mobile drawer backdrop */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-forest-950/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile drawer */}
      <aside
        id="mobile-menu"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-white transition-[translate,visibility,box-shadow] duration-500 ease-smooth lg:hidden ${
          isMenuOpen ? 'visible translate-x-0 shadow-lift' : 'invisible translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <Logo />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:bg-mint-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
          {navLinks.map((item) => (
            <MobileNavItem key={item.label} item={item} onNavigate={closeMenu} />
          ))}
        </ul>

        <div className="space-y-3 border-t border-line p-5">
          <Button href="#donate" size="lg" className="w-full" onClick={closeMenu}>
            <Heart className="h-4 w-4" /> Donate Now
          </Button>
          <p className="text-center text-xs text-muted">
            Every contribution helps a child build a better future.
          </p>
        </div>
      </aside>
    </>
  )
}

export default Navbar

import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollManager from './ScrollManager'
import SmoothScroll from './SmoothScroll'
import ScrollExtras from './ScrollExtras'
import DonateProvider from '../../context/DonateProvider'
import { scrollToTarget } from '../../utils/smoothScroll'

/**
 * Shared shell for every page: header, page content and footer.
 */
// Keyboard users can jump past the menu straight to the page content
function skipToContent(e) {
  e.preventDefault()
  const main = document.getElementById('main-content')
  main?.focus({ preventScroll: true })
  scrollToTarget(main)
}

function RootLayout() {
  const { pathname } = useLocation()

  return (
    <DonateProvider>
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          onClick={skipToContent}
          className="sr-only rounded-pill bg-ink px-5 py-3 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollManager />
        <ScrollExtras />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {/* keyed by path so every new page plays the enter animation */}
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </DonateProvider>
  )
}

export default RootLayout

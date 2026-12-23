import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollManager from './ScrollManager'
import SmoothScroll from './SmoothScroll'
import ScrollExtras from './ScrollExtras'
import DonateProvider from '../../context/DonateProvider'

/**
 * Shared shell for every page: header, page content and footer.
 */
function RootLayout() {
  const { pathname } = useLocation()

  return (
    <DonateProvider>
      <div className="flex min-h-screen flex-col">
        <SmoothScroll />
        <ScrollManager />
        <ScrollExtras />
        <Navbar />
        <main id="main-content" className="flex-1">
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

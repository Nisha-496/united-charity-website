import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollManager from './ScrollManager'
import ScrollExtras from './ScrollExtras'
import DonateProvider from '../../context/DonateProvider'

/**
 * Shared shell for every page: header, page content and footer.
 */
function RootLayout() {
  return (
    <DonateProvider>
      <div className="flex min-h-screen flex-col">
        <ScrollManager />
        <ScrollExtras />
        <Navbar />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </DonateProvider>
  )
}

export default RootLayout

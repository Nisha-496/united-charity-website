import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollManager from './ScrollManager'

/**
 * Shared shell for every page: header, page content and footer.
 */
function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default RootLayout

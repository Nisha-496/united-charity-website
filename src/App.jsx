import { Route, Routes } from 'react-router'
import RootLayout from './components/layout/RootLayout'
import Home from './pages/Home'
import About from './pages/About'
import Campaigns from './pages/Campaigns'
import CampaignDetail from './pages/CampaignDetail'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="campaigns/:slug" element={<CampaignDetail />} />
        <Route path="contact" element={<Contact />} />
        <Route path="blog" element={<Blog />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App

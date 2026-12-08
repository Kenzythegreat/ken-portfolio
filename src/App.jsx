import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'

// Each page is its own chunk, so the heavy libraries (three.js on Travel Tales, GSAP on Tools,
// the Proof of Work gallery) only download when somebody opens that page.
const Home = lazy(() => import('./pages/Home.jsx'))
const ToolsPage = lazy(() => import('./pages/ToolsPage.jsx'))
const ProofOfWorkPage = lazy(() => import('./pages/ProofOfWorkPage.jsx'))
const ContentStudioPage = lazy(() => import('./pages/ContentStudioPage.jsx'))
const TravelTalesPage = lazy(() => import('./pages/TravelTalesPage.jsx'))

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const el = document.getElementById(id)
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollManager />
      <ScrollProgress />
      <Nav />
      <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/proof-of-work" element={<ProofOfWorkPage />} />
            <Route path="/content-studio" element={<ContentStudioPage />} />
            <Route path="/travel-tales" element={<TravelTalesPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        {/* Inside the boundary so the footer appears together with the page instead of jumping down. */}
        <Footer />
      </Suspense>
      <Analytics />
    </BrowserRouter>
  )
}

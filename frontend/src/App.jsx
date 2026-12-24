import Projects from './pages/Projects'
import Resume from './pages/Resume'
import Art from './pages/Art'
import Contact from './pages/Contact'
import About from './pages/About'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from 'react-router-dom'

import VendingMachine from './components/VendingMachine'
import RecruiterMode, { RecruiterHome } from './pages/RecruiterMode'
import PageSEO from './components/PageSEO'
import { pageSEO, normalizePath } from './data/seo.mjs'
import './App.css'

// Preserve links from the site's HashRouter era, without reloading the page.
if (typeof window !== 'undefined') {
  try {
    const { pathname, hash, search } = window.location
    if (pathname === '/' && hash.startsWith('#/')) {
      const legacy = new URL(hash.slice(1), window.location.origin)
      const target = normalizePath(legacy.pathname)
      if (legacy.origin === window.location.origin && Object.hasOwn(pageSEO, target)) {
        window.history.replaceState(window.history.state, '', target + (legacy.search || search) + legacy.hash)
      }
    }
  } catch (error) {
    console.warn('Could not migrate old portfolio URL:', error)
  }
}

function NotFound() {
  return (
    <main className="portfolio-page">
      <h1>Out of stock.</h1>
      <p>That selection isn't available. Try another bottle.</p>
      <Link to="/" className="return-button">↶ Return to Machine</Link>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RecruiterHome><VendingMachine /></RecruiterHome>} />
        <Route path="/recruiter" element={<RecruiterMode />} />
        <Route path="/about" element={<About />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/art" element={<Art />} />
        <Route path="/bio" element={<Navigate to="/about" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <PageSEO />
    </BrowserRouter>
  )
}

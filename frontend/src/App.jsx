import { BACKROOM_ENABLED } from './features'
import Backroom from './pages/Backroom'
import { useEffect, useRef, useState } from 'react'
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
  useLocation,
  useNavigate,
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

// App owns this overlay, so it survives the home route being unmounted.
function BottleRouteOverlay({ transition, revealing }) {
  const { bottle, pose } = transition
  return (
    <div
      className={`bottle-route-overlay ${revealing ? 'bottle-route-revealing' : ''}`}
      role="status"
      aria-label={revealing ? 'Page ready' : 'Loading selected page'}
    >
      <div className="bottle-route-backdrop" />
      <img
        src={bottle.image}
        alt=""
        draggable={false}
        className="bottle-route-image"
        style={{
          left: pose.x,
          top: pose.y,
          width: pose.width,
          height: pose.height,
          objectPosition: pose.mobile ? 'bottom center' : 'center',
          '--handoff-rotation': `${pose.rotate}deg`,
          '--handoff-scale': pose.scale,
        }}
      />
      <span className="bottle-route-loading" aria-hidden="true">Loading your selection…</span>
    </div>
  )
}

function PortfolioRoutes() {
  const navigate = useNavigate()
  const location = useLocation()
  const [transition, setTransition] = useState(null)
  const [revealing, setRevealing] = useState(false)
  const routeContent = useRef(null)

  const wasTransitioning = useRef(false)
  useEffect(() => {
    if (transition) {
      wasTransitioning.current = true
    } else if (wasTransitioning.current) {
      wasTransitioning.current = false
      const heading = routeContent.current?.querySelector('h1')
      if (heading) {
        if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
        heading.focus({ preventScroll: true })
      }
    }
  }, [transition])

  function beginBottleTransition(bottle, pose) {
    setRevealing(false)
    setTransition({ bottle, pose, originKey: location.key })
    navigate(bottle.url)
  }

  useEffect(() => {
    if (!transition) return
    // Safety valve: never leave an overlay covering the site indefinitely.
    const timeout = setTimeout(() => setTransition(null), 5000)
    return () => clearTimeout(timeout)
  }, [transition])

  useEffect(() => {
    if (!transition) return
    if (location.pathname !== transition.bottle.url) {
      // A Back/Forward action during the handoff must not hide the new route.
      if (location.key !== transition.originKey) setTransition(null)
      return
    }
    let cancelled = false
    let frame = 0
    let revealTimer = 0
    let loadDeadline = 0
    let minimumTimer = 0

    // The route has committed. Give the destination a paint, then wait for
    // its visible images and fonts. Offscreen gallery images don't block it.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(async () => {
        if (cancelled) return
        const images = [...(routeContent.current?.querySelectorAll('img') ?? [])]
          .filter(img => {
            const rect = img.getBoundingClientRect()
            return rect.width > 0 && rect.height > 0 && rect.bottom > 0 &&
              rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth
          })
        const resources = images.map(img => {
          if (typeof img.decode === 'function') return img.decode().catch(() => {})
          return Promise.resolve()
        })
        if (document.fonts?.ready) resources.push(document.fonts.ready.catch(() => {}))
        await Promise.all([
          new Promise(resolve => { minimumTimer = setTimeout(resolve, 180) }),
          Promise.race([
            Promise.allSettled(resources),
            new Promise(resolve => { loadDeadline = setTimeout(resolve, 1800) }),
          ]),
        ])
        if (cancelled) return
        clearTimeout(loadDeadline)
        setRevealing(true)
        revealTimer = setTimeout(() => {
          setTransition(null)
          setRevealing(false)
        }, 380)
      })
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      clearTimeout(revealTimer)
      clearTimeout(loadDeadline)
      clearTimeout(minimumTimer)
    }
  }, [transition, location.pathname, location.key])

  return (
    <>
      <div className="portfolio-route-content" ref={routeContent} inert={transition ? true : undefined}>
        <Routes>
          <Route path="/" element={<RecruiterHome><VendingMachine onBottleNavigate={beginBottleTransition} /></RecruiterHome>} />
          <Route path="/recruiter" element={<RecruiterMode />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/art" element={<Art />} />
          {BACKROOM_ENABLED && <Route path="/backroom" element={<Backroom />} />}
          <Route path="/bio" element={<Navigate to="/about" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <PageSEO />
      {transition && <BottleRouteOverlay transition={transition} revealing={revealing} />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioRoutes />
    </BrowserRouter>
  )
}

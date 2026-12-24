import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { collections } from '../data/art'
import neon from '../assets/art/neon.webp'
import bottle from '../assets/art/bottle.webp'
import '../styles/Art.css'

function GalleryCard({ piece, onOpen }) {
  return (
    <article className={'drem-card drem-tone-' + (piece.tone || 'neutral')}>
      <button className="drem-card-button" type="button" onClick={onOpen}
        aria-label={'View ' + piece.title + ' in full size'}>
        <div className="drem-frame">
          <img src={piece.thumbnail || piece.image} alt={piece.alt || piece.title} loading="lazy" decoding="async" />
          <span className="drem-view-label" aria-hidden="true">View artwork <span>＋</span></span>
        </div>
      </button>
      <div className="drem-caption">
        <span className="drem-slot">{piece.id}</span>
        <div><h3>{piece.title}</h3><p>{[piece.medium, piece.size].filter(Boolean).join(' · ')}</p></div>
      </div>
    </article>
  )
}

function ArtworkViewer({ pieces, index, onChange, onClose }) {
  const dialog = useRef(null)
  const viewport = useRef(null)
  const drag = useRef(null)
  const [zoom, setZoom] = useState(1)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const piece = pieces[index]

  useEffect(() => {
    const element = dialog.current
    if (!element.open) element.showModal()
    return () => { if (element.open) element.close() }
  }, [])

  // Keep the image centered when the zoom level changes. The image remains
  // inside a native scroll container, so touch, wheel and keyboard panning work.
  useLayoutEffect(() => {
    const element = viewport.current
    element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2
    element.scrollTop = (element.scrollHeight - element.clientHeight) / 2
  }, [zoom, index])

  function step(delta) {
    if (pieces.length < 2) return
    setZoom(1)
    setLoaded(false)
    setFailed(false)
    onChange((index + delta + pieces.length) % pieces.length)
  }

  function keyboard(event) {
    if (event.key === 'Escape') return // Native dialog cancel handles Escape.
    if (event.target === viewport.current && zoom > 1) return // Native pan keys.
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  function pointerDown(event) {
    if (zoom === 1 || event.pointerType === 'touch' || event.button !== 0) return
    const element = viewport.current
    drag.current = { x: event.clientX, y: event.clientY, left: element.scrollLeft, top: element.scrollTop, id: event.pointerId }
    element.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  function pointerMove(event) {
    if (drag.current?.id !== event.pointerId) return
    const element = viewport.current
    element.scrollLeft = drag.current.left - (event.clientX - drag.current.x)
    element.scrollTop = drag.current.top - (event.clientY - drag.current.y)
  }

  function pointerUp(event) {
    if (drag.current?.id !== event.pointerId) return
    drag.current = null
    if (viewport.current?.hasPointerCapture(event.pointerId)) viewport.current.releasePointerCapture(event.pointerId)
  }

  return (
    <dialog ref={dialog} className="drem-viewer" aria-labelledby="drem-viewer-title"
      onCancel={event => { event.preventDefault(); onClose() }}
      onKeyDown={keyboard}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="drem-viewer-inner">
        <header className="drem-viewer-header">
          <div>
            <p className="drem-viewer-count">{piece.id} · {index + 1} / {pieces.length}</p>
            <h2 id="drem-viewer-title">{piece.title}</h2>
            <p>{[piece.medium, piece.size, piece.photoNote].filter(Boolean).join(' · ')}</p>
            {piece.original && <a className="drem-original-photo" href={piece.original} target="_blank" rel="noopener noreferrer">View unretouched photograph ↗</a>}
          </div>
          <button type="button" className="drem-close" onClick={onClose} aria-label="Close artwork viewer">×</button>
        </header>
        <div className={'drem-view-viewport' + (zoom > 1 ? ' drem-view-zoomed' : '')}
          ref={viewport} tabIndex={0} aria-label="Artwork image; zoom and pan to inspect detail"
          onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp}
          onPointerCancel={pointerUp} onLostPointerCapture={() => { drag.current = null }}
          onDoubleClick={() => setZoom(value => value === 1 ? 2 : 1)}>
          <div className="drem-view-canvas" style={{ width: zoom * 100 + '%', height: zoom * 100 + '%' }}>
            <img key={piece.id + failed} src={failed ? (piece.thumbnail || piece.image) : piece.image}
              alt={piece.alt || piece.title} draggable={false}
              onLoad={() => setLoaded(true)}
              onError={() => { if (!failed) { setFailed(true); setLoaded(false) } }} />
          </div>
          {!loaded && <span className="drem-view-loading" role="status">{failed ? 'Loading gallery preview…' : 'Loading full-size photograph…'}</span>}
        </div>
        <footer className="drem-viewer-controls">
          <div className="drem-view-navigation" role="group" aria-label="Browse artwork">
            <button type="button" disabled={pieces.length < 2} onClick={() => step(-1)} aria-label="Previous artwork">←</button>
            <button type="button" disabled={pieces.length < 2} onClick={() => step(1)} aria-label="Next artwork">→</button>
          </div>
          <div className="drem-zoom-controls" role="group" aria-label="Zoom artwork">
            <button type="button" onClick={() => setZoom(z => Math.max(1, z - 1))} disabled={zoom === 1} aria-label="Zoom out">−</button>
            <button type="button" className="drem-zoom-level" onClick={() => setZoom(1)} aria-label="Reset zoom to fit">{zoom}×</button>
            <button type="button" onClick={() => setZoom(z => Math.min(3, z + 1))} disabled={zoom === 3} aria-label="Zoom in">+</button>
          </div>
          <p className="drem-view-instruction" aria-live="polite">{zoom > 1 ? 'Drag or scroll to inspect' : failed ? 'Preview image' : 'Zoom to inspect the engraving'}</p>
        </footer>
      </div>
    </dialog>
  )
}

export default function Art() {
  const page = useRef(null)
  const opener = useRef(null)
  const [activeId, setActiveId] = useState(collections[0].id)
  const [index, setIndex] = useState(null)
  const active = collections.find(collection => collection.id === activeId) || collections[0]

  useEffect(() => {
    const title = document.title
    document.title = 'DREM.MEL | Art'
    page.current?.scrollTo(0, 0)
    return () => { document.title = title }
  }, [])

  function openArtwork(i, button) {
    opener.current = button
    setIndex(i)
  }

  function closeArtwork() {
    setIndex(null)
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }

  function jump(event, id) {
    event.preventDefault()
    const element = document.getElementById(id)
    element?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
    element?.focus({ preventScroll: true })
  }

  return (
    <main className="drem-page" ref={page}>
      <header className="drem-nav">
        <Link to="/">← Return to machine</Link>
        <Link to="/" className="drem-brand">MEL LANGHOFF</Link>
        <nav aria-label="Portfolio">
          <Link to="/about">About</Link><Link to="/projects">Projects</Link><Link to="/contact">Contact</Link>
        </nav>
      </header>
      <div id="drem-top" tabIndex={-1} />
      <section className="drem-hero" aria-labelledby="drem-hero-title">
        <div className="drem-hero-inner">
          <div className="drem-hero-copy">
            <h1 id="drem-hero-title"><img src={neon} alt="DREM.MEL" /></h1>
            <div className="drem-hero-text">
              <p className="drem-hero-title">Handmade in Colorado.</p>
              <p>Glass engraving · Pyrography · Mixed media</p>
              <a href="#drem-gallery" className="drem-hero-action" onClick={e => jump(e, 'drem-gallery')}>Enter the gallery <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="drem-hero-product" aria-hidden="true">
            <span className="drem-product-halo" />
            <span className="drem-product-floor" />
            <img src={bottle} alt="" draggable={false} />
          </div>
        </div>
      </section>
      <section className="drem-understudy" aria-labelledby="drem-understudy-title">
        <div className="drem-understudy-inner">
          <div className="drem-understudy-brand">
            <p className="drem-understudy-kicker">Art meets software</p>
            <h2 id="drem-understudy-title">Understudy</h2>
            <p className="drem-understudy-tagline">Technically Art.</p>
          </div>
          <div className="drem-understudy-story">
            <p className="drem-understudy-description">
              I built Understudy around the art I make: a free, Python-powered
              stencil generator designed to turn photographs into printable
              guides for hand engraving and pyrography.
            </p>
            <a href="https://understudyitstechnically.art/" target="_blank" rel="noopener noreferrer">
              Explore Understudy <span className="drem-understudy-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <section className={'drem-gallery drem-gallery-' + active.id} id="drem-gallery" tabIndex={-1} aria-labelledby="drem-gallery-title">
        <div className="drem-gallery-inner">
          <nav className="drem-collections" aria-label="Art collections">
            {collections.map(collection => (
              <button type="button" key={collection.id} aria-pressed={active.id === collection.id}
                aria-controls="drem-collection-panel" onClick={() => setActiveId(collection.id)}>
                <span>{collection.title}</span><small>{collection.subtitle}</small>
              </button>
            ))}
          </nav>
          <div id="drem-collection-panel" aria-live="polite">
            <header className="drem-heading">
              <div>
                <p className="drem-artist">MEL LANGHOFF / JAMESTOWN, CO</p>
                <h2 id="drem-gallery-title">{active.title}</h2>
                <p className="drem-subtitle">{active.subtitle}</p>
              </div>
              {active.pieces.length > 0 && <span className="drem-collection-count">{active.pieces.length} works</span>}
            </header>
            {active.pieces.length > 0 ? (
              <div className="drem-grid">
                {active.pieces.map((piece, i) => <GalleryCard key={piece.id} piece={piece} onOpen={e => openArtwork(i, e.currentTarget)} />)}
              </div>
            ) : (
              <div className="drem-coming-soon"><h3>Coming soon.</h3><p>{active.subtitle}</p><button type="button" onClick={() => setActiveId('glass')}>Explore Glass →</button></div>
            )}
          </div>
        </div>
      </section>
      <footer className="drem-footer">
        <Link to="/">← Return to machine</Link>
        <p>DREM.MEL · HANDMADE IN COLORADO</p>
        <a href="#drem-top" onClick={e => jump(e, 'drem-top')}>Back to top ↑</a>
      </footer>
      {index !== null && active.pieces[index] && <ArtworkViewer pieces={active.pieces} index={index} onChange={setIndex} onClose={closeArtwork} />}
    </main>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CherryBottle from '../components/CherryBottle'
import { aboutSections } from '../data/about'
import hiking from '../assets/about/hiking.jpg'
import '../styles/About.css'

function LabelContent({ section }) {
  return (
    <div className="cherry-content">
      <p className="cherry-kicker">{section.kicker}</p>
      <h2>{section.headline}</h2>
      {section.id === 'behind' && (
        <figure className="cherry-photo">
          <img src={hiking} alt="Mel hiking outdoors in Colorado" loading="lazy" />
          <figcaption>Somewhere in Colorado.</figcaption>
        </figure>
      )}
      {section.paragraphs.map((p,i) => <p key={i}>{p}</p>)}
      {section.skills && (
        <dl className="cherry-skills">
          {section.skills.map(group => (
            <div key={group.name}>
              <dt>{group.name}</dt>
              <dd>{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      )}
      {section.quote && <blockquote>{section.quote}</blockquote>}
      <div className="cherry-actions">
        {section.links.map(link => <Link key={link.to} to={link.to}>{link.label} ↗</Link>)}
      </div>
    </div>
  )
}

export default function About() {
  const [active,setActive] = useState(0)
  const [full,setFull] = useState(false)
  const section = aboutSections[active]
  const change = delta => setActive(i => (i + delta + aboutSections.length) % aboutSections.length)
  useEffect(() => {
    const title = document.title
    document.title = 'About | Mel Langhoff'
    return () => { document.title = title }
  }, [])

  return (
    <main className="cherry-page">
      <header className="cherry-nav">
        <Link className="cherry-return" to="/">← Return to machine</Link>
        <Link className="cherry-brand" to="/">MEL LANGHOFF</Link>
        <nav aria-label="Portfolio">
          <Link to="/resume">Résumé</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
      <section className="cherry-showcase" aria-labelledby="cherry-title">
        <aside className="cherry-stage">
          <div className="cherry-intro">
            <p>THE ORIGINAL CHERRY BLEND</p>
            <h1 id="cherry-title">Never from<br/>concentrate.</h1>
          </div>
          <div className="cherry-product">
            <div className="cherry-product-halo" aria-hidden="true" />
            <CherryBottle active={active} onChange={setActive} />
            <div className="cherry-platform" aria-hidden="true" />
          </div>
          <div className="cherry-controls" aria-label="Rotate bottle">
            <button type="button" aria-label="Previous label" onClick={() => change(-1)}>←</button>
            <div aria-live="polite"><strong>{section.label}</strong><span>Drag to spin · or use arrows</span></div>
            <button type="button" aria-label="Next label" onClick={() => change(1)}>→</button>
          </div>
        </aside>
        <article className="cherry-reading">
          <div className="cherry-label-head">
            <span>ABOUT MEL</span>
            <button type="button" onClick={() => setFull(v => !v)} aria-expanded={full}>{full ? 'Interactive labels' : 'Read full bio'}</button>
          </div>
          <div className="cherry-tabs" role="group" aria-label="Bottle label sections">
            {aboutSections.map((s,i) => (
              <button key={s.id} type="button" aria-pressed={active===i} className={active===i?'current':''} onClick={() => {setFull(false);setActive(i)}}>
                {s.label}
              </button>
            ))}
          </div>
          {full ? aboutSections.map(s => <section className="cherry-full-section" key={s.id}><LabelContent section={s} /></section>) : <LabelContent section={section} key={section.id}/>}
          <details className="cherry-build">
            <summary>How this was built</summary>
            <p>React manages the selected label and navigation. Three.js renders the bottle from a revolved profile, generates a four-panel label texture in Canvas, and handles pointer-driven rotation. The biography is stored separately as structured JavaScript data. Keyboard-accessible controls and a non-WebGL image fallback keep the content available.</p>
          </details>
        </article>
      </section>
      <footer className="cherry-footer">
        <div><h2>Let's make something.</h2><p>A website, a piece of art, a better way of doing something, or just a really good conversation.</p></div>
        <Link to="/contact">Get in touch ↗</Link>
      </footer>
    </main>
  )
}

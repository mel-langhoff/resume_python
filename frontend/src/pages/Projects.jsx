import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectIntro, projectCategories, projects } from '../data/projects'
import bottle from '../assets/projects/bottle.webp'
import '../styles/Projects.css'

function ProjectDetail({ project, catalog = false }) {
  return (
    <article className={'orange-detail' + (catalog ? ' orange-detail-catalog' : '')} aria-labelledby={'orange-title-' + project.id}>
      <header className="orange-detail-header">
        <div className="orange-detail-meta">
          <span className="orange-slot">{project.id}</span>
          {project.status && <span className="orange-status">{project.status}</span>}
        </div>
        <h3 id={'orange-title-' + project.id}>{project.title}</h3>
        <p className="orange-short">{project.short}</p>
      </header>
      <div className="orange-detail-body">
        <p className="orange-hook">{project.hook}</p>
        {project.description.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        <div className="orange-ingredients">
          <h4>Ingredients / Tech stack</h4>
          <ul>{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
        </div>
        {project.links.length > 0 && <div className="orange-actions">
          {project.links.map(link => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
          ))}
        </div>}
      </div>
    </article>
  )
}

function ProjectSelector() {
  const [category, setCategory] = useState('All Projects')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(projects[0].id)
  const [view, setView] = useState('selector')
  const detail = useRef(null)
  const query = search.trim().toLocaleLowerCase()
  const matches = useMemo(() => projects.filter(project => {
    const sameCategory = category === 'All Projects' || project.categories.includes(category)
    const haystack = [project.title, project.id, project.short, project.status, project.hook, ...project.description, ...project.tech].join(' ').toLocaleLowerCase()
    return sameCategory && query.split(/\s+/).every(word => haystack.includes(word))
  }), [category, query])
  const selected = matches.find(project => project.id === selectedId) || matches[0]

  function select(id) {
    setSelectedId(id)
    // On narrow screens the details sit below the selection panel. Also
    // restore the details to view if a desktop visitor has scrolled past them.
    const narrow = window.matchMedia('(max-width: 760px)').matches
    const bounds = detail.current?.getBoundingClientRect()
    const navBottom = document.querySelector('.orange-nav')?.getBoundingClientRect().bottom ?? 62
    if (narrow || (bounds && (bounds.top < navBottom || bounds.top > window.innerHeight))) {
      requestAnimationFrame(() => {
        detail.current?.scrollIntoView({
          block: 'start',
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        })
        if (narrow) detail.current?.focus({ preventScroll: true })
      })
    }
  }

  function changeProject(delta) {
    if (!selected || matches.length < 2) return
    const index = matches.indexOf(selected)
    setSelectedId(matches[(index + delta + matches.length) % matches.length].id)
  }

  function clear() {
    setCategory('All Projects')
    setSearch('')
  }

  return (
    <section className="orange-selection" id="projects-selection" tabIndex={-1} aria-labelledby="orange-selection-title">
      <header className="orange-selection-heading">
        <h2 id="orange-selection-title">Make a selection.</h2>
        <div className="orange-view-toggle" role="group" aria-label="Project display">
          <button type="button" aria-pressed={view === 'selector'} onClick={() => setView('selector')}>Selection panel</button>
          <button type="button" aria-pressed={view === 'catalog'} onClick={() => setView('catalog')}>All details</button>
        </div>
      </header>
      <div className="orange-filter-panel">
        <div className="orange-filters" role="group" aria-label="Filter projects">
          {projectCategories.map(label => (
            <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>
          ))}
        </div>
        <div className="orange-search">
          <label htmlFor="orange-project-search">Search projects</label>
          <div>
            <input id="orange-project-search" type="search" placeholder="Try Python, React, PostgreSQL…" value={search} onChange={e => setSearch(e.target.value)} />
            {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search">×</button>}
          </div>
        </div>
      </div>
      <div className="orange-result-line">
        <span role="status">{matches.length} of {projects.length} projects{search.trim() && ' matching “' + search.trim() + '”'}</span>
        {(category !== 'All Projects' || search) && <button type="button" onClick={clear}>Reset filters</button>}
      </div>

      {!selected ? (
        <div className="orange-empty">
          <h3>No projects match that selection.</h3>
          <button type="button" onClick={clear}>Show all projects</button>
        </div>
      ) : view === 'catalog' ? (
        <div className="orange-catalog">{matches.map(project => <ProjectDetail key={project.id} project={project} catalog />)}</div>
      ) : (
        <div className="orange-machine">
          <div className="orange-controller">
            <div className="orange-controller-header">
              <span>PROJECT SELECTOR</span>
              <span className="orange-available">{matches.length} AVAILABLE</span>
            </div>
            <div className="orange-controller-body" role="group" aria-label="Select project">
              {matches.map(project => (
                <button
                  key={project.id}
                  type="button"
                  className="orange-selection-button"
                  aria-pressed={project.id === selected.id}
                  aria-controls="orange-selected-project"
                  onClick={() => select(project.id)}
                >
                  <span className="orange-key">{project.id}</span>
                  <span className="orange-key-label">
                    <strong>{project.title}</strong>
                    <small>{project.short}</small>
                  </span>
                  <span className="orange-indicator" aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className="orange-controller-footer"><span>SELECTED</span><strong>{selected.id}</strong><span>{selected.title}</span></div>
          </div>
          <div className="orange-detail-area" id="orange-selected-project" ref={detail} tabIndex={-1}>
            <div className="orange-detail-controls">
              <span aria-live="polite">{matches.indexOf(selected) + 1} / {matches.length} · {selected.id}</span>
              <div>
                <button type="button" onClick={() => changeProject(-1)} disabled={matches.length < 2} aria-label="Previous project">←</button>
                <button type="button" onClick={() => changeProject(1)} disabled={matches.length < 2} aria-label="Next project">→</button>
              </div>
            </div>
            <ProjectDetail project={selected} key={selected.id} />
          </div>
        </div>
      )}
    </section>
  )
}

export default function Projects() {
  const page = useRef(null)
  useEffect(() => {
    const title = document.title
    document.title = 'Projects | Mel Langhoff'
    page.current?.scrollTo(0, 0)
    return () => { document.title = title }
  }, [])

  function jump(event, id) {
    event.preventDefault()
    const target = document.getElementById(id)
    const scrollTarget = id === 'projects-selection' ? target?.querySelector('h2') : target
    scrollTarget?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
    target?.focus({ preventScroll: true })
  }

  return (
    <main className="orange-page" ref={page}>
      <header className="orange-nav">
        <Link to="/">← Return to machine</Link>
        <Link to="/" className="orange-brand">MEL LANGHOFF</Link>
        <nav aria-label="Portfolio">
          <Link to="/about">About</Link>
          <Link to="/resume">Résumé</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
      <div id="projects-top" tabIndex={-1} />
      <section className="orange-hero" aria-labelledby="orange-hero-title">
        <div className="orange-hero-inner">
          <div className="orange-hero-copy">
            <p className="orange-eyebrow">MEL LANGHOFF / PROJECTS</p>
            <h1 id="orange-hero-title">Freshly squeezed.<br/><em>Locally developed.</em></h1>
            <p className="orange-tagline">100% Concentrated Problem Solving.</p>
            <a className="orange-hero-action" href="#projects-selection" onClick={e => jump(e, 'projects-selection')}>Explore projects <span aria-hidden="true">↓</span></a>
          </div>
          <div className="orange-product" aria-hidden="true">
            <div className="orange-sun" />
            <div className="orange-product-shadow" />
            <img src={bottle} alt="" draggable="false" />
          </div>
        </div>
      </section>
      <div className="orange-content">
        <section className="orange-intro" aria-labelledby="orange-intro-title">
          <h2 id="orange-intro-title">{projectIntro.title}</h2>
          <div>
            {projectIntro.paragraphs.slice(0, -1).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            <p className="orange-aside">{projectIntro.paragraphs.at(-1)}</p>
          </div>
        </section>
        <ProjectSelector />
      </div>
      <footer className="orange-footer">
        <Link to="/">← Return to machine</Link>
        <Link to="/contact">Let's make something.</Link>
        <a href="#projects-top" onClick={e => jump(e, 'projects-top')}>Back to top ↑</a>
      </footer>
    </main>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import bottle from '../assets/resume/bottle.webp'
import {
  profile, coreSkills, experience, education, projects, skillCategories, interests
} from '../data/resume'
import '../styles/Resume.css'

const pdfName = 'Melissa_Langhoff_resume.pdf'
const pdfURL = import.meta.env.BASE_URL + pdfName
const sections = [
  ['profile', 'B0', 'Profile'],
  ['experience', 'B1', 'Experience'],
  ['projects', 'B2', 'Projects'],
  ['education', 'B3', 'Education'],
  ['skills', 'B4', 'Skills'],
  ['interests', 'B5', 'Interests'],
]

function PDFDispenser() {
  const [phase, setPhase] = useState('idle')
  const timer = useRef(null)
  const download = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function dispense() {
    if (phase === 'dispensing') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finish = () => {
      download.current?.click()
      setPhase('ready')
    }
    if (reduced) {
      finish()
    } else {
      setPhase('dispensing')
      timer.current = setTimeout(finish, 950)
    }
  }

  return (
    <div className="cv-dispenser">
      <div className="cv-dispenser-top">
        <span>RÉSUMÉ DISPENSER</span>
        <span className="cv-ready-light">{phase === 'dispensing' ? 'PRINTING' : 'READY'}</span>
      </div>
      <div className="cv-dispenser-face">
        <button type="button" className="cv-dispense-button" onClick={dispense}
          disabled={phase === 'dispensing'}>
          <span className="cv-download-arrow" aria-hidden="true">↓</span>
          <span>{phase === 'dispensing' ? 'Dispensing…' : phase === 'ready' ? 'Download again' : 'Download résumé'}<small>PDF · Free of charge</small></span>
        </button>
        <div className="cv-paper-window" aria-hidden="true">
          <div className="cv-slot" />
          <div key={phase} className={'cv-paper cv-paper-' + phase}>
            <strong>MELISSA LANGHOFF</strong>
            <span>PROFESSIONAL RÉSUMÉ</span>
            <i /><i /><i />
          </div>
        </div>
      </div>
      <div className="cv-dispenser-bottom">
        <a ref={download} href={pdfURL} download={pdfName}>Direct PDF download</a>
        <span role="status" aria-live="polite">{phase === 'dispensing' ? 'Preparing PDF' : phase === 'ready' ? 'Download requested' : ''}</span>
      </div>
    </div>
  )
}

function SectionHeading({ code, children, action }) {
  return (
    <div className="cv-section-heading">
      <h2><span>{code}</span>{children}</h2>
      {action}
    </div>
  )
}

function Timeline() {
  const [expanded, setExpanded] = useState(() => new Set(experience.map((_, i) => i)))
  const allOpen = expanded.size === experience.length
  function toggle(index) {
    setExpanded(previous => {
      const next = new Set(previous)
      next.has(index) ? next.delete(index) : next.add(index)
      return next
    })
  }

  return (
    <section className="cv-section" id="resume-experience" tabIndex={-1}>
      <SectionHeading code="B1" action={
        <button className="cv-text-button" type="button" onClick={() => setExpanded(new Set(allOpen ? [] : experience.map((_, i) => i)))}>
          {allOpen ? 'Collapse all −' : 'Expand all +'}
        </button>
      }>Professional experience</SectionHeading>
      <ol className="cv-timeline">
        {experience.map((job, i) => (
          <li className="cv-job" key={job.company}>
            <div className="cv-job-date"><strong>{job.date}</strong><span>{job.location}</span></div>
            <article className="cv-job-details">
              <h3><button className="cv-job-toggle" type="button" aria-expanded={expanded.has(i)} aria-controls={'cv-job-' + i} onClick={() => toggle(i)}>
                <span>{job.company}<small>{job.role}</small></span>
                <span className="cv-expand-icon" aria-hidden="true">{expanded.has(i) ? '−' : '+'}</span>
              </button></h3>
              <div className="cv-job-body" id={'cv-job-' + i} hidden={!expanded.has(i)}>
                <ul>{job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}

function ProjectExperience() {
  return (
    <section className="cv-section" id="resume-projects" tabIndex={-1}>
      <SectionHeading code="B2">Projects</SectionHeading>
      <div className="cv-project-groups">
        {projects.map(group => (
          <article className="cv-project-group" key={group.title}>
            <header className="cv-project-group-heading">
              <h3>{group.title}</h3>
              <p>{group.role}</p>
            </header>
            <div className="cv-project-items">
              {group.items.map(project => (
                <section className="cv-project-item" key={project.name}>
                  {project.name !== group.title && <h4>{project.name}</h4>}
                  <p>{project.description}</p>
                  {project.tech.length > 0 && <ul className="cv-project-tech" aria-label="Technologies">
                    {project.tech.map(tool => <li key={tool}>{tool}</li>)}
                  </ul>}
                  <div className="cv-project-links">
                    {project.links.map(link => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                        aria-label={project.name + ' — ' + link.label + ' (opens in a new tab)'}>{link.label} <span aria-hidden="true">↗</span></a>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>
        ))}
      </div>
      <Link className="cv-project-more" to="/projects">Explore all projects →</Link>
    </section>
  )
}

function SkillRows({ groups, query = '' }) {
  return (
    <dl className="cv-skill-rows">
      {groups.map(group => (
        <div key={group.name}>
          <dt><Highlight text={group.name} query={query} /></dt>
          <dd><Highlight text={group.items} query={query} /></dd>
        </div>
      ))}
    </dl>
  )
}

function Highlight({ text, query }) {
  if (!query) return text
  const needle = query.toLocaleLowerCase()
  const lower = text.toLocaleLowerCase()
  const parts = []
  let start = 0
  let found
  while ((found = lower.indexOf(needle, start)) !== -1) {
    parts.push(text.slice(start, found), <mark key={found}>{text.slice(found, found + query.length)}</mark>)
    start = found + query.length
  }
  parts.push(text.slice(start))
  return parts
}

function Skills() {
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(() => new Set([skillCategories[0].id]))
  const query = search.trim()
  const matches = useMemo(() => {
    const q = query.toLocaleLowerCase()
    return skillCategories
      .map(c => {
        const categoryMatches = (c.title + ' ' + c.label + ' ' + c.description).toLocaleLowerCase().includes(q)
        return { ...c, groups: categoryMatches ? c.groups : c.groups.filter(g => (g.name + ' ' + g.items).toLocaleLowerCase().includes(q)) }
      })
      .filter(c => c.groups.length)
  }, [query])

  function toggle(id) {
    setOpen(previous => {
      const next = new Set(previous)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }
  function clear() {
    setSearch('')
  }

  return (
    <section className="cv-section" id="resume-skills" tabIndex={-1}>
      <SectionHeading code="B4">Skills</SectionHeading>
      <p className="cv-section-intro">Choose a category to see the tools and techniques behind my work.</p>
      <div className="cv-skills-interactive">
        <div className="cv-skills-toolbar">
          <div className="cv-search-field">
            <label htmlFor="cv-skill-search">Find a skill</label>
            <div><input type="search" id="cv-skill-search" placeholder="Try Python, SAP, or Agile…" value={search} onChange={e => setSearch(e.target.value)} />
              {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search">×</button>}
            </div>
          </div>

        </div>
        <div className="cv-results-bar">
          <span role="status">{matches.length} {matches.length === 1 ? 'category' : 'categories'}{query ? ' matching “' + query + '”' : ''}</span>
          {query && <button className="cv-text-button" type="button" onClick={clear}>Clear search</button>}
        </div>
        {matches.length ? <div className="cv-skill-categories">
          {matches.map(c => {
            const visible = Boolean(query) || open.has(c.id)
            return <article className="cv-skill-category" key={c.id}>
              <h3><button type="button" aria-expanded={visible} aria-controls={'cv-skills-' + c.id} onClick={() => { if (query) return; toggle(c.id) }} aria-disabled={query ? true : undefined}>
                <span>{c.learning && <small>{c.label}</small>}<Highlight text={c.title} query={query} /></span>
                <span className="cv-expand-icon" aria-hidden="true">{visible ? '−' : '+'}</span>
              </button></h3>
              <div id={'cv-skills-' + c.id} hidden={!visible} className="cv-skill-body">
                {c.description && <p className="cv-learning">{c.description}</p>}
                <SkillRows groups={c.groups} query={query} />
              </div>
            </article>
          })}
        </div> : <div className="cv-empty"><p>No skills match your search.</p><button type="button" className="cv-text-button" onClick={clear}>Show all skills</button></div>}
      </div>
      <div className="cv-skills-print" aria-hidden="true">
        {skillCategories.map(c => <article key={c.id}><h3>{c.title}{c.learning ? ' (' + c.label + ')' : ''}</h3>{c.description && <p>{c.description}</p>}<SkillRows groups={c.groups} /></article>)}
      </div>
    </section>
  )
}

export default function Resume() {
  const page = useRef(null)
  useEffect(() => {
    const oldTitle = document.title
    document.title = 'Résumé | Mel Langhoff'
    page.current?.scrollTo(0, 0)
    return () => { document.title = oldTitle }
  }, [])
  function jump(event, id) {
    // HashRouter owns the URL hash; use the internal scroll container instead.
    event.preventDefault()
    const target = document.getElementById('resume-' + id)
    if (!target) return
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
    target.focus({ preventScroll: true })
  }

  return (
    <main className="cv-page" ref={page}>
      <header className="cv-nav">
        <Link to="/">← Return to machine</Link>
        <Link to="/" className="cv-brand">MEL LANGHOFF</Link>
        <nav aria-label="Portfolio">
          <Link to="/about">About</Link><Link to="/projects">Projects</Link><Link to="/contact">Contact</Link>
        </nav>
      </header>
      <div id="resume-top" tabIndex={-1} />
      <section className="cv-hero" aria-labelledby="cv-hero-title">
        <div className="cv-hero-inner">
          <div className="cv-hero-copy">
            <p className="cv-eyebrow">MELISSA LANGHOFF <span> / </span> RÉSUMÉ</p>
            <h1 id="cv-hero-title">Highly qualified.<br /><em>Fully caffeinated.</em></h1>
            <p className="cv-hero-role">Technical Project Manager <span>·</span> Full-Stack Software Developer <span>·</span> Bilingual (English/Spanish)</p>
            <PDFDispenser />
          </div>
          <div className="cv-product" aria-hidden="true">
            <div className="cv-product-ring" />
            <div className="cv-product-platform" />
            <img src={bottle} alt="" draggable="false" />
          </div>
        </div>
      </section>
      <nav className="cv-section-nav" aria-label="Résumé sections">
        <div>{sections.map(([id, code, label]) => <a key={id} href={'#resume-' + id} onClick={e => jump(e, id)}><span>{code}</span>{label}</a>)}</div>
      </nav>
      <div className="cv-content">
        <section className="cv-section cv-profile" id="resume-profile" tabIndex={-1}>
          <SectionHeading code="B0">Profile</SectionHeading>
          <div className="cv-profile-grid">
            <div className="cv-profile-copy">
              <p className="cv-contact-line">Boulder, CO <span>·</span> <a href="mailto:mel@mel-langhoff.com">mel@mel-langhoff.com</a> <span>·</span> <a href="https://github.com/mel-langhoff" target="_blank" rel="noopener noreferrer">GitHub</a> <span>·</span> <a href="https://www.linkedin.com/in/melissalanghoff/" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
              <p>{profile}</p>
            </div>
            <aside className="cv-facts" aria-label="Core skills">
              <h3>Professional Facts</h3>
              <p>Core skills</p>
              <ul>{coreSkills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </aside>
          </div>
        </section>
        <Timeline />
        <ProjectExperience />
        <section className="cv-section" id="resume-education" tabIndex={-1}>
          <SectionHeading code="B3">Education</SectionHeading>
          <div className="cv-education-grid">{education.map(school => <article key={school.school}>
            <p>{school.date} <span>·</span> {school.location}</p>
            <h3>{school.school}</h3>
            {school.degrees.map(degree => <p className="cv-degree" key={degree}>{degree}</p>)}
          </article>)}</div>
        </section>
        <Skills />
        <section className="cv-section" id="resume-interests" tabIndex={-1}>
          <SectionHeading code="B5">Interests</SectionHeading>
          <ul className="cv-interests">{interests.map(interest => <li key={interest}>{interest}</li>)}</ul>
        </section>
      </div>
      <footer className="cv-footer">
        <Link to="/">← Return to machine</Link>
        <button type="button" onClick={() => window.print()}>Print web résumé</button>
        <a href="#resume-top" onClick={e => jump(e, 'top')}>Back to top ↑</a>
      </footer>
    </main>
  )
}

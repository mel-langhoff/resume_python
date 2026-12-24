import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import '../styles/RecruiterMode.css'

const pdfURL = import.meta.env.BASE_URL + 'Melissa_Langhoff_resume.pdf'

export function RecruiterHome({ children }) {
  return (
    <div className="recruiter-home">
      <div className="recruiter-home-bar">
        <Link to="/recruiter" className="recruiter-shortcut">
          Recruiter mode <span aria-hidden="true">→</span>
        </Link>
      </div>
      {children}
    </div>
  )
}

const quickLinks = [
  { to: '/projects', title: 'Projects', description: 'Software, automation, computer vision and machine learning.' },
  { to: '/contact', title: 'Contact', description: 'Employment opportunities, technical inquiries and collaboration.' },
]

export default function RecruiterMode() {
  const page = useRef(null)
  const heading = useRef(null)

  useEffect(() => {
    page.current?.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main className="recruiter-page" ref={page}>
      <header className="recruiter-header">
        <Link to="/" className="recruiter-return">← Return to machine</Link>
        <span>Recruiter mode</span>
      </header>
      <div className="recruiter-content">
        <section className="recruiter-intro" aria-labelledby="recruiter-name">
          <div className="recruiter-identity">
            <h1 id="recruiter-name" ref={heading} tabIndex={-1}>Melissa<br className="recruiter-name-break" /> Langhoff<span>.</span></h1>
            <p className="recruiter-role">Technical Project Manager · Full-Stack Software Developer</p>
            <p className="recruiter-location">Colorado · Bilingual English / Spanish</p>
          </div>
          <div className="recruiter-summary">
            <p>I bridge enterprise software delivery and full-stack development, with experience in cloud migrations, ERP and SaaS implementations, automation, APIs, and AI-enabled applications.</p>
            <div className="recruiter-actions">
              <Link className="recruiter-primary" to="/resume">View résumé <span aria-hidden="true">→</span></Link>
              <a className="recruiter-download" href={pdfURL} download="Melissa_Langhoff_resume.pdf">↓ Download PDF</a>
            </div>
          </div>
        </section>

        <nav className="recruiter-direct" aria-label="Direct portfolio navigation">
          {quickLinks.map(item => (
            <Link className="recruiter-card" to={item.to} key={item.to}>
              <div><h2>{item.title}</h2><p>{item.description}</p></div>
              <span className="recruiter-card-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>

        <section className="recruiter-secondary" aria-label="Additional links">
          <nav aria-label="More about Mel">
            <Link to="/about">About</Link>
            <Link to="/art">Art portfolio</Link>
            <a href="https://understudyitstechnically.art/" target="_blank" rel="noopener noreferrer">Understudy ↗</a>
          </nav>
          <nav aria-label="Professional profiles">
            <a href="https://github.com/mel-langhoff" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/melissalanghoff/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="mailto:mel@mel-langhoff.com">mel@mel-langhoff.com</a>
          </nav>
        </section>
      </div>
      <footer className="recruiter-footer">
        <span>MEL LANGHOFF</span>
        <Link to="/">Prefer the full experience? Return to the machine →</Link>
      </footer>
    </main>
  )
}

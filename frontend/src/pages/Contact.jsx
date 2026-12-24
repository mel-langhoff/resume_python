import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { contactEmail, contactEndpoint, contactReasons, submitContact, validateContact } from '../utils/contactForm'
import '../styles/Contact.css'

function ContactForm() {
  const [state, setState] = useState('idle')
  const [notice, setNotice] = useState('')
  const request = useRef(null)

  useEffect(() => () => request.current?.abort(), [])

  async function handleSubmit(event) {
    event.preventDefault()
    if (request.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const validation = validateContact(data)
    if (validation) {
      setState('error')
      setNotice(validation)
      return
    }

    const controller = new AbortController()
    request.current = controller
    const timer = setTimeout(() => controller.abort('timeout'), 20000)
    setState('sending')
    setNotice('')
    try {
      await submitContact(data, controller.signal)
      setState('success')
      setNotice('Thanks for getting in touch! Your message has been submitted.')
      form.reset()
    } catch (error) {
      if (controller.signal.aborted && controller.signal.reason !== 'timeout') return
      setState('error')
      setNotice(controller.signal.reason === 'timeout'
        ? 'The connection timed out. Delivery could not be confirmed. Please check before retrying, or email Mel directly.'
        : error instanceof TypeError
          ? 'Could not connect to the contact service. Please try again or email Mel directly.'
          : error.message)
    } finally {
      clearTimeout(timer)
      if (request.current === controller) request.current = null
    }
  }

  return (
    <section className="phone-plaque" aria-labelledby="phone-title">
      <span className="phone-screw screw-tl" aria-hidden="true" />
      <span className="phone-screw screw-tr" aria-hidden="true" />
      <span className="phone-screw screw-bl" aria-hidden="true" />
      <span className="phone-screw screw-br" aria-hidden="true" />
      <div className="phone-paper">
        <header className="phone-heading">
          <h1 id="phone-title">Let's get in touch.</h1>
          <p>Fresh ideas. Open lines.</p>
        </header>
        <form action={contactEndpoint || undefined} method="POST" onSubmit={handleSubmit} aria-busy={state === 'sending'}>
          <fieldset disabled={state === 'sending'}>
            <legend className="phone-sr-only">Contact Mel Langhoff</legend>
            <div className="phone-fields-row">
              <label htmlFor="contact-name">
                Your name
                <input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
              </label>
              <label htmlFor="contact-email">
                Your email
                <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
              </label>
            </div>
            <label htmlFor="contact-reason">
              Make a selection
              <select id="contact-reason" name="reason" defaultValue="" required>
                <option value="" disabled>Select an option...</option>
                {contactReasons.map(reason => <option key={reason} value={reason}>{reason}</option>)}
              </select>
            </label>
            <label htmlFor="contact-subject">
              Subject
              <input id="contact-subject" name="subject" required maxLength={150} />
            </label>
            <label htmlFor="contact-message">
              Message
              <textarea id="contact-message" name="message" rows={4} required maxLength={5000} />
            </label>
            <div className="phone-form-submit">
              {!contactEndpoint && (
                <p className="phone-offline">Online sending isn't connected yet. Please email Mel directly.</p>
              )}
              <button type="submit" disabled={!contactEndpoint || state === 'sending'}>
                {state === 'sending' ? 'Connecting…' : state === 'success' ? 'Send another message' : 'Send message'}
              </button>
            </div>
          </fieldset>
          <div className={`phone-notice phone-notice-${state}`} role="status" aria-live="polite">
            {notice}
          </div>
        </form>
        <div className="phone-email">
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  const page = useRef(null)

  useEffect(() => {
    const oldTitle = document.title
    document.title = 'Contact | Mel Langhoff'
    page.current?.scrollTo({ top: 0, behavior: 'instant' })
    return () => { document.title = oldTitle }
  }, [])

  return (
    <main className="payphone-page" ref={page}>
      <header className="phone-nav">
        <Link className="phone-machine-link" to="/">← Return to machine</Link>
        <Link className="phone-brand" to="/">Mel Langhoff</Link>
        <nav aria-label="Portfolio">
          <Link to="/about">About</Link>
          <Link to="/resume">Résumé</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/art">Art</Link>
        </nav>
      </header>

      <div className="phone-station">
        <div className="phone-scene" role="img" aria-label="An antique green rotary payphone, cream handset, and chilled lime contact soda on a warmly lit tiled soda fountain wall." />
        <ContactForm />
      </div>

      <section className="phone-details" aria-labelledby="phone-details-title">
        <div className="phone-details-copy">
          <h2 id="phone-details-title">Contact the manufacturer.</h2>
          <p>Interested in working together? Have a project in mind? Looking for someone to manage your next technical initiative, build something interesting, or engrave an unnecessarily detailed picture of your dog into a piece of glass?</p>
          <p>I'd love to hear from you. Employment opportunities, creative collaborations, technical inquiries, and unsolicited dog pictures are all welcome.</p>
        </div>
        <div className="phone-directory">
          <h3>Prefer email?</h3>
          <a className="phone-direct-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <nav aria-label="Professional profiles">
            <a href="https://github.com/mel-langhoff" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/melissalanghoff/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </section>
      <footer className="phone-footer">
        <Link to="/">← Return to machine</Link>
        <button type="button" onClick={() => page.current?.scrollTo({top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}>Back to top ↑</button>
      </footer>
    </main>
  )
}

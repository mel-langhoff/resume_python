import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import workshop from '../assets/backroom/workshop.webp'
import accessSound from '../assets/backroom/coin-access.mp3'
import '../styles/BackroomEntrance.css'

const ACCESS_MS = 2700

// The Foley clip plays only on a deliberate click, if sound is enabled.

export default function BackroomEntrance({ compact = false, disabled = false, soundEnabled = true }) {
  const navigate = useNavigate()
  const [entry, setEntry] = useState(null)
  const [credited, setCredited] = useState(false)
  const slot = useRef(null)
  const button = useRef(null)
  const dialog = useRef(null)
  const audio = useRef(null)
  const busy = useRef(false)

  useEffect(() => {
    if (!entry) return
    const node = dialog.current
    try { node.showModal() } catch {
      audio.current?.pause()
      audio.current = null
      busy.current = false
      navigate('/backroom')
      return
    }
    const creditTimer = setTimeout(() => setCredited(true), 880)
    const timer = setTimeout(() => navigate('/backroom', { state: { backroomEntrance: true } }), ACCESS_MS)
    return () => {
      clearTimeout(timer)
      clearTimeout(creditTimer)
      if (node.open) node.close()
      audio.current?.pause()
      audio.current = null
      busy.current = false
    }
  }, [entry, navigate])

  function enter() {
    if (disabled || busy.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate('/backroom')
      return
    }
    busy.current = true
    setCredited(false)
    const rect = slot.current.getBoundingClientRect()
    const preload = new Image()
    preload.src = workshop
    if (soundEnabled && accessSound) {
      try {
        audio.current = new Audio(accessSound)
        audio.current.volume = 0.65
        audio.current.play().catch(() => {})
      } catch { /* Audio is optional. */ }
    }
    setEntry({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, diameter: Math.max(26, rect.width * 0.94) })
  }

  function cancel(event) {
    event?.preventDefault()
    setEntry(null)
    requestAnimationFrame(() => button.current?.focus())
  }

  return (
    <>
      <button
        type="button"
        className={`br-coin-mechanism ${compact ? 'br-coin-compact' : 'br-coin-photo'}`}
        ref={button}
        aria-label="Enter the Backroom: code Schnibbles. Free play."
        title="Enter the Backroom — free play"
        disabled={disabled || Boolean(entry)}
        onClick={enter}
      >
        <span className="br-slot-target" ref={slot} aria-hidden="true" />
        <span className="br-coin-screen">
          <strong>{credited && entry ? 'ACCESS' : 'BACKROOM'}</strong>
          <small>{entry ? credited ? 'GRANTED' : 'INSERT COIN' : 'CODE SCHNIBBLES'}</small>
        </span>
        <span className="br-credit-screen" aria-hidden="true">{entry ? credited ? 'ACCEPTED' : 'WAIT' : 'FREE PLAY'}</span>
      </button>
      {entry && createPortal(
        <dialog ref={dialog} className="br-entry-dialog" onCancel={cancel} aria-label="Entering the Backroom">
          <span role="status" className="br-sr-only">Coin accepted. Opening the Backroom.</span>
          <div className="br-entry-coin" aria-hidden="true" style={{
            '--coin-x': `${entry.x}px`, '--coin-y': `${entry.y}px`, '--coin-size': `${entry.diameter}px`,
          }}><span>25<small>¢</small></span></div>
          <div className="br-entry-dim" aria-hidden="true" />
          <div className="br-entry-shutter br-entry-left" aria-hidden="true" />
          <div className="br-entry-shutter br-entry-right" aria-hidden="true" />
          <div className="br-entry-message" aria-hidden="true">
            <span>COIN ACCEPTED</span>
            <strong>ACCESS GRANTED</strong>
            <span>THE BACKROOM</span>
          </div>
          <button autoFocus className="br-entry-cancel" onClick={cancel}>Cancel <span>Esc</span></button>
        </dialog>, document.body
      )}
    </>
  )
}

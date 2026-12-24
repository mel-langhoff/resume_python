import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useNavigate } from 'react-router-dom'

import machine from '../assets/machine/vending_machine.webp'
import { bottles } from '../data/bottles'
import { playVendingSound } from '../utils/vendingSound'

import SodaBottle from './SodaBottle'
import DispenserDoor from './DispenserDoor'

import '../styles/VendingMachine.css'

const mobileQuery = '(max-width: 850px), (max-aspect-ratio: 1/1)'
const soundKey = 'mel-portfolio-vending-sound'
const mobileSources = [...new Set(bottles.map(bottle => bottle.image))]
const desktopSources = [...new Set([machine, ...mobileSources])]
const warmImages = new Set()

function readSoundPreference() {
  try {
    return localStorage.getItem(soundKey) !== 'off'
  } catch {
    return true
  }
}

function useMachineAssets(mobile) {
  const sources = mobile ? mobileSources : desktopSources
  const [settled, setSettled] = useState(() => new Set(warmImages))

  useEffect(() => {
    let cancelled = false
    let completed = false
    const pending = sources.filter(src => !warmImages.has(src))

    function finish() {
      if (cancelled || completed) return
      completed = true
      clearTimeout(timeout)
      setSettled(previous => new Set([...previous, ...sources]))
    }

    // Fail open if a network request stalls or an image cannot load.
    const timeout = setTimeout(finish, 8000)

    Promise.all(pending.map(src => new Promise(resolve => {
      const img = new Image()
      img.onload = async () => {
        try {
          await img.decode?.()
          warmImages.add(src)
        } catch {
          // The browser may still display the image even if decode rejects.
        }
        resolve()
      }
      img.onerror = resolve
      img.src = src
    }))).then(finish)

    return () => {
      cancelled = true
      clearTimeout(timeout)
    }
  }, [sources])

  return sources.every(src => settled.has(src))
}

function BottleCapLoader() {
  return (
    <div className="vending-viewport vending-loading-screen">
      <div className="vending-loader" role="status">
        <div className="vending-cap" aria-hidden="true">
          <span>ML</span>
        </div>
        <p>Loading the machine…</p>
      </div>
    </div>
  )
}

function SoundToggle({ enabled, onToggle, disabled = false }) {
  return (
    <button
      className="vending-sound-toggle"
      type="button"
      aria-label="Vending machine sound"
      aria-pressed={enabled}
      disabled={disabled}
      onClick={onToggle}
    >
      <span className="vending-sound-light" aria-hidden="true" />
      <span>Sound {enabled ? 'on' : 'off'}</span>
    </button>
  )
}

const labels = {
  about: 'About',
  resume: 'Résumé',
  projects: 'Projects',
  art: 'Art',
  special: 'Understudy',
  contact: 'Contact',
  github: 'GitHub',
  linkedin: 'LinkedIn',
}

function isMobileViewport() {
  return typeof window !== 'undefined' && window.matchMedia(mobileQuery).matches
}

function isExternal(bottle) {
  return bottle.url.startsWith('https://')
}

function getMobileTrajectory(button, compartment) {
  const image = button.querySelector('img')
  const start = (image || button).getBoundingClientRect()
  const door = compartment?.getBoundingClientRect()
  const centerX = window.innerWidth / 2
  const centerY = window.innerHeight / 2
  const endScale = Math.min(
    3.1,
    (window.innerWidth * 0.82) / Math.max(start.width, 1),
    (window.innerHeight * 0.65) / Math.max(start.height, 1)
  )
  return {
    x: start.left + start.width / 2,
    y: start.top + start.height / 2,
    width: start.width,
    height: start.height,
    doorX: door ? door.left + door.width / 2 : centerX,
    doorY: Math.min(window.innerHeight - 36, door ? door.top + door.height / 2 : window.innerHeight - 36),
    centerX,
    centerY,
    endScale: Math.max(0.5, endScale),
  }
}

function MobileMachine({ selected, onSelect, compartment, soundEnabled, onToggleSound }) {
  return (
    <section className="mobile-cabinet" aria-label="Portfolio vending machine">
      <header className="mobile-cabinet-header">
        <div className="mobile-cabinet-name">Mel Langhoff</div>
        <div className="mobile-cabinet-controls">
          <p>Make a selection.</p>
          <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} />
        </div>
      </header>
      <div className="mobile-vending-glass">
        <div className="mobile-vending-shelf">
          {bottles.map(bottle => (
            <button
              type="button"
              key={bottle.id}
              className={`mobile-soda-button ${selected?.id === bottle.id ? 'mobile-soda-selected' : ''}`}
              onClick={event => onSelect(bottle, event.currentTarget)}
              disabled={Boolean(selected)}
              aria-label={`Select ${labels[bottle.id] || bottle.id}${isExternal(bottle) ? ' (opens a new tab)' : ''}`}
            >
              <span className="mobile-soda-image">
                <img src={bottle.image} alt="" draggable={false} />
              </span>
              <span className="mobile-soda-label">{labels[bottle.id] || bottle.id}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mobile-dispenser" ref={compartment} aria-hidden="true">
        <span className="mobile-dispenser-inner" />
        <motion.div
          className="mobile-dispenser-flap"
          initial={false}
          animate={{ rotateX: selected ? -76 : 0 }}
          transition={{ duration: 0.45, delay: selected ? 0.85 : 0 }}
        >
          PUSH
        </motion.div>
      </div>
    </section>
  )
}

export default function VendingMachine() {
  const [selected, setSelected] = useState(null)
  const [mobile, setMobile] = useState(isMobileViewport)
  const [soundEnabled, setSoundEnabled] = useState(readSoundPreference)
  const assetsReady = useMachineAssets(mobile)
  const [externalFallback, setExternalFallback] = useState(null)
  const navigate = useNavigate()
  const reducedMotion = useReducedMotion()
  const compartment = useRef(null)
  const timer = useRef(null)
  const busy = useRef(false)
  const fallbackLink = useRef(null)
  const lastButton = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(soundKey, soundEnabled ? 'on' : 'off')
    } catch {
      // The toggle still works for the current visit if storage is unavailable.
    }
  }, [soundEnabled])

  function toggleSound() {
    setSoundEnabled(previous => !previous)
  }

  useEffect(() => {
    const query = window.matchMedia(mobileQuery)
    function handleResize(event) {
      clearTimeout(timer.current)
      timer.current = null
      busy.current = false
      setSelected(null)
      setExternalFallback(null)
      setMobile(event.matches)
    }
    query.addEventListener('change', handleResize)
    return () => {
      query.removeEventListener('change', handleResize)
      clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    if (externalFallback) fallbackLink.current?.focus()
  }, [externalFallback])

  function closeFallback() {
    setExternalFallback(null)
    requestAnimationFrame(() => lastButton.current?.focus())
  }

  function handleFallbackKey(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeFallback()
    }
    if (event.key === 'Tab') {
      const controls = event.currentTarget.querySelectorAll('a, button')
      if (event.shiftKey && document.activeElement === controls[0]) {
        event.preventDefault()
        controls[controls.length - 1].focus()
      } else if (!event.shiftKey && document.activeElement === controls[controls.length - 1]) {
        event.preventDefault()
        controls[0].focus()
      }
    }
  }

  function finishBottle(bottle) {
    setSelected(null)
    busy.current = false

    if (isExternal(bottle)) {
      // Try opening a new tab. Delayed navigation is sometimes blocked on mobile.
      // Clear the opener before navigating to the external site.
      let tab
      try {
        tab = window.open('about:blank', '_blank')
        if (!tab) throw new Error('New tab blocked')
        tab.opener = null
        tab.location.replace(bottle.url)
      } catch {
        tab?.close()
        setExternalFallback(bottle)
      }
    } else {
      navigate(bottle.url)
    }
  }

  function handleSelect(bottle, button) {
    if (busy.current || selected || externalFallback) return

    lastButton.current = button || document.activeElement

    if (reducedMotion) {
      finishBottle(bottle)
      return
    }

    busy.current = true
    setSelected({
      ...bottle,
      impactRotation: Math.random() * 100 - 50,
      mobileTrajectory: mobile && button ? getMobileTrajectory(button, compartment.current) : null,
    })

    if (soundEnabled) {
      try {
        const playback = playVendingSound()
        playback?.catch?.(error => console.warn('Audio unavailable:', error))
      } catch (error) {
        console.warn('Audio unavailable:', error)
      }
    }
  }

  function holdAndOpen(bottle) {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      timer.current = null
      finishBottle(bottle)
    }, 1500)
  }

  const path = selected?.mobileTrajectory

  if (!assetsReady) return <BottleCapLoader />

  return (
    <div className={`vending-viewport ${mobile ? 'vending-mobile' : ''} ${selected ? 'vending-active' : ''}`}>
      {mobile ? (
        <>
          <div className="mobile-cabinet-wrap" inert={externalFallback ? true : undefined}>
            <MobileMachine selected={selected} onSelect={handleSelect} compartment={compartment} soundEnabled={soundEnabled} onToggleSound={toggleSound} />
          </div>

          {selected && path && (
            <motion.img
              key={selected.id}
              className="mobile-dispensing-bottle"
              src={selected.image}
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{ width: path.width, height: path.height }}
              initial={{ left: path.x, top: path.y, rotate: 0, scale: 1, opacity: 1 }}
              animate={{
                left: [path.x, path.x, path.doorX, path.doorX, path.doorX, path.centerX],
                top: [path.y, path.y + 40, path.doorY, path.doorY, path.doorY, path.centerY],
                rotate: [0, 12, 90, 90, 90, selected.impactRotation],
                scale: [1, 0.9, 0.4, 0.4, 0.4, path.endScale],
                opacity: [1, 0, 0, 0, 1, 1],
              }}
              transition={{ duration: 2.2, times: [0, 0.2, 0.4, 0.5, 0.65, 1], ease: 'easeInOut' }}
              onAnimationComplete={() => holdAndOpen(selected)}
            />
          )}
        </>
      ) : (
        <div className="vending-machine">
          <img src={machine} className="machine-image" alt="Pepsi vending machine" draggable={false} />

          {bottles.map(bottle => (
            <div
              key={bottle.id}
              style={{ visibility: selected?.id === bottle.id ? 'hidden' : 'visible' }}
              inert={selected || externalFallback ? true : undefined}
            >
              <SodaBottle bottle={bottle} onSelect={handleSelect} />
            </div>
          ))}

          <DispenserDoor active={Boolean(selected)} />

          {selected && (
            <motion.img
              key={selected.id}
              className="dispensing-bottle"
              src={selected.image}
              alt={selected.id}
              draggable={false}
              initial={{
                left: `${selected.x}%`,
                top: `${selected.y - 19}%`,
                rotate: 0,
                scale: 1,
                opacity: 1,
              }}
              animate={{
                left: [`${selected.x}%`, `${selected.x}%`, '50%', '50%', '50%', '50%'],
                top: [`${selected.y - 19}%`, `${selected.y - 5}%`, '90%', '90%', '90%', '50%'],
                rotate: [0, 12, 90, 90, 90, selected.impactRotation],
                scale: [1, 0.9, 0.4, 0.4, 0.4, 2.8],
                opacity: [1, 0, 0, 0, 1, 1],
              }}
              transition={{
                duration: 2.2,
                times: [0, 0.2, 0.4, 0.5, 0.65, 1],
                ease: 'easeInOut',
              }}
              onAnimationComplete={() => holdAndOpen(selected)}
            />
          )}
        </div>
      )}

      {!mobile && (
        <div className="desktop-sound-control">
          <SoundToggle enabled={soundEnabled} onToggle={toggleSound} disabled={Boolean(externalFallback)} />
        </div>
      )}

      {externalFallback && (
        <div className="vending-external-overlay" role="dialog" aria-labelledby="vending-external-title" aria-modal="true" onKeyDown={handleFallbackKey}>
          <div className="vending-external-card">
            <h2 id="vending-external-title">{labels[externalFallback.id] || externalFallback.id}</h2>
            <p>Ready to open in a new tab.</p>
            <a href={externalFallback.url} target="_blank" rel="noopener noreferrer" onClick={closeFallback} ref={fallbackLink}>
              Open {labels[externalFallback.id] || externalFallback.id} ↗
            </a>
            <button type="button" onClick={closeFallback}>Back to machine</button>
          </div>
        </div>
      )}
    </div>
  )
}

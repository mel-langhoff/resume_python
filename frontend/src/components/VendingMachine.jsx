import { BACKROOM_ENABLED } from '../features'
import BackroomEntrance from './BackroomEntrance'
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

// All desktop measurements are in the original 16:9 photo coordinates.
const dropBoundary = 76.3
const doorBox = { left: 40.3, top: 85, width: 19.4, height: 11 }

function getMobileTrajectory(button, compartment) {
  const image = button.querySelector('img')
  const start = (image || button).getBoundingClientRect()
  const shelf = image?.parentElement?.getBoundingClientRect()
  const door = compartment?.getBoundingClientRect()
  const centerX = window.innerWidth / 2
  const centerY = window.innerHeight / 2
  const doorX = door ? door.left + door.width / 2 : centerX
  const doorY = door ? door.top + door.height / 2 : centerY
  const endScale = Math.min(
    3.1,
    (window.innerWidth * 0.82) / Math.max(start.width, 1),
    (window.innerHeight * 0.65) / Math.max(start.height, 1)
  )
  // The bottle has rotated 90 degrees: its former height becomes its width.
  const doorScale = Math.min(
    0.65,
    (door?.width || 200) * 0.78 / Math.max(start.height, 1),
    (door?.height || 55) * 0.66 / Math.max(start.width, 1)
  )
  return {
    x: start.left + start.width / 2,
    y: start.top + start.height / 2,
    width: start.width,
    height: start.height,
    shelfY: shelf?.bottom ?? start.bottom,
    doorX,
    doorY,
    doorScale,
    doorTop: door?.top ?? doorY - 25,
    doorBottom: door?.bottom ?? doorY + 25,
    doorLeft: door?.left ?? doorX - 100,
    doorRight: door?.right ?? doorX + 100,
    centerX,
    centerY,
    endScale: Math.max(0.5, endScale),
  }
}

// Three physical stages. The first two use stationary clipping masks, not
// animated opacity. The last begins with exactly the same pose as stage two.
function DispensingBottle({ bottle, onComplete, imageRef }) {
  const [stage, setStage] = useState('drop')
  const p = bottle.mobileTrajectory
  const mobile = Boolean(p)
  const prefix = mobile ? 'mobile-dispensing-bottle' : 'dispensing-bottle'
  const v = n => mobile ? n : `${n}%`
  const x = p?.x ?? bottle.x
  const y = p?.y ?? bottle.y - 19
  const boundary = p?.shelfY ?? dropBoundary
  const height = p?.height ?? 38
  const doorX = p?.doorX ?? doorBox.left + doorBox.width / 2
  const doorY = p?.doorY ?? doorBox.top + doorBox.height / 2
  const doorScale = p?.doorScale ?? 0.4
  const bounce = mobile ? 3 : 0.65
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 0
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 0
  const px = n => `${Math.max(0, n)}px`
  const dropClip = mobile
    ? `inset(0 0 ${px(viewportHeight - boundary)} 0)`
    : `inset(0 0 ${100 - dropBoundary}% 0)`
  const doorClip = mobile
    ? `inset(${px(p.doorTop + 3)} ${px(viewportWidth - p.doorRight + 3)} ${px(viewportHeight - p.doorBottom + 3)} ${px(p.doorLeft + 3)})`
    : `inset(${doorBox.top}% ${100 - doorBox.left - doorBox.width}% ${100 - doorBox.top - doorBox.height}% ${doorBox.left}%)`

  let initial, animate, transition, clip, next
  if (stage === 'drop') {
    clip = dropClip
    initial = { left: v(x), top: v(y), rotate: 0, scale: 1 }
    animate = {
      left: v(x),
      // Get the entire bottle, including its cap, behind the shelf.
      top: [v(y), v(y - height * 0.025), v(boundary + height * 0.6)],
      rotate: [0, -3, 7],
      scale: 1,
    }
    transition = { duration: 0.86, times: [0, 0.17, 1], ease: ['easeOut', 'easeIn'] }
    next = () => setStage('chute')
  } else if (stage === 'chute') {
    clip = doorClip
    const entry = (p?.doorTop ?? doorBox.top) - (p?.width ?? 20) * doorScale * 0.65 - (mobile ? 4 : 1)
    initial = { left: v(doorX), top: v(entry), rotate: 90, scale: doorScale }
    animate = {
      left: v(doorX),
      top: [v(entry), v(entry), v(doorY + bounce), v(doorY)],
      rotate: [90, 90, 94, 90],
      scale: doorScale,
    }
    transition = { duration: 0.65, times: [0, 0.34, 0.83, 1], ease: ['linear', 'easeIn', 'easeOut'] }
    next = () => setStage('emerge')
  } else {
    initial = { left: v(doorX), top: v(doorY), rotate: 90, scale: doorScale }
    animate = {
      left: v(p?.centerX ?? 50),
      top: v(p?.centerY ?? 50),
      rotate: bottle.impactRotation,
      scale: p?.endScale ?? 2.8,
    }
    transition = { duration: 0.69, ease: 'easeInOut' }
    next = onComplete
  }

  return (
    <div
      className={`dispense-layer ${mobile ? 'dispense-layer-mobile' : ''}`}
      style={{ clipPath: clip ?? 'none' }}
      aria-hidden="true"
    >
      <motion.img
        key={stage}
        ref={imageRef}
        className={prefix}
        src={bottle.image}
        alt=""
        draggable={false}
        style={mobile ? { width: p.width, height: p.height } : undefined}
        initial={initial}
        animate={animate}
        transition={transition}
        onAnimationComplete={next}
      />
    </div>
  )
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
      {BACKROOM_ENABLED && <BackroomEntrance compact disabled={Boolean(selected)} soundEnabled={soundEnabled} />}
      <div className="mobile-dispenser" ref={compartment} aria-hidden="true">
        <span className="mobile-dispenser-inner" />
        <motion.div
          className="mobile-dispenser-flap"
          initial={false}
          animate={{ rotateX: selected ? [0, 0, -85, -85, 0] : 0 }}
          transition={{ duration: selected ? 2.2 : 0.2, times: selected ? [0, 0.35, 0.5, 0.8, 1] : undefined }}
        >
          PUSH
        </motion.div>
      </div>
    </section>
  )
}

export default function VendingMachine({ onBottleNavigate }) {
  const [selected, setSelected] = useState(null)
  const [mobile, setMobile] = useState(isMobileViewport)
  const [soundEnabled, setSoundEnabled] = useState(readSoundPreference)
  const assetsReady = useMachineAssets(mobile)
  const [externalFallback, setExternalFallback] = useState(null)
  const navigate = useNavigate()
  const reducedMotion = useReducedMotion()
  const compartment = useRef(null)
  const animatedBottle = useRef(null)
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
    function cancelMobileMotion() {
      if (query.matches && busy.current) {
        clearTimeout(timer.current)
        timer.current = null
        busy.current = false
        setSelected(null)
      }
    }
    query.addEventListener('change', handleResize)
    window.addEventListener('resize', cancelMobileMotion)
    return () => {
      query.removeEventListener('change', handleResize)
      window.removeEventListener('resize', cancelMobileMotion)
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
    if (mobile && compartment.current) {
      // Short screens may need to reveal the actual collection door first.
      const door = compartment.current.getBoundingClientRect()
      if (door.bottom > window.innerHeight || door.top < 0) {
        compartment.current.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
    }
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
      // Keep the final bottle on screen; hand its exact pose to App before
      // navigating. Do not clear selected on the internal route handoff.
      const image = animatedBottle.current
      if (!isExternal(bottle) && onBottleNavigate && image) {
        const rect = image.getBoundingClientRect()
        onBottleNavigate(bottle, {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          width: image.offsetWidth,
          height: image.offsetHeight,
          scale: bottle.mobileTrajectory?.endScale ?? 2.8,
          rotate: bottle.impactRotation,
          mobile: Boolean(bottle.mobileTrajectory),
        })
        return
      }
      finishBottle(bottle)
    }, isExternal(bottle) ? 1500 : 500)
  }

  if (!assetsReady) return <BottleCapLoader />

  return (
    <div className={`vending-viewport ${mobile ? 'vending-mobile' : ''} ${selected ? 'vending-active' : ''}`}>
      {mobile ? (
        <>
          <div className="mobile-cabinet-wrap" inert={externalFallback ? true : undefined}>
            <MobileMachine selected={selected} onSelect={handleSelect} compartment={compartment} soundEnabled={soundEnabled} onToggleSound={toggleSound} />
          </div>

          {selected && selected.mobileTrajectory && (
            <DispensingBottle key={selected.id} bottle={selected} imageRef={animatedBottle} onComplete={() => holdAndOpen(selected)} />
          )}
        </>
      ) : (
        <div className="vending-machine">
          <img src={machine} className="machine-image" alt="Pepsi vending machine" draggable={false} />
          {BACKROOM_ENABLED && <BackroomEntrance disabled={Boolean(selected || externalFallback)} soundEnabled={soundEnabled} />}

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
            <DispensingBottle key={selected.id} bottle={selected} imageRef={animatedBottle} onComplete={() => holdAndOpen(selected)} />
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

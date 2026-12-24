import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const TAU = Math.PI * 2
const quarter = TAU / 4
const mod = (n, d) => ((n % d) + d) % d
const faceAngle = index => -(index + 0.5) * quarter
const closestAngle = (from, to) => from + mod(to - from + Math.PI, TAU) - Math.PI
const nearestFace = angle => mod(Math.round(-angle / quarter - 0.5), 4)

function makeLabel() {
  const canvas = document.createElement('canvas')
  canvas.width = 4096
  canvas.height = 1024
  const c = canvas.getContext('2d')
  const faces = [
    { bg: '#9e142c', ink: '#fff4d7', heading: ['MEL', 'LANGHOFF'], small: 'ORIGINAL BLEND', footer: 'ARTIST · DEVELOPER · TECHNICAL PM' },
    { bg: '#fff1d0', ink: '#8d1729', heading: ['INGREDIENTS'], small: 'LANGUAGE MEETS LOGIC', lines: ['PYTHON / FLASK', 'REACT / JAVASCRIPT', 'RUBY ON RAILS', 'ENGLISH / ESPAÑOL'], footer: 'CURIOUS BY NATURE' },
    { bg: '#fff1d0', ink: '#282018', heading: ['EXPERIENCE'], small: 'PROFESSIONAL FACTS', lines: ['TECHNICAL PROJECTS', 'SOFTWARE DELIVERY', 'ENTERPRISE SYSTEMS', 'INTERNATIONAL TEAMS'], footer: 'MADE WITH PURPOSE' },
    { bg: '#9e142c', ink: '#fff4d7', heading: ['BEHIND', 'THE LABEL'], small: 'A COLORADO ORIGINAL', lines: ['GLASS ENGRAVING', 'PYROGRAPHY', 'ROCKY MOUNTAINS'], footer: 'ALWAYS MAKING SOMETHING' }
  ]
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  faces.forEach((f, i) => {
    const x = i * 1024, mid = x + 512
    c.fillStyle = f.bg
    c.fillRect(x, 0, 1024, 1024)
    c.strokeStyle = f.ink
    c.lineWidth = 6
    c.strokeRect(x + 25, 25, 974, 974)
    c.lineWidth = 2
    c.strokeRect(x + 40, 40, 944, 944)
    c.fillStyle = f.ink
    c.font = 'bold 43px Arial'
    c.fillText(f.small, mid, 108)
    c.fillRect(x + 150, 145, 724, 5)
    const two = f.heading.length > 1
    c.font = two ? 'italic bold 130px Georgia' : 'bold 94px Georgia'
    f.heading.forEach((line, j) => c.fillText(line, mid, two ? 280 + j * 140 : 252, 845))
    if (f.lines) {
      c.font = 'bold 46px Arial'
      f.lines.forEach((line, j) => {
        const y = (two ? 575 : 435) + j * 87
        c.fillText(line, mid, y, 800)
        if (!two) c.fillRect(x + 170, y + 43, 684, 2)
      })
    } else {
      c.font = 'italic bold 63px Georgia'
      c.fillText('Cherry Blend', mid, 615)
      c.font = 'bold 42px Arial'
      c.fillText('NEVER FROM CONCENTRATE', mid, 710)
    }
    c.fillRect(x + 150, 880, 724, 5)
    c.font = 'bold 31px Arial'
    c.fillText(f.footer, mid, 935, 860)
  })
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function buildBottle(group) {
  const lathe = (profile, material) => {
    const geometry = new THREE.LatheGeometry(
      profile.map(([r,y]) => new THREE.Vector2(r,y)), 96
    )
    const mesh = new THREE.Mesh(geometry, material)
    group.add(mesh)
    return mesh
  }

  // The profile is a 2D cross-section revolved around the vertical axis.
  // This creates a genuinely three-dimensional glass bottle.
  const profile = [
    [0,0.025],[0.32,0.025],[0.48,0.055],[0.55,0.12],
    [0.575,0.22],[0.545,0.38],[0.52,0.66],[0.53,0.84],
    [0.56,1.03],[0.56,2.02],[0.55,2.14],[0.525,2.30],
    [0.48,2.46],[0.40,2.61],[0.29,2.76],[0.22,2.91],
    [0.19,3.10],[0.19,3.40],[0.23,3.43],[0.24,3.50],
    [0.22,3.57],[0.17,3.57],[0.16,3.45],[0,3.45]
  ]
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x9b172c, metalness: 0.16, roughness: 0.15,
    clearcoat: 1, clearcoatRoughness: 0.07,
    transmission: 0.11, thickness: 0.13, ior: 1.46,
    envMapIntensity: 0.95
  })
  lathe(profile, glass)
  const liquid = new THREE.MeshStandardMaterial({
    color: 0x7a0e23, roughness: 0.25, metalness: 0.03
  })
  lathe(profile.filter(p => p[1] <= 3.10)
    .map(([r,y]) => [r * 0.955, y * 0.995])
    .concat([[0.17,3.10],[0,3.10]]), liquid)

  const labelTexture = makeLabel()
  const label = new THREE.MeshBasicMaterial({
    // Printed ink retains its contrast under the bright glass lights.
    map: labelTexture, toneMapped: false
  })
  lathe([[0.566,1.025],[0.566,2.035]], label)

  const metal = new THREE.MeshStandardMaterial({
    color: 0x9b1830, metalness: 0.72, roughness: 0.3
  })
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.246,0.255,0.15,96),metal)
  cap.position.y = 3.58
  group.add(cap)
  // Crown-cap crimping: small, evenly spaced metal ridges.
  const ridgeGeo = new THREE.BoxGeometry(0.023,0.115,0.034)
  for (let i=0;i<32;i++) {
    const a = TAU*i/32
    const ridge = new THREE.Mesh(ridgeGeo,metal)
    ridge.position.set(Math.sin(a)*0.248,3.55,Math.cos(a)*0.248)
    ridge.rotation.y = a
    group.add(ridge)
  }
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.237,0.014,10,96),metal
  )
  rim.rotation.x = Math.PI/2
  rim.position.y = 3.66
  group.add(rim)

  const haloMat = new THREE.MeshPhysicalMaterial({
    color:0xc74450,roughness:0.12,metalness:0.12,clearcoat:1
  })
  for (const [radius,y] of [[0.54,0.18],[0.533,0.58],[0.522,2.31],[0.193,3.33]]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius,0.013,10,96),haloMat)
    ring.rotation.x = Math.PI/2
    ring.position.y = y
    group.add(ring)
  }
  return labelTexture
}

export default function CherryBottle({ active, onChange }) {
  const host = useRef(null)
  const runtime = useRef(null)
  const callback = useRef(onChange)
  const activeRef = useRef(active)
  const [unavailable,setUnavailable] = useState(false)

  // Keep latest callbacks available without rebuilding the WebGL scene.
  useEffect(() => { callback.current = onChange }, [onChange])
  useEffect(() => {
    activeRef.current = active
    if (runtime.current && !runtime.current.dragging) {
      const r = runtime.current
      r.target = closestAngle(r.angle,faceAngle(active))
    }
  }, [active])

  useEffect(() => {
    const container = host.current
    if (!container) return
    let renderer, observer, frame, scene, pmrem, envTarget, room
    let cleanupPointer = () => {}
    let disposed = false

    function dispose() {
      if (disposed) return
      disposed = true
      if (frame) cancelAnimationFrame(frame)
      observer?.disconnect()
      cleanupPointer()
      if (scene) {
        const geometries = new Set(), materials = new Set(), textures = new Set()
        scene.traverse(o => {
          if (o.geometry) geometries.add(o.geometry)
          if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => materials.add(m))
        })
        materials.forEach(m => {
          for (const value of Object.values(m)) if (value?.isTexture) textures.add(value)
          m.dispose()
        })
        textures.forEach(t => t.dispose())
        geometries.forEach(g => g.dispose())
      }
      room?.dispose?.()
      envTarget?.dispose()
      pmrem?.dispose()
      renderer?.dispose()
      renderer?.domElement.remove()
      runtime.current = null
    }

    try {
      renderer = new THREE.WebGLRenderer({ antialias:true,alpha:true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setClearColor(0x000000,0)
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 0.85
      const canvas = renderer.domElement
      canvas.setAttribute('aria-hidden','true')
      container.appendChild(canvas)

      scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(37,1,0.1,100)
      camera.position.set(0,2.05,6.3)
      camera.lookAt(0,1.83,0)

      pmrem = new THREE.PMREMGenerator(renderer)
      room = new RoomEnvironment()
      envTarget = pmrem.fromScene(room,0.04)
      scene.environment = envTarget.texture
      scene.add(new THREE.HemisphereLight(0xfff4dd,0x69202b,1.3))
      const key = new THREE.DirectionalLight(0xfff2db,2.5)
      key.position.set(-3,4,4)
      scene.add(key)
      const rim = new THREE.DirectionalLight(0xffa4ac,1.8)
      rim.position.set(3,4,-3)
      scene.add(rim)

      const bottle = new THREE.Group()
      bottle.scale.set(1.2, 1, 1.2)
      scene.add(bottle)
      const texture = buildBottle(bottle)
      texture.anisotropy = Math.min(8,renderer.capabilities.getMaxAnisotropy())

      const r = {
        angle:faceAngle(activeRef.current),
        target:faceAngle(activeRef.current),
        dragging:false, lastX:0, pointerId:null, dirty:true
      }
      runtime.current = r
      bottle.rotation.y = r.angle
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      function render() {
        if (disposed) return
        const previous = r.angle
        r.angle = motion.matches ? r.target : r.angle + (r.target-r.angle)*0.14
        if (Math.abs(r.target-r.angle)<0.0001) r.angle=r.target
        bottle.rotation.y = r.angle
        if (r.dirty || r.angle !== previous) {
          renderer.render(scene,camera)
          r.dirty = false
        }
        frame = requestAnimationFrame(render)
      }
      function resize() {
        const w = container.clientWidth, h = container.clientHeight
        if (!w || !h) return
        camera.aspect = w/h
        // Keep the object fully in view when the viewport is narrow.
        camera.position.z = Math.max(6.3, 2.8 / camera.aspect)
        camera.updateProjectionMatrix()
        renderer.setSize(w,h,false)
        r.dirty = true
      }
      observer = new ResizeObserver(resize)
      observer.observe(container)
      resize()

      const down = e => {
        if (r.dragging) return
        if (e.button !== 0 && e.pointerType === 'mouse') return
        r.dragging = true
        r.pointerId = e.pointerId
        r.lastX = e.clientX
        r.target = r.angle
        canvas.setPointerCapture(e.pointerId)
        container.classList.add('is-dragging')
      }
      const move = e => {
        if (!r.dragging || e.pointerId !== r.pointerId) return
        r.target += (e.clientX-r.lastX) * 0.012
        r.lastX = e.clientX
      }
      const up = e => {
        if (!r.dragging || e.pointerId !== r.pointerId) return
        r.dragging = false
        r.pointerId = null
        container.classList.remove('is-dragging')
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
        const next = nearestFace(r.target)
        r.target = closestAngle(r.angle,faceAngle(next))
        callback.current(next)
      }
      const lost = e => { e.preventDefault(); dispose(); setUnavailable(true) }
      canvas.addEventListener('pointerdown',down)
      canvas.addEventListener('pointermove',move)
      canvas.addEventListener('pointerup',up)
      canvas.addEventListener('pointercancel',up)
      canvas.addEventListener('lostpointercapture',up)
      canvas.addEventListener('webglcontextlost',lost)
      cleanupPointer = () => {
        canvas.removeEventListener('pointerdown',down)
        canvas.removeEventListener('pointermove',move)
        canvas.removeEventListener('pointerup',up)
        canvas.removeEventListener('pointercancel',up)
        canvas.removeEventListener('lostpointercapture',up)
        canvas.removeEventListener('webglcontextlost',lost)
      }
      render()
    } catch (error) {
      console.warn('3D bottle unavailable:',error)
      dispose()
      setUnavailable(true)
    }
    return dispose
  }, [])

  return (
    <div className="cherry-bottle-stage">
      <div ref={host} className="cherry-canvas" />
      {unavailable && (
        <div className="cherry-fallback">
          <img src={new URL('../assets/bottles/about.webp', import.meta.url).href} alt="Original cherry About bottle" />
          <p>3D preview unavailable. All label sections remain readable.</p>
        </div>
      )}
    </div>
  )
}

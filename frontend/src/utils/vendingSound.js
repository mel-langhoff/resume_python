export function playVendingSound() {
  const AudioContext =
    window.AudioContext || window.webkitAudioContext

  if (!AudioContext) return

  const ctx = new AudioContext()

  function mechanicalNoise(delay, duration, frequency, volume) {
    const length = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1
    }

    const source = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()

    source.buffer = buffer

    filter.type = 'lowpass'
    filter.frequency.value = frequency

    const start = ctx.currentTime + delay

    gain.gain.setValueAtTime(volume, start)
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      start + duration
    )

    source.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    source.start(start)
    source.stop(start + duration)
  }

  mechanicalNoise(0, 0.12, 1800, 0.2)
  mechanicalNoise(0.15, 0.55, 450, 0.12)
  mechanicalNoise(0.75, 0.18, 250, 0.4)
  mechanicalNoise(1.05, 0.25, 1200, 0.2)
  mechanicalNoise(1.8, 0.15, 700, 0.15)

 // Heavy cinematic impact
mechanicalNoise(2.2, 0.35, 150, 0.55)
mechanicalNoise(2.2, 0.08, 2500, 0.25)

const impact = ctx.createOscillator()
const impactGain = ctx.createGain()
const start = ctx.currentTime + 2.2

impact.type = 'sine'

impact.frequency.setValueAtTime(95, start)
impact.frequency.exponentialRampToValueAtTime(
  30,
  start + 0.3
)

impactGain.gain.setValueAtTime(0.4, start)
impactGain.gain.exponentialRampToValueAtTime(
  0.001,
  start + 0.35
)

impact.connect(impactGain)
impactGain.connect(ctx.destination)

impact.start(start)
impact.stop(start + 0.35)

setTimeout(() => ctx.close(), 3000)
}


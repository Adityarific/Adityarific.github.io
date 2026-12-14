// Small WebAudio engine: a quiet lo-fi background loop plus four selectable generated tracks.
// Everything is synthesised in the browser, so there are no audio files to host.

type Eng = { A: AudioContext; m: GainNode; bus: GainNode; amb: GainNode; trg: GainNode; noise: AudioBuffer }
type Step = (n: number, t: number, d: AudioNode) => void
type TrackDef = { name: string; sub: string; bpm: number; color: string; init?: (d: AudioNode) => void; step: Step }

let U: Eng | null = null
let current = -1
let trT0 = 0
let trTm: ReturnType<typeof setInterval> | null = null
let ambTm: ReturnType<typeof setInterval> | null = null
let trNodes: AudioBufferSourceNode[] = []

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12)
const PR = [[57, 60, 64, 67], [50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59]]

function eng(): Eng {
  if (U) return U
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  const A = new Ctor()
  const m = A.createGain()
  m.gain.value = 0.9
  m.connect(A.destination)
  const len = A.sampleRate * 2.5
  const ir = A.createBuffer(2, len, A.sampleRate)
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5)
  }
  const cv = A.createConvolver()
  cv.buffer = ir
  const wet = A.createGain()
  wet.gain.value = 0.5
  cv.connect(wet)
  wet.connect(m)
  const bus = A.createGain()
  bus.connect(m)
  bus.connect(cv)
  const amb = A.createGain()
  amb.gain.value = 0
  amb.connect(bus)
  const trg = A.createGain()
  trg.gain.value = 0
  trg.connect(bus)
  const noise = A.createBuffer(1, A.sampleRate, A.sampleRate)
  const nd = noise.getChannelData(0)
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1
  U = { A, m, bus, amb, trg, noise }
  return U
}

function nt(f: number, t: number, d: number, type: OscillatorType, v: number, dst: AudioNode) {
  const A = U!.A
  const o = A.createOscillator()
  const g = A.createGain()
  o.type = type
  o.frequency.value = f
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(v, t + Math.min(0.03, d / 4))
  g.gain.exponentialRampToValueAtTime(0.0001, t + d)
  o.connect(g)
  g.connect(dst)
  o.start(t)
  o.stop(t + d + 0.05)
}

function nz(t: number, d: number, v: number, fq: number, dst: AudioNode, bandpass = false) {
  const A = U!.A
  const s = A.createBufferSource()
  const g = A.createGain()
  const f = A.createBiquadFilter()
  s.buffer = U!.noise
  f.type = bandpass ? 'bandpass' : 'highpass'
  f.frequency.value = fq
  g.gain.setValueAtTime(v, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + d)
  s.connect(f)
  f.connect(g)
  g.connect(dst)
  s.start(t)
  s.stop(t + d + 0.02)
}

function kick(t: number, dst: AudioNode) {
  const A = U!.A
  const o = A.createOscillator()
  const g = A.createGain()
  o.frequency.setValueAtTime(130, t)
  o.frequency.exponentialRampToValueAtTime(42, t + 0.12)
  g.gain.setValueAtTime(0.45, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25)
  o.connect(g)
  g.connect(dst)
  o.start(t)
  o.stop(t + 0.3)
}

const TRACKS: TrackDef[] = [
  {
    name: 'Lo-fi Chill', sub: 'Generated · 84 BPM', bpm: 84, color: '#7b5cff',
    step(n, t, d) {
      const s = n % 16, b = PR[(n >> 4) % 4]
      if (s === 0) b.forEach((m) => nt(hz(m), t, 3, 'triangle', 0.05, d))
      if (s === 0 || s === 10) kick(t, d)
      if (s === 4 || s === 12) nz(t, 0.12, 0.12, 1200, d, true)
      if (s % 2 === 0) nz(t, 0.03, 0.03 + Math.random() * 0.03, 7000, d)
      if (s === 0 || s === 8) nt(hz(b[0] - 12), t, 0.7, 'sine', 0.16, d)
      if (s % 4 === 2 && Math.random() < 0.4) nt(hz(b[Math.floor(Math.random() * 4)] + 12), t, 1.2, 'triangle', 0.04, d)
    },
  },
  {
    name: 'Calm Piano', sub: 'Generated · 64 BPM', bpm: 64, color: '#3fa7ff',
    step(n, t, d) {
      const s = n % 16, b = PR[(n >> 4) % 4]
      if (s % 2 === 0) {
        const f = hz(b[(s / 2) % 4] + 12)
        nt(f, t, 2.6, 'sine', 0.1, d)
        nt(f * 2, t, 1.2, 'sine', 0.025, d)
      }
      if (s === 0) nt(hz(b[0] - 12), t, 3, 'sine', 0.14, d)
    },
  },
  {
    name: 'Night Drive', sub: 'Generated · 100 BPM', bpm: 100, color: '#ff5aa5',
    step(n, t, d) {
      const s = n % 16, b = PR[(n >> 4) % 4]
      if (s === 0) b.forEach((m) => nt(hz(m), t, 2.4, 'triangle', 0.04, d))
      if (s % 2 === 0) nt(hz(b[0] - 24), t, 0.22, 'square', 0.04, d)
      if (s % 4 === 0) kick(t, d)
      nt(hz(b[s % 4] + 12), t, 0.2, 'square', 0.015, d)
      if (s % 8 === 4) nz(t, 0.1, 0.07, 2500, d, true)
    },
  },
  {
    name: 'Rain & Pads', sub: 'Generated · 60 BPM', bpm: 60, color: '#27c4a0',
    init(d) {
      const A = U!.A
      const s = A.createBufferSource()
      const f = A.createBiquadFilter()
      const g = A.createGain()
      s.buffer = U!.noise
      s.loop = true
      f.type = 'bandpass'
      f.frequency.value = 1800
      g.gain.value = 0.05
      s.connect(f)
      f.connect(g)
      g.connect(d)
      s.start()
      trNodes.push(s)
    },
    step(n, t, d) {
      const s = n % 32, b = PR[(n >> 5) % 4]
      if (s === 0) b.forEach((m) => nt(hz(m), t, 7, 'sine', 0.05, d))
      if (s % 8 === 4 && Math.random() < 0.5) nt(hz(b[Math.floor(Math.random() * 4)] + 24), t, 2, 'sine', 0.04, d)
    },
  },
]

function run(T: TrackDef, dst: AudioNode) {
  const A = U!.A
  let n = 0
  let nx = A.currentTime + 0.1
  const sp = 60 / T.bpm / 4
  T.init?.(dst)
  return setInterval(() => {
    while (nx < A.currentTime + 0.3) {
      T.step(n++, nx, dst)
      nx += sp
    }
  }, 60)
}

export const audio = {
  tracks: TRACKS.map(({ name, sub, color }) => ({ name, sub, color })),
  get current() {
    return current
  },
  /** Quiet background loop (the first track) used by the music button. */
  setAmbient(on: boolean) {
    if (!on && !U) return
    const u = eng()
    if (on) {
      void u.A.resume()
      u.amb.gain.setTargetAtTime(0.55, u.A.currentTime, 0.5)
      if (!ambTm) ambTm = run(TRACKS[0], u.amb)
    } else {
      u.amb.gain.setTargetAtTime(0, u.A.currentTime, 0.4)
      if (ambTm) {
        clearInterval(ambTm)
        ambTm = null
      }
    }
  },
  play(i: number) {
    const u = eng()
    void u.A.resume()
    this.stop()
    this.setAmbient(false)
    current = i
    u.trg.gain.setTargetAtTime(1, u.A.currentTime, 0.3)
    trT0 = u.A.currentTime
    trTm = run(TRACKS[i], u.trg)
  },
  stop() {
    if (trTm) {
      clearInterval(trTm)
      trTm = null
    }
    trNodes.forEach((x) => {
      try {
        x.stop()
      } catch {
        /* already stopped */
      }
    })
    trNodes = []
    if (U) U.trg.gain.setTargetAtTime(0, U.A.currentTime, 0.15)
    current = -1
  },
  /** Seconds into the (fake, looping) 3:00 track. */
  elapsed() {
    return U && current >= 0 ? (U.A.currentTime - trT0) % 180 : 0
  },
}

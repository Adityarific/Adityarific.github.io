'use client'
import { useEffect, useState } from 'react'
import { SlashScreen, ease, type SlashState } from './SlashScreen'
import { useApp } from './AppProvider'

/** First-load intro: 000 → 100, slash, "ft. Aditya Gupta", then the screen lifts. */
export function Loader() {
  const { setReady } = useApp()
  const [s, setS] = useState<SlashState>({ on: true, done: false, say: false, out: false, count: 0 })
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const t0 = performance.now()
    let raf = 0
    const timers: ReturnType<typeof setTimeout>[] = []
    const frame = (n: number) => {
      const p = Math.min(1, (n - t0) / 1900)
      setS((v) => ({ ...v, count: ease(p) * 100 }))
      if (p < 1) raf = requestAnimationFrame(frame)
      else {
        setS((v) => ({ ...v, done: true }))
        timers.push(setTimeout(() => setS((v) => ({ ...v, say: true })), 750))
        timers.push(setTimeout(() => setS((v) => ({ ...v, say: false })), 2000))
        timers.push(setTimeout(() => setS((v) => ({ ...v, out: true })), 2800))
        timers.push(setTimeout(() => setReady(true), 3300))
        timers.push(setTimeout(() => setGone(true), 3900))
      }
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
  }, [setReady])

  if (gone) return null
  return <SlashScreen s={s} label="ft. Aditya Gupta" />
}

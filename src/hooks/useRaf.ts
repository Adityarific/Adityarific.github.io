'use client'
import { useEffect, useRef } from 'react'

/** Runs `cb(seconds, dt)` every animation frame; always calls the latest callback. */
export function useRaf(cb: (t: number, dt: number) => void) {
  const ref = useRef(cb)
  ref.current = cb
  useEffect(() => {
    let id = 0
    let last = performance.now()
    const frame = (n: number) => {
      const dt = Math.min(0.05, (n - last) / 1000)
      last = n
      ref.current(n / 1000, dt)
      id = requestAnimationFrame(frame)
    }
    id = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(id)
  }, [])
}

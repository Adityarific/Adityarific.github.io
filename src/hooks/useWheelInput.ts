'use client'
import { useEffect, useRef } from 'react'

/** Normalises wheel + vertical touch drags into a single `dy` pixel callback. */
export function useWheelInput(onDelta: (dy: number) => void, enabled = true) {
  const cb = useRef(onDelta)
  cb.current = onDelta
  useEffect(() => {
    if (!enabled) return
    let ty: number | null = null
    const wheel = (e: WheelEvent) => cb.current(e.deltaY)
    const start = (e: TouchEvent) => (ty = e.touches[0].clientY)
    const move = (e: TouchEvent) => {
      if (ty == null) return
      const y = e.touches[0].clientY
      cb.current((ty - y) * 2.5)
      ty = y
    }
    window.addEventListener('wheel', wheel, { passive: true })
    window.addEventListener('touchstart', start, { passive: true })
    window.addEventListener('touchmove', move, { passive: true })
    return () => {
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('touchstart', start)
      window.removeEventListener('touchmove', move)
    }
  }, [enabled])
}

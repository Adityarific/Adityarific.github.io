'use client'
import { useEffect } from 'react'

/** Shared, mutable pointer position read by animation loops (avoids re-rendering on every move). */
export const pointer = { x: 0, y: 0 }

export function usePointerTracking() {
  useEffect(() => {
    pointer.x = window.innerWidth / 2
    pointer.y = window.innerHeight / 2
    const move = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
}

'use client'
import type { RefObject } from 'react'
import { pointer } from './usePointer'
import { useRaf } from './useRaf'

/** Gentle cursor tilt + slow "breathing" bob. `base` is any transform that must stay applied (e.g. centring). */
export function useFloat(ref: RefObject<HTMLElement>, base = '', phase = 0) {
  useRaf((s) => {
    const e = ref.current
    if (!e) return
    const w = window.innerWidth
    const h = window.innerHeight
    const rx = -(pointer.y / h - 0.5) * 7
    const ry = (pointer.x / w - 0.5) * 8
    e.style.transform = `${base} perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${Math.sin(s * 1.3 + phase) * 5}px)`
  })
}

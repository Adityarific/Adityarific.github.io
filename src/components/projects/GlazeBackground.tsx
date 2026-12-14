'use client'
import { useRef } from 'react'
import { pointer } from '@/hooks/usePointer'
import { useRaf } from '@/hooks/useRaf'

const mask = (a: string, b: string) =>
  `radial-gradient(circle 200px at ${a},#000,rgba(0,0,0,.55) 45%,transparent 75%),radial-gradient(circle 340px at ${b},rgba(0,0,0,.45),transparent 70%)`

/** Faint outlined words; colour glazes through them around the cursor, with a slower trailing wave. */
export function GlazeBackground() {
  const glaze = useRef<HTMLDivElement>(null)
  const p = useRef({ gx: 0, gy: 0, hx: 0, hy: 0 })
  useRaf(() => {
    const e = glaze.current
    if (!e) return
    const s = p.current
    s.gx += (pointer.x - s.gx) * 0.4
    s.gy += (pointer.y - s.gy) * 0.4
    s.hx += (pointer.x - s.hx) * 0.14
    s.hy += (pointer.y - s.hy) * 0.14
    const m = mask(`${s.gx}px ${s.gy}px`, `${s.hx}px ${s.hy}px`)
    e.style.setProperty('-webkit-mask-image', m)
    e.style.maskImage = m
  })
  const cls = 'absolute inset-0 grid place-items-center text-center text-[clamp(110px,21vw,330px)] font-semibold leading-[.86] tracking-[-0.05em]'
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={cls}><span className="text-outline block">PROJECTS<br />BUILDS</span></div>
      <div ref={glaze} className={cls}><span className="glaze-text block animate-gradientShift">PROJECTS<br />BUILDS</span></div>
    </div>
  )
}

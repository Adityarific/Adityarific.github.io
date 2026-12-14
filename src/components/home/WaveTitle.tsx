'use client'
import { useRef } from 'react'
import { pointer } from '@/hooks/usePointer'
import { useRaf } from '@/hooks/useRaf'

/** Big title whose letters swell a little toward the cursor and breathe, one by one. */
export function WaveTitle({ text }: { text: string }) {
  const root = useRef<HTMLDivElement>(null)
  const spans = useRef<(HTMLSpanElement | null)[]>([])
  const amt = useRef<number[]>([])

  useRaf((s) => {
    const el = root.current
    if (!el) return
    const w = window.innerWidth
    const h = window.innerHeight
    const hr = el.getBoundingClientRect()
    const cy = hr.top + hr.height / 2
    spans.current.forEach((e, i) => {
      if (!e) return
      const cx = hr.left + e.offsetLeft + e.offsetWidth / 2
      const target = Math.exp(-Math.pow((pointer.x - cx) / (w * 0.07), 2)) * Math.exp(-Math.pow((pointer.y - cy) / (h * 0.28), 2))
      amt.current[i] = (amt.current[i] ?? 0) + (target - (amt.current[i] ?? 0)) * 0.08
      const a = amt.current[i]
      e.style.transform = `translateY(${-a * 5 + Math.sin(s * 1.1 + i * 0.6) * 1.2}px) scale(${1 + a * 0.015})`
    })
  })

  return (
    <div ref={root} className="relative text-[clamp(56px,16vw,250px)] font-extrabold leading-[.9] tracking-[-0.05em]">
      {[...text].map((c, i) => (
        <span key={i} ref={(el) => { spans.current[i] = el }} className="inline-block will-change-transform">
          {c}
        </span>
      ))}
    </div>
  )
}

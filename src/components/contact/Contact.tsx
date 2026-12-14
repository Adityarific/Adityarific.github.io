'use client'
import { useEffect, useRef } from 'react'
import { EMAIL, SOCIALS } from '@/lib/data'
import { pointer } from '@/hooks/usePointer'
import { useRaf } from '@/hooks/useRaf'
import { useWheelInput } from '@/hooks/useWheelInput'
import { ScrollStrip } from '@/components/ui/ScrollStrip'
import { useTransition } from '@/components/chrome/TransitionProvider'

/**
 * Contact: a field of dots whose surface ripples and is pushed around by the cursor.
 * Scrolling past the end fills a strip and plays the "Loading…" transition back to Home.
 */
export function Contact() {
  const { loadTo } = useTransition()
  const cv = useRef<HTMLCanvasElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLElement>(null)
  const ex = useRef(0)
  const exT = useRef(0)
  const leaving = useRef(false)

  useEffect(() => {
    const resize = () => {
      if (!cv.current) return
      cv.current.width = window.innerWidth
      cv.current.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  useWheelInput((dp) => {
    if (leaving.current) return
    if (dp > 0) {
      ex.current = Math.min(1, ex.current + dp * 0.00035)
      exT.current = performance.now()
    } else ex.current = Math.max(0, ex.current + dp * 0.0007)
  })

  useRaf((s) => {
    const c = cv.current
    if (c) {
      const ctx = c.getContext('2d')!
      const w = c.width
      const h = c.height
      const g = 15
      const R = 2.7
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(255,255,255,.95)'
      ctx.beginPath()
      for (let j = 0, y = h * 0.5; y < h + g; j++, y += g * 0.87) {
        const off = (j % 2) * (g / 2)
        for (let x = -g + off; x < w + g; x += g) {
          const surface = h * 0.66 + Math.sin(x * 0.008 + s * 0.9) * 9 + Math.sin(x * 0.021 - s * 1.3) * 5
          if (y < surface) continue
          let qx = x
          let qy = y
          const dx = x - pointer.x
          const dy = y - pointer.y
          const d = Math.hypot(dx, dy)
          if (d < 140 && d > 0) {
            const k = Math.pow(1 - d / 140, 2) * 38
            qx += (dx / d) * k
            qy += (dy / d) * k
          }
          ctx.moveTo(qx + R, qy)
          ctx.arc(qx, qy, R, 0, Math.PI * 2)
        }
      }
      ctx.fill()
    }
    if (performance.now() - exT.current > 450) ex.current += (0 - ex.current) * 0.05
    if (ex.current >= 1 && !leaving.current) {
      leaving.current = true
      ex.current = 0
      loadTo('/')
    }
    if (strip.current) strip.current.style.opacity = '1'
    if (fill.current) fill.current.style.width = `${ex.current * 100}%`
  })

  return (
    <section className="fixed inset-0 animate-fadeIn bg-brand-blue">
      <canvas ref={cv} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 top-[14vh] text-center text-white">
        <small className="block text-[11px] tracking-[.14em] opacity-80">IS YOUR BIG IDEA READY TO GO WILD?</small>
        <h2 className="mt-[3vh] text-[clamp(46px,min(9vw,16vh),150px)] font-light leading-[1.02] tracking-[-0.045em]">
          Let’s work<br />
          <a href={`mailto:${EMAIL}`} className="pointer-events-auto underline decoration-[.04em] underline-offset-[.08em]">together!</a>
        </h2>
        <div className="pointer-events-auto mt-[4vh] flex flex-wrap justify-center gap-[10px]">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="rounded-full border border-white/65 px-4 py-[10px] text-[13px] transition hover:bg-white hover:text-brand-blue"
            >
              {s.label === 'Email' ? EMAIL : s.label}
            </a>
          ))}
        </div>
      </div>
      <ScrollStrip rootRef={strip} fillRef={fill} />
    </section>
  )
}

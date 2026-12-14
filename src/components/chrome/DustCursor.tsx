'use client'
import { useEffect, useRef } from 'react'

type P = { x: number; y: number; vx: number; vy: number; l: number; r: number; fr?: number; dl?: number }

/** Fine dust that trails the cursor, plus a ring of dust that expands from every click. */
export function DustCursor() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const ctx = cv.getContext('2d')!
    let ps: P[] = []
    let rings: { x: number; y: number; r: number; l: number }[] = []
    let lx = 0
    let ly = 0
    let raf = 0
    const resize = () => {
      cv.width = window.innerWidth
      cv.height = window.innerHeight
    }
    resize()
    const move = (e: PointerEvent) => {
      const sp = Math.hypot(e.clientX - lx, e.clientY - ly)
      lx = e.clientX
      ly = e.clientY
      for (let i = 0; i < Math.min(4, 1 + ((sp / 8) | 0)); i++)
        ps.push({ x: lx + (Math.random() - 0.5) * 8, y: ly + (Math.random() - 0.5) * 8, vx: (Math.random() - 0.5) * 0.8, vy: Math.random() * 0.6 - 0.2, l: 1, r: Math.random() * 1.3 + 0.5 })
      if (ps.length > 900) ps.splice(0, ps.length - 900)
    }
    const down = (e: PointerEvent) => {
      for (let i = 0; i < 240; i++) {
        const a = (i / 240) * Math.PI * 2 + Math.random() * 0.03
        const v = 10 + Math.random() * 1.4
        ps.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, fr: 0.972, dl: 0.008, l: 1, r: Math.random() * 1.2 + 0.5 })
      }
      rings.push({ x: e.clientX, y: e.clientY, r: 6, l: 1 })
    }
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height)
      const rgb = getComputedStyle(document.body).getPropertyValue('--dust').trim() || '30,30,30'
      ps = ps.filter((p) => p.l > 0)
      rings = rings.filter((r) => r.l > 0)
      rings.forEach((r) => {
        r.r += 1.6
        r.l -= 0.05
        ctx.strokeStyle = `rgba(${rgb},${r.l * 0.7})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2)
        ctx.stroke()
      })
      ps.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.fr) {
          p.vx *= p.fr
          p.vy *= p.fr
        }
        p.l -= p.dl ?? 0.018
        ctx.fillStyle = `rgba(${rgb},${p.l * 0.6})`
        ctx.fillRect(p.x, p.y, p.r, p.r)
      })
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
    }
  }, [])
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[90] h-full w-full" />
}

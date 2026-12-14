'use client'
import { useRef, type ReactNode } from 'react'
import { pointer } from '@/hooks/usePointer'
import { useRaf } from '@/hooks/useRaf'
import { cn } from '@/lib/cn'

type Props = {
  /** centre position, % of the viewport */
  x: number
  y: number
  /** parallax depth (bigger = moves more) */
  depth: number
  rot: number
  focused: boolean
  anyFocused: boolean
  /** horizontal position (0–1 of the viewport) the card slides to when focused; defaults to the centre */
  focusAt?: number
  /** vertical position (0–1) the card slides to when focused; defaults to the centre */
  focusY?: number
  maxScale: number
  onClick: () => void
  className?: string
  children: ReactNode
}

/**
 * A card that drifts/tilts with the cursor and breathes. When one card is "focused" it flies to the
 * centre, enlarges, and the others dim and blur behind it.
 */
export function FloatCard({ x, y, depth, rot, focused, anyFocused, focusAt, focusY, maxScale, onClick, className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const st = useRef({ ox: 0, oy: 0, sc: 1, op: 1, hv: 0, rt: rot })
  const p = useRef({ x, y, depth, rot, focused, anyFocused, focusAt, focusY, maxScale })
  p.current = { x, y, depth, rot, focused, anyFocused, focusAt, focusY, maxScale }

  useRaf((s) => {
    const e = ref.current
    if (!e) return
    const w = window.innerWidth
    const h = window.innerHeight
    const P = p.current
    const S = st.current
    const cx = (w * P.x) / 100
    const cy = (h * P.y) / 100
    let tx = 0, ty = 0, ts = 1, to = 1, tr = P.rot
    if (!P.anyFocused) {
      tx = (-(pointer.x - w / 2) / w) * 12 * P.depth
      ty = (-(pointer.y - h / 2) / h) * 8 * P.depth
      ts = 1 + 0.02 * S.hv
    } else if (P.focused) {
      tx = w * (P.focusAt ?? 0.5) - cx
      ty = h * (P.focusY ?? 0.5) - cy
      ts = Math.min(P.maxScale, (w * 0.8) / e.offsetWidth, (h * (P.focusY ? 0.4 : 0.74)) / e.offsetHeight)
      tr = 0
    } else {
      tx = (cx < w / 2 ? -1 : 1) * 40 - ((pointer.x - w / 2) / w) * 10
      ty = (cy < h / 2 ? -1 : 1) * 20
      ts = 0.9
      to = 0.2
    }
    S.ox += (tx - S.ox) * 0.1
    S.oy += (ty - S.oy) * 0.1
    S.sc += (ts - S.sc) * 0.1
    S.op += (to - S.op) * 0.1
    S.rt += (tr - S.rt) * 0.1
    S.hv += ((e.matches(':hover') ? 1 : 0) - S.hv) * 0.12
    const rx = -(pointer.y / h - 0.5) * 7 * P.depth * 0.8
    const ry = (pointer.x / w - 0.5) * 8 * P.depth * 0.8
    e.style.transform = `translate(-50%,-50%) translate(${S.ox}px,${S.oy}px) rotate(${S.rt}deg) scale(${S.sc}) perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${Math.sin(s * 1.3 + P.x) * 5}px)`
    e.style.opacity = String(S.op)
    e.style.filter = `blur(${(1 - S.op) * 3}px)`
    e.style.zIndex = P.focused ? '60' : '10'
  })

  return (
    <div
      ref={ref}
      data-focused={focused}
      onClick={onClick}
      className={cn('group absolute cursor-pointer will-change-transform', className)}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {children}
    </div>
  )
}

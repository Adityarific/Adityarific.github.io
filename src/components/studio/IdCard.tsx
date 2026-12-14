'use client'
import { useEffect, useRef, useState } from 'react'
import { asset } from '@/lib/asset'
import { useRaf } from '@/hooks/useRaf'
import { cn } from '@/lib/cn'

const HW = 90 // distance from the card's pivot to the strap's end cap
const TEXT = 'ADITYA GUPTA · PSIT · AIML · '.repeat(14)

/**
 * PSIT ID card on a black lanyard. The rope is an elastic spring with gravity: it drops in from above,
 * swings, stretches while dragged and keeps a faint sway. Click (without dragging) to flip.
 */
export function IdCard({ rootRef }: { rootRef: React.RefObject<HTMLDivElement> }) {
  const card = useRef<HTMLDivElement>(null)
  const outline = useRef<SVGPathElement>(null)
  const strap = useRef<SVGPathElement>(null)
  const [flipped, setFlipped] = useState(false)
  const s = useRef({ px: 0, py: -80, vx: 0, vy: 0, ang: 0, av: 0, drag: false, ox: 0, oy: 0, mv: 0 })

  useEffect(() => {
    // drop in from above on mount
    Object.assign(s.current, { px: window.innerWidth / 2 + 30, py: -40, vx: -1.2, vy: 0, ang: 0.3, av: 0 })
  }, [])

  useRaf((t) => {
    const e = card.current
    if (!e) return
    const S = s.current
    const w = window.innerWidth
    const h = window.innerHeight
    const ax = w / 2
    const ay = -10
    const c = Math.min(300, w * 0.72)
    const L = Math.min(h * 0.24, 200)
    e.style.width = `${c}px`
    e.style.fontSize = `${(c - 28) / 18}px`
    if (!S.drag) {
      const dx = S.px - ax, dy = S.py - ay
      const d = Math.hypot(dx, dy) || 1
      const f = d > L ? (d - L) * 0.022 : 0 // rope only pulls when stretched
      S.vx += -(f * dx) / d + Math.sin(t * 1.3) * 0.012
      S.vy += -(f * dy) / d + 0.5
      S.vx *= 0.985
      S.vy *= 0.985
      S.px += S.vx
      S.py += S.vy
    }
    const dx = S.px - ax, dy = S.py - ay
    const d = Math.hypot(dx, dy) || 1
    S.av += (-Math.atan2(dx, dy) - S.ang) * 0.07
    S.av *= 0.9
    S.ang += S.av
    e.style.transform = `translate(${S.px - c / 2}px,${S.py}px) rotate(${S.ang}rad)`
    const sw = Math.max(30, 46 - Math.max(0, d - L) * 0.12)
    const sag = Math.max(0, L - d) * 0.6
    const se = S.px + HW * Math.sin(S.ang)
    const sf = S.py - HW * Math.cos(S.ang)
    const dd = `M${ax},${ay} Q${(ax + se) / 2},${(ay + sf) / 2 + sag} ${se},${sf + 2}`
    outline.current?.setAttribute('d', dd)
    strap.current?.setAttribute('d', dd)
    outline.current?.setAttribute('stroke-width', String(sw + 4))
    strap.current?.setAttribute('stroke-width', String(sw))
  })

  const down = (ev: React.PointerEvent) => {
    const S = s.current
    S.drag = true
    S.mv = 0
    S.ox = ev.clientX - S.px
    S.oy = ev.clientY - S.py
    S.vx = S.vy = 0
    ;(ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId)
  }
  const move = (ev: React.PointerEvent) => {
    const S = s.current
    if (!S.drag) return
    const nx = ev.clientX - S.ox
    const ny = Math.max(30, ev.clientY - S.oy)
    S.mv += Math.abs(nx - S.px) + Math.abs(ny - S.py)
    S.vx = (nx - S.px) * 0.8
    S.vy = (ny - S.py) * 0.8
    S.px = nx
    S.py = ny
  }
  const up = () => {
    const S = s.current
    if (!S.drag) return
    S.drag = false
    S.vx = Math.max(-25, Math.min(25, S.vx))
    S.vy = Math.max(-25, Math.min(25, S.vy))
    if (S.mv < 8) setFlipped((f) => !f)
  }

  return (
    <div ref={rootRef} className="absolute inset-0">
      <svg className="pointer-events-none absolute inset-0 h-full w-full">
        <path ref={outline} fill="none" stroke="#2a2a2d" strokeLinecap="round" />
        <path ref={strap} id="strap-path" fill="none" stroke="#0c0c0d" strokeLinecap="round" />
        <text fontSize="11" fontWeight="700" letterSpacing="4" fill="#34343a" fontFamily="Inter, sans-serif" dy="4">
          <textPath href="#strap-path" startOffset="1%">{TEXT}</textPath>
        </text>
      </svg>

      <div
        ref={card}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => (s.current.drag = false)}
        className="absolute left-0 top-0 box-border origin-top cursor-grab touch-none rounded-[26px] border-[1.5px] border-white/50 px-[14px] pb-[14px] pt-[34px] will-change-transform active:cursor-grabbing"
        style={{
          perspective: 1000,
          background: 'linear-gradient(160deg,rgba(255,255,255,.24),rgba(255,255,255,.07))',
          backdropFilter: 'blur(6px)',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.15),0 6px 10px rgba(0,0,0,.4),0 34px 60px -10px rgba(0,0,0,.75)',
        }}
      >
        {/* strap end cap, ring, swivel, hook and the tab through the holder's slot */}
        <div className="pointer-events-none absolute bottom-[calc(100%-14px)] left-1/2 z-[4] -ml-[23px] h-[104px] w-[46px]">
          <i className="absolute inset-x-0 top-0 block h-[22px] rounded-sm bg-gradient-to-b from-[#1d1d1f] to-[#050505] shadow-[inset_0_1px_0_rgba(255,255,255,.14)]" />
          <i className="absolute left-1/2 top-[26px] -ml-[11px] block h-[22px] w-[22px] rounded-full border-4 border-[#0a0a0b] shadow-[inset_0_0_0_1px_rgba(255,255,255,.14),0_2px_4px_rgba(0,0,0,.5)]" />
          <i className="absolute left-1/2 top-[46px] -ml-[5px] block h-[34px] w-[10px] rounded-[5px] bg-gradient-to-r from-[#050505] via-[#2a2a2d] to-[#050505]" />
          <i className="absolute left-1/2 top-[70px] -ml-[13px] block h-8 w-[26px] rounded-b-[14px] border-4 border-t-0 border-[#0a0a0b] shadow-[0_2px_4px_rgba(0,0,0,.5)]" />
        </div>
        <i className="absolute left-1/2 top-2 z-[3] -ml-8 block h-4 w-16 rounded-lg bg-gradient-to-b from-[#1a1a1c] to-[#080808] shadow-[0_2px_4px_rgba(0,0,0,.5)]" />
        <i className="absolute left-1/2 top-3 -ml-[17%] block h-[14px] w-[34%] rounded-lg border border-white/55 bg-white/20 shadow-[inset_0_1px_3px_rgba(0,0,0,.4)]" />

        <div
          className={cn('relative aspect-[565/830] w-full transition-transform duration-[800ms] [transform-style:preserve-3d]')}
          style={{ transform: flipped ? 'rotateY(180deg)' : 'none', transitionTimingFunction: 'cubic-bezier(.3,1.3,.5,1)' }}
        >
          <Front />
          <Back />
        </div>
      </div>
    </div>
  )
}

const face = 'absolute inset-0 overflow-hidden rounded-[14px] shadow-[0_2px_8px_rgba(0,0,0,.5)] [backface-visibility:hidden]'

/** Front of the card. Everything is sized in em so it scales with the card width. */
function Front() {
  return (
    <div className={cn(face, 'bg-white font-sans text-[#0b1a3a]')}>
      <h3 className="absolute left-[1.1em] top-[.8em] m-0 font-display text-[3.4em] font-normal leading-none tracking-[.02em]">PSIT</h3>
      <i className="absolute left-[9.6em] top-[1.2em] h-[3.6em] w-px bg-[#0b1a3a]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset('/images/id-logo.png')} alt="" className="absolute right-[1.4em] top-[1.4em] h-auto w-[3em]" />
      <i className="absolute left-[1.5em] top-[6.2em] h-[9.7em] w-px bg-[#0b1a3a]" />
      <b className="absolute left-[2.3em] top-[15.9em] origin-top-left -rotate-90 whitespace-nowrap font-display text-[1em] font-normal">Valid Upto JULY 2028</b>
      <div className="absolute left-[3.6em] right-[1em] top-[6.2em] h-[9.7em] overflow-hidden rounded-[.4em] border border-[#0b1a3a]/35">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset('/images/id-photo.jpg')} alt="Aditya Gupta" className="h-full w-full object-cover" />
      </div>
      <div
        className="absolute left-[3.6em] right-[1em] top-[16.4em] h-[1.2em]"
        style={{ background: 'repeating-linear-gradient(90deg,#0b1a3a 0 .12em,transparent .12em .2em,#0b1a3a .2em .38em,transparent .38em .5em,#0b1a3a .5em .58em,transparent .58em .8em)' }}
      />
      <div className="absolute left-[1.1em] right-[1em] top-[18.2em] grid grid-cols-[3.6em_1fr] items-end gap-y-[.5em]">
        <span className="pb-[.25em] text-[.62em] tracking-[.08em] opacity-70">NAME :</span>
        <em className="whitespace-nowrap border-b border-[#0b1a3a]/40 pb-[.12em] font-hand text-[1.25em] font-semibold not-italic leading-none">ADITYA GUPTA</em>
        <span className="pb-[.25em] text-[.62em] tracking-[.08em] opacity-70">CLASS :</span>
        <em className="whitespace-nowrap border-b border-[#0b1a3a]/40 pb-[.12em] font-display text-[.76em] not-italic leading-[1.2]">COMPUTER SCIENCE AND ENGG. - (AIML)</em>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset('/images/id-qr.png')} alt="" className="absolute bottom-[1em] left-[1.1em] h-[4em] w-[4em] object-contain" />
      <div className="absolute left-[6em] right-[1em] top-[22.2em] grid grid-cols-[3.6em_1fr] items-end">
        <span className="pb-[.25em] text-[.62em] tracking-[.08em] opacity-70">STUDENT ID :</span>
        <em className="whitespace-nowrap border-b border-[#0b1a3a]/40 pb-[.12em] font-hand text-[1.25em] font-semibold not-italic leading-none">2411226</em>
      </div>
      <div className="absolute bottom-[1.1em] left-[6em] right-[1em] font-display text-[.85em] leading-[1.2]">Pranveer Singh Institute of Technology</div>
    </div>
  )
}

function Back() {
  return (
    <div className={cn(face, '[transform:rotateY(180deg)] flex flex-col justify-end bg-gradient-to-br from-[#fafaf8] to-[#e9e7e1] p-[1.6em] text-[#0b1a3a]')}>
      <span className="absolute left-[1.6em] top-[1.6em] text-[3.8em] font-extrabold tracking-[-0.06em] text-[#2c4a8c]">AG</span>
      <h3 className="m-0 text-[1.6em] tracking-[-0.02em]">Aditya Gupta</h3>
      <p className="mt-2 text-[.8em] leading-[1.55] opacity-85">
        B.Tech CSE (AIML)<br />PSIT Kanpur · valid till July 2028<br />Building agentic AI and the web.
      </p>
    </div>
  )
}

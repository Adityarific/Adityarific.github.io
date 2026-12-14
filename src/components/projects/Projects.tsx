'use client'
import { useEffect, useRef, useState } from 'react'
import { PROJECTS } from '@/lib/data'
import { Thumb } from '@/components/ui/Thumbs'
import { pointer } from '@/hooks/usePointer'
import { useRaf } from '@/hooks/useRaf'
import { useWheelInput } from '@/hooks/useWheelInput'
import { cn } from '@/lib/cn'
import { GlazeBackground } from './GlazeBackground'
import { TechMarquee } from './TechMarquee'
import { ProjectModal } from './ProjectModal'

const N = PROJECTS.length
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)
const cl = (x: number) => Math.max(0, Math.min(1, x))
const lp = (a: number, b: number, k: number) => a + (b - a) * k

/**
 * Projects: a glass folder. Click it and the cards rise out from behind the flap, fan out face-down,
 * flip over and settle into an endless wheel. ✕ reverses the whole thing back into the folder.
 */
export function Projects() {
  const [folder, setFolder] = useState({ down: false, pop: false, noTransition: false })
  const [wheelOn, setWheelOn] = useState(false)
  const [xOn, setXOn] = useState(false)
  const [swoosh, setSwoosh] = useState(0)
  const [detail, setDetail] = useState<number | null>(null)
  const cw = useRef<(HTMLDivElement | null)[]>([])
  const s = useRef({ open: false, pos: 0, tgt: 0, ip: 0, ipD: 0, sel: -1, folderDown: false, snap: 0 as unknown as ReturnType<typeof setTimeout> })

  const open = () => {
    const S = s.current
    if (S.open) return
    S.open = true
    S.ip = 0.001
    S.ipD = 1
    S.sel = -1
    S.folderDown = true
    setFolder((f) => ({ ...f, pop: true, down: true }))
    setWheelOn(true)
    setSwoosh((k) => k + 1)
    setTimeout(() => S.open && setXOn(true), 1800)
  }
  const close = () => {
    const S = s.current
    if (!S.open) return
    S.open = false
    S.ipD = -1
    setXOn(false)
  }

  const nudge = (d: number) => {
    const S = s.current
    S.tgt += d
    clearTimeout(S.snap)
    S.snap = setTimeout(() => (S.tgt = Math.round(S.tgt)), 140)
  }
  useWheelInput((dy) => s.current.open && nudge(dy * 0.0025))

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const S = s.current
      if (e.key === 'Escape') return close()
      if (!S.open) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') S.tgt = Math.round(S.tgt) + 1
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') S.tgt = Math.round(S.tgt) - 1
    }
    let tx: number | null = null
    const ts = (e: TouchEvent) => (tx = e.touches[0].clientX)
    const tm = (e: TouchEvent) => {
      if (s.current.open && tx != null) {
        const x = e.touches[0].clientX
        nudge((tx - x) * 0.006)
        tx = x
      }
    }
    window.addEventListener('keydown', key)
    window.addEventListener('touchstart', ts, { passive: true })
    window.addEventListener('touchmove', tm, { passive: true })
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('touchstart', ts)
      window.removeEventListener('touchmove', tm)
    }
  }, [])

  // hide the hamburger while the wheel's ✕ is showing (they share the same corner)
  useEffect(() => {
    document.body.toggleAttribute('data-wheel', xOn)
    return () => document.body.removeAttribute('data-wheel')
  }, [xOn])

  const cardClick = (i: number) => {
    const S = s.current
    if (S.ip < 1) return
    let tt = i - S.pos
    tt -= N * Math.round(tt / N)
    if (Math.abs(tt) < 0.5) setDetail(i)
    else S.tgt = Math.round(S.pos + tt)
  }

  useRaf((t, dt) => {
    const S = s.current
    const w = window.innerWidth
    const h = window.innerHeight
    if (S.ipD) {
      S.ip += (S.ipD * dt) / (S.ipD > 0 ? 2.6 : 1.7)
      if (S.ip >= 1) {
        S.ip = 1
        S.ipD = 0
      }
      // the folder rises back while the cards are still gathering, so they slide in behind its flap
      if (S.ipD < 0 && S.ip < 0.5 && S.folderDown) {
        S.folderDown = false
        setFolder((f) => ({ ...f, down: false }))
      }
      if (S.ip <= 0) {
        S.ip = 0
        S.ipD = 0
        setWheelOn(false)
        setFolder({ down: false, pop: false, noTransition: true })
        setTimeout(() => setFolder((f) => ({ ...f, noTransition: false })), 80)
      }
    }
    if (S.ip <= 0) return

    S.pos += (S.tgt - S.pos) * 0.09
    const R0 = w < 768 ? Math.max(380, w * 1.1) : Math.max(520, Math.min(w * 0.8, 860))
    const cy = h * 0.44
    const RF = Math.min(w * 0.7, 720)
    const ci = ((Math.round(S.pos) % N) + N) % N
    const rx = -(pointer.y / h - 0.5) * 7
    const ry = (pointer.x / w - 0.5) * 8

    if (S.ip >= 1 && ci !== S.sel && Math.abs(S.tgt - S.pos) < 2.5) {
      S.sel = ci
      // re-trigger the little "rise" animation on the centred card's text
      cw.current[ci]?.querySelectorAll<HTMLElement>('[data-roll]').forEach((n) => {
        n.classList.remove('animate-rise')
        void n.offsetWidth
        n.classList.add('animate-rise')
      })
    }

    cw.current.forEach((el, i) => {
      if (!el) return
      let tt = i - S.pos
      tt -= N * Math.round(tt / N)
      const a = tt * 0.44
      const at = Math.abs(tt)
      const wx = w / 2 + R0 * Math.sin(a)
      const wy = cy + R0 * (1 - Math.cos(a)) + Math.sin(t * 1.2 + i) * 4
      const wsc = at < 1 ? 1.12 - 0.2 * at : 0.92 - 0.07 * (at - 1)
      const wop = Math.max(0, at < 0.5 ? 1 : 1.1 - 0.28 * at)
      const wbr = Math.max(0.35, 1 - 0.22 * at)
      // fan pose (cards face-down in an arc)
      const th = (i - (N - 1) / 2) * 0.2
      const fx = w / 2 + RF * Math.sin(th)
      const fy = h * 0.5 + RF * (1 - Math.cos(th)) - 40
      const A = ease(cl(S.ip / 0.3))
      const B = ease(cl((S.ip - 0.3 - i * 0.03) / 0.3))
      const C = ease(cl((S.ip - 0.62) / 0.38))
      let x = lp(w / 2, fx, A)
      let y = lp(h * 0.5 + 80, fy, A)
      let r = lp((i - 2.5) * 0.02, th, A)
      let k = lp(0.42, 0.95, A)
      x = lp(x, wx, C)
      y = lp(y, wy, C)
      r = lp(r, a, C)
      k = lp(k, wsc, C)
      const flip = 180 * (1 - B)
      el.style.transform = `perspective(1200px) translate(${x - 118}px,${y - 158}px) rotate(${r}rad) scale(${k}) rotateX(${rx * 0.8}deg) rotateY(${ry * 0.8 + flip}deg)`
      const op = lp(1, wop, C)
      const br = lp(1, wbr, C)
      for (const f of Array.from(el.children) as HTMLElement[]) {
        f.style.opacity = String(op)
        f.style.filter = `brightness(${br})`
      }
      el.style.zIndex = String(Math.round(100 - at * 10) + (S.ip < 1 ? i : 0))
    })
  })

  return (
    <section className="fixed inset-0 animate-fadeIn">
      <GlazeBackground />

      {/* wheel cards (behind the folder so they emerge from behind its flap) */}
      <div className={cn('absolute inset-0 z-[1]', wheelOn ? '' : 'pointer-events-none opacity-0')}>
        {PROJECTS.map((p, i) => (
          <div
            key={p.title}
            ref={(el) => { cw.current[i] = el }}
            onClick={() => cardClick(i)}
            className="absolute left-0 top-0 h-[316px] w-[236px] cursor-pointer will-change-transform [transform-style:preserve-3d]"
          >
            <div
              className="absolute inset-0 flex flex-col gap-[10px] rounded-[20px] border border-white/25 p-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.45),inset_0_-2px_6px_rgba(0,0,0,.35),0_4px_8px_rgba(0,0,0,.35),0_30px_60px_-8px_rgba(0,0,0,.65)] [backface-visibility:hidden]"
              style={{ background: `linear-gradient(155deg,hsl(${p.hue} 42% 22%),hsl(${p.hue + 30} 40% 9%))` }}
            >
              <i className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/30 to-transparent to-40%" />
              <div className="h-[134px] flex-none overflow-hidden rounded-xl shadow-[0_6px_14px_rgba(0,0,0,.4)] [&_svg]:block [&_svg]:h-full [&_svg]:w-full"><Thumb name={p.thumb} /></div>
              <div>
                <h4 data-roll className="m-0 text-[17px] leading-[1.15] tracking-[-0.02em]">{p.title}</h4>
                <p className="mb-2 mt-[6px] text-[11.5px] leading-[1.45] opacity-85">{p.short}</p>
                <div>{p.tech.map((t) => <u key={t} className="mb-[3px] mr-1 inline-block rounded-full bg-white/[.13] px-[7px] py-[3px] text-[10px] no-underline">{t}</u>)}</div>
              </div>
              <em data-roll className="absolute left-5 top-5 rounded-full bg-black/45 px-2 py-[2px] text-xs font-bold not-italic">{String(i + 1).padStart(2, '0')}</em>
              <div data-roll className="absolute inset-x-0 -bottom-[38px] text-center text-[15px] font-bold text-[var(--fg)]">{p.year}</div>
            </div>
            <div className="absolute inset-0 grid place-items-center rounded-[20px] border border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,.4),0_30px_60px_-8px_rgba(0,0,0,.65)] [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ background: 'radial-gradient(circle at 50% 40%,#2a3fe0,#0b1668)' }}>
              <i className="pointer-events-none absolute inset-3 rounded-[14px] border border-white/55" />
              <b className="text-[54px] font-extrabold tracking-[-0.05em] text-white">AG</b>
            </div>
          </div>
        ))}
      </div>

      {/* the folder */}
      <div
        onClick={open}
        className={cn(
          'folder absolute left-1/2 top-1/2 z-[2] -ml-[170px] -mt-[131px] h-[262px] w-[340px] cursor-pointer max-[400px]:scale-[.85] transition-[transform,opacity] duration-[900ms] ease-wipe',
          folder.pop && 'pop',
          folder.noTransition && 'no-transition',
          folder.down && 'pointer-events-none translate-y-[95vh] opacity-0',
        )}
      >
        <div className="absolute inset-0 animate-float">
          <div className="absolute inset-x-0 bottom-0 top-[26px] rounded-[6px_24px_24px_24px] border border-[var(--bd)] bg-white/[.16]">
            <i className="absolute -left-px -top-[26px] h-[27px] w-[120px] rounded-t-[14px] border border-b-0 border-[var(--bd)] bg-white/[.16]" />
          </div>
          <div className="pk">
            {(['yt', 'rag', 'graph'] as const).map((k) => <i key={k}><Thumb name={k} /></i>)}
          </div>
          <div className="glass absolute inset-x-0 bottom-0 flex h-[64%] flex-col items-center justify-center gap-1 rounded-[8px_24px_24px_24px]" style={{ backgroundImage: 'linear-gradient(160deg,rgba(70,70,78,.62),rgba(24,24,28,.74))', backgroundColor: 'transparent' }}>
            <b className="text-2xl tracking-[-0.02em] text-white [text-shadow:0_2px_8px_rgba(0,0,0,.6)]">Projects</b>
            <small className="text-xs text-white/85"><span className="max-md:hidden">Click</span><span className="md:hidden">Tap</span> to open</small>
          </div>
        </div>
      </div>

      <TechMarquee hidden={wheelOn} />

      {/* white swoosh that sweeps across while the cards come out */}
      <svg key={swoosh} className="pointer-events-none absolute inset-0 z-[3] h-full w-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
        {swoosh > 0 && <path pathLength={1} d="M-40 520C250 90 700 40 1040-40" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeDasharray={1} vectorEffect="non-scaling-stroke" className="animate-swoosh" style={{ strokeDashoffset: 1, opacity: 0 }} />}
      </svg>

      <button
        aria-label="Close projects"
        onClick={close}
        className={cn('fixed right-7 top-[22px] z-[75] h-[42px] w-[42px] rounded-full border border-[var(--bd)] bg-[var(--glass)] text-lg backdrop-blur-[14px] transition-opacity duration-300', xOn ? 'opacity-100' : 'pointer-events-none opacity-0')}
      >
        ✕
      </button>

      <ProjectModal index={detail} onClose={() => setDetail(null)} />
    </section>
  )
}

'use client'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { SlashScreen, ease, type SlashState } from './SlashScreen'

type Ctx = {
  /** torn-paper wipe (bottom → top), then navigate */
  go: (href: string) => void
  /** black loading screen ("Loading…"), then navigate */
  loadTo: (href: string) => void
}
const TCtx = createContext<Ctx | null>(null)
export const useTransition = () => {
  const c = useContext(TCtx)
  if (!c) throw new Error('useTransition must be used inside <TransitionProvider>')
  return c
}

const norm = (p: string) => p.replace(/\/$/, '') || '/'

function tornPath() {
  const n = 30
  const pts: string[] = []
  for (let i = 0; i <= n; i++) pts.push(`${(i * 100) / n}% ${Math.random() * 2.5}%`)
  for (let i = n; i >= 0; i--) pts.push(`${(i * 100) / n}% ${97.5 + Math.random() * 2.5}%`)
  return `polygon(${pts.join(',')})`
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const path = norm(usePathname())
  const pathRef = useRef(path)
  pathRef.current = path
  const busy = useRef(false)
  const sheets = useRef<(HTMLDivElement | null)[]>([])
  const [lt, setLt] = useState<SlashState>({ on: false, done: false, say: false, out: false, count: 0 })

  const go = useCallback(
    (href: string) => {
      if (busy.current || norm(href) === pathRef.current) return
      busy.current = true
      const els = sheets.current.filter(Boolean) as HTMLDivElement[]
      els.forEach((b) => {
        b.getAnimations().forEach((a) => a.cancel())
        b.style.clipPath = tornPath()
      })
      const o: KeyframeAnimationOptions = { duration: 800, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' }
      const inn = els.map((b, i) => b.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { ...o, delay: i * 130 }))
      inn[inn.length - 1].onfinish = () => {
        router.push(href)
        setTimeout(() => {
          els.forEach((b, i) =>
            b.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], { ...o, delay: (els.length - 1 - i) * 130 }),
          )
          setTimeout(() => (busy.current = false), 950)
        }, 150)
      }
    },
    [router],
  )

  const loadTo = useCallback(
    (href: string) => {
      if (busy.current) return
      busy.current = true
      const t0 = performance.now() + 450
      setLt({ on: true, done: false, say: false, out: false, count: 0 })
      const frame = (n: number) => {
        const p = Math.max(0, Math.min(1, (n - t0) / 1400))
        setLt((v) => ({ ...v, count: ease(p) * 100 }))
        if (p < 1) return void requestAnimationFrame(frame)
        setLt((v) => ({ ...v, done: true }))
        setTimeout(() => setLt((v) => ({ ...v, say: true })), 700)
        setTimeout(() => setLt((v) => ({ ...v, say: false })), 2300)
        setTimeout(() => {
          router.push(href)
          setLt((v) => ({ ...v, out: true }))
        }, 3100)
        setTimeout(() => {
          setLt({ on: false, done: false, say: false, out: false, count: 0 })
          busy.current = false
        }, 4200)
      }
      requestAnimationFrame(frame)
    },
    [router],
  )

  // keep the browser's back button from leaving a stale overlay
  useEffect(() => {
    sheets.current.forEach((b) => b && (b.style.transform = 'translateY(100%)'))
  }, [])

  return (
    <TCtx.Provider value={{ go, loadTo }}>
      {children}
      <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden>
        {['#171717', 'linear-gradient(180deg,#cfcec8,#dddcd7)'].map((bg, i) => (
          <div
            key={i}
            ref={(el) => {
              sheets.current[i] = el
            }}
            className="absolute left-0 top-[-15vh] h-[130vh] w-full"
            style={{ background: bg, transform: 'translateY(100%)' }}
          />
        ))}
      </div>
      <SlashScreen s={lt} label="Loading" dots z="z-[150]" />
    </TCtx.Provider>
  )
}

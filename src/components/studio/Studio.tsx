'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useRaf } from '@/hooks/useRaf'
import { useWheelInput } from '@/hooks/useWheelInput'
import { ScrollStrip } from '@/components/ui/ScrollStrip'
import { IdCard } from './IdCard'
import { WallOfFame } from './WallOfFame'
import { BadgeWindow, type BadgeKind } from './BadgeWindow'

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const mix = (a: number, b: number, k: number) => a + (b - a) * k

/**
 * Studio: the ID card scene. Scrolling blends the background from charcoal through navy to blue and
 * lifts the Wall of Fame over it. Past the end, a progress strip loads the Contact page.
 */
export function Studio() {
  const router = useRouter()
  const [badge, setBadge] = useState<BadgeKind | null>(null)
  const badgeOpen = useRef(false)
  badgeOpen.current = badge !== null

  const scene = useRef<HTMLDivElement>(null)
  const wof = useRef<HTMLDivElement>(null)
  const head = useRef<HTMLDivElement>(null)
  const cards = useRef<HTMLDivElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLElement>(null)
  const cue = useRef<HTMLDivElement>(null)

  const sp = useRef(0) // scroll target (0..1)
  const spE = useRef(0) // eased
  const ex = useRef(0) // "load next page" progress
  const exT = useRef(0)
  const leaving = useRef(false)

  useWheelInput((dp) => {
    if (badgeOpen.current || leaving.current) return
    if (dp > 0 && sp.current >= 1) {
      ex.current = Math.min(1, ex.current + dp * 0.00035)
      exT.current = performance.now()
    } else if (dp < 0 && ex.current > 0) ex.current = Math.max(0, ex.current + dp * 0.0007)
    else sp.current = clamp(sp.current + dp * 0.0007)
  })

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') sp.current = 1
      if (e.key === 'ArrowUp' || e.key === 'PageUp') sp.current = 0
      if (e.key === 'Escape') setBadge(null)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])

  useRaf(() => {
    spE.current += (sp.current - spE.current) * 0.05
    const e = spE.current
    const Es = e * e * (3 - 2 * e)
    const k1 = Math.min(1, Es * 2)
    const k2 = Math.max(0, Es * 2 - 1)
    const w = wof.current
    if (w) {
      // charcoal -> navy -> blue as you scroll
      w.style.background = `rgb(${mix(mix(27, 10, k1), 21, k2) | 0},${mix(mix(27, 22, k1), 48, k2) | 0},${mix(mix(29, 120, k1), 208, k2) | 0})`
      w.style.opacity = String(Math.min(1, Es * 2.5))
      w.style.pointerEvents = e > 0.85 ? 'auto' : 'none'
      w.dataset.in = String(e > 0.6)
    }
    if (head.current) head.current.style.transform = `translateY(${(1 - Es) * 30}vh)`
    if (cards.current) cards.current.style.transform = `translateY(${(1 - Es) * 55}vh)`
    if (scene.current) scene.current.style.opacity = String(Math.max(0, 1 - Es * 2))
    if (cue.current) cue.current.style.opacity = String(Math.max(0, 1 - e * 3))

    if (performance.now() - exT.current > 450) ex.current += (0 - ex.current) * 0.05
    if (ex.current >= 1 && !leaving.current) {
      leaving.current = true
      router.push('/contact')
    }
    if (strip.current) strip.current.style.opacity = e > 0.9 ? '1' : '0'
    if (fill.current) fill.current.style.width = `${ex.current * 100}%`
  })

  return (
    <section className="fixed inset-0 animate-fadeIn">
      <IdCard rootRef={scene} />
      <div className="absolute inset-x-0 bottom-[4vh] px-6 text-center text-[13px] opacity-55 max-md:bottom-[calc(4vh+30px)] max-md:text-xs">Drag the card to stretch the ribbon. Tap to flip it.</div>
      <div ref={cue} className="absolute bottom-[4vh] right-[4vw] z-[2] text-[13px] opacity-60 max-md:inset-x-0 max-md:text-center">
        <span className="max-md:hidden">Scroll</span><span className="md:hidden">Swipe up</span> for Wall of Fame ↓
      </div>
      <WallOfFame wofRef={wof} headRef={head} cardsRef={cards} onOpen={setBadge} />
      <ScrollStrip rootRef={strip} fillRef={fill} />
      <BadgeWindow kind={badge} onClose={() => setBadge(null)} />
    </section>
  )
}

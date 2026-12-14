'use client'
import { useRef } from 'react'
import { DOCK_SKILLS } from '@/lib/data'
import { ICONS } from '@/lib/icons'
import { pointer } from '@/hooks/usePointer'
import { useRaf } from '@/hooks/useRaf'

const BASE = 44
const STEP = 54

/** Mac-style dock: the glass box stays put, only the logos magnify (with their neighbours) and show a name tooltip. */
export function SkillsDock() {
  const items = useRef<(HTMLElement | null)[]>([])
  const zoom = useRef<number[]>(DOCK_SKILLS.map(() => 1))
  const tip = useRef<HTMLDivElement>(null)

  useRaf(() => {
    const w = window.innerWidth
    const h = window.innerHeight
    // no magnification on phones: there is no hover, and the dock is sized to fit instead
    const near = w >= 768 && pointer.y > h - 170
    let total = 0
    DOCK_SKILLS.forEach((_, i) => {
      const x0 = w / 2 + (i - (DOCK_SKILLS.length - 1) / 2) * STEP
      const g = near ? Math.exp(-Math.pow((pointer.x - x0) / 90, 2)) : 0
      zoom.current[i] += (1 + 0.9 * g - zoom.current[i]) * 0.18
      total += (zoom.current[i] - 1) * BASE
    })
    let acc = 0
    let hi = -1
    let hz = 1.3
    DOCK_SKILLS.forEach((_, i) => {
      const e = items.current[i]
      if (!e) return
      const ex = (zoom.current[i] - 1) * BASE
      e.style.transform = `translateX(${acc - total / 2 + ex / 2}px) scale(${zoom.current[i]})`
      acc += ex
      if (zoom.current[i] > hz) {
        hz = zoom.current[i]
        hi = i
      }
    })
    const t = tip.current
    if (!t) return
    if (hi >= 0) {
      const r = items.current[hi]!.getBoundingClientRect()
      t.textContent = DOCK_SKILLS[hi].name
      t.style.left = `${r.left + r.width / 2}px`
      t.style.top = `${r.top - 34}px`
      t.style.opacity = '1'
    } else t.style.opacity = '0'
  })

  return (
    <>
      <div className="glass fixed bottom-[max(2.4vh,env(safe-area-inset-bottom))] left-1/2 z-[3] flex h-16 -translate-x-1/2 items-end gap-[10px] rounded-[20px] px-[58px] py-[10px] max-md:h-auto max-md:max-w-[94vw] max-md:items-center max-md:gap-[clamp(2px,1vw,8px)] max-md:rounded-[16px] max-md:px-[10px] max-md:py-2">
        {DOCK_SKILLS.map((s, i) => (
          <i
            key={s.name}
            ref={(el) => { items.current[i] = el }}
            className="grid h-[44px] w-[44px] flex-none origin-bottom place-items-center max-md:h-[clamp(24px,7.4vw,40px)] max-md:w-[clamp(24px,7.4vw,40px)]"
          >
            <svg viewBox="0 0 24 24" aria-label={s.name} className="block h-[77%] w-[77%] drop-shadow-[0_4px_5px_rgba(0,0,0,.28)]">
              <path d={ICONS[s.icon]} fill={s.color} />
            </svg>
          </i>
        ))}
      </div>
      <div
        ref={tip}
        className="pointer-events-none fixed z-50 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[rgba(30,30,32,.88)] px-[10px] py-[5px] text-xs text-white opacity-0 transition-opacity"
      />
    </>
  )
}

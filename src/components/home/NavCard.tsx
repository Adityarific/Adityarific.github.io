'use client'
import { useLayoutEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { NAV } from '@/lib/data'
import { cn } from '@/lib/cn'
import { useFloat } from '@/hooks/useFloat'
import { TransitionLink } from '@/components/chrome/TransitionLink'

/** Landing-page navigation: a macOS-style glass window, with a highlight that follows the hovered link. */
export function NavCard() {
  const card = useRef<HTMLElement>(null)
  const links = useRef<(HTMLAnchorElement | null)[]>([])
  const path = usePathname().replace(/\/$/, '') || '/'
  const [hl, setHl] = useState({ top: 0, h: 0, o: 0 })
  useFloat(card, 'translateY(-50%)', 2)

  const to = (i: number) => {
    const a = links.current[i]
    if (a) setHl({ top: a.offsetTop, h: a.offsetHeight, o: 1 })
  }
  const home = () => to(Math.max(0, NAV.findIndex((n) => n.href === path)))
  useLayoutEffect(home, [path]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <nav
      ref={card}
      onMouseLeave={home}
      className="glass fixed right-[4vw] top-1/2 z-[35] w-[250px] px-4 pb-4 pt-5"
    >
      <div className="absolute left-[18px] top-[17px] flex gap-[7px]">
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <i key={c} className="h-[11px] w-[11px] rounded-full shadow-[inset_0_0_0_.5px_rgba(0,0,0,.2)]" style={{ background: c }} />
        ))}
      </div>
      <h6 className="mb-[10px] mt-0 text-center text-[13px] font-bold">Navigation</h6>
      <span
        className="absolute inset-x-4 rounded-[14px] bg-white shadow-[0_6px_16px_rgba(0,0,0,.15)] transition-[top,height,opacity] duration-[450ms] ease-roll"
        style={{ top: hl.top, height: hl.h, opacity: hl.o }}
      />
      {NAV.map((n, i) => (
        <TransitionLink
          key={n.href}
          href={n.href}
          ref={(el) => { links.current[i] = el }}
          onMouseEnter={() => to(i)}
          className={cn(
            'group relative z-[1] my-2 block overflow-hidden rounded-[14px] bg-white/30 px-[14px] py-[11px] text-[14px] font-medium text-brand-ink transition-transform hover:-translate-x-1',
            path === n.href && 'bg-white !text-brand-red',
          )}
        >
          <span className="block h-[1.35em] overflow-hidden leading-[1.35em]">
            <span className="block transition-transform duration-500 ease-roll group-hover:-translate-y-1/2">
              <b className="block h-[1.35em] font-medium">{n.label}</b>
              <b className="block h-[1.35em] font-medium text-[#FF3B1D]">{n.label}</b>
            </span>
          </span>
        </TransitionLink>
      ))}
    </nav>
  )
}

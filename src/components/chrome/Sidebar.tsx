'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { NAV } from '@/lib/data'
import { cn } from '@/lib/cn'
import { useApp } from './AppProvider'
import { TransitionLink } from './TransitionLink'

/** Slide-out menu: oversized condensed type, letters rise in one by one, red slot-machine roll on hover. */
export function Sidebar() {
  const { menuOpen, setMenuOpen } = useApp()
  const path = usePathname().replace(/\/$/, '') || '/'

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [setMenuOpen])

  let k = 0
  return (
    <aside
      aria-label="Site menu"
      className={cn(
        'group/nav fixed right-0 top-0 z-[60] flex h-full w-[min(100vw,560px)] items-center bg-[#0A0A0A] px-12 shadow-[-30px_0_80px_rgba(0,0,0,.4)] max-md:px-8 transition-transform duration-[850ms] ease-wipe',
        menuOpen ? 'translate-x-0' : 'translate-x-[101%]',
      )}
    >
      <nav className="flex flex-col peer">
        {NAV.map((n) => {
          const chars = [...n.label.toUpperCase()].map((c) => ({ c, k: k++ }))
          const cur = path === n.href
          const line = (color: string) => (
            <b className={cn('block h-[.92em] whitespace-nowrap font-normal', color)}>
              {chars.map(({ c, k: kk }) => (
                <span
                  key={kk}
                  className="inline-block transition-transform duration-700"
                  style={{
                    transform: menuOpen ? 'none' : 'translateY(110%)',
                    transitionDelay: menuOpen ? `${0.5 + kk * 0.04}s` : '0s',
                    transitionTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
                  }}
                >
                  {c}
                </span>
              ))}
            </b>
          )
          return (
            <TransitionLink
              key={n.href}
              href={n.href}
              onClick={() => setMenuOpen(false)}
              className="group block h-[.92em] overflow-hidden font-display text-[clamp(44px,min(13vh,20vw),128px)] uppercase leading-[.92] tracking-[.01em] transition-opacity duration-500 [nav:hover_&]:opacity-35 hover:!opacity-100"
            >
              <span className="block transition-transform duration-[600ms] ease-roll group-hover:-translate-y-1/2">
                {line(cur ? 'text-[#5b5b5b]' : 'text-white')}
                {line(cur ? 'text-[#5b5b5b]' : 'text-[#FF3B1D]')}
              </span>
            </TransitionLink>
          )
        })}
      </nav>
    </aside>
  )
}

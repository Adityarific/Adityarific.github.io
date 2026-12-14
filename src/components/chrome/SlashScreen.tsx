'use client'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'

export type SlashState = { on: boolean; done: boolean; say: boolean; out: boolean; count: number }

/**
 * Full-screen black loader: a counter fills a bar, the bar turns into a slash,
 * then a line of text slides out from behind the slash. Used for both the first-load intro
 * and the Contact → Home loading transition.
 */
export function SlashScreen({ s, label, dots, z = 'z-[200]' }: { s: SlashState; label: string; dots?: boolean; z?: string }) {
  const inner = useRef<HTMLSpanElement>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    if (s.say && inner.current) setW(inner.current.offsetWidth + 24)
  }, [s.say])

  return (
    <div
      className={cn(
        'fixed inset-0 bg-black text-white transition-[opacity,transform] duration-[900ms] ease-wipe',
        z,
        s.on ? 'opacity-100' : 'pointer-events-none opacity-0',
        s.out && '-translate-y-full',
      )}
    >
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center">
        <div
          className={cn(
            'relative flex-none bg-[#262626] transition-all duration-[550ms] ease-roll',
            s.done ? 'h-16 w-3 rotate-[19deg] bg-white' : 'h-3 w-[120px]',
          )}
        >
          <i className="absolute inset-y-0 left-0 bg-white" style={{ width: `${s.count}%` }} />
        </div>
        <div
          className="slash-clip-left overflow-hidden whitespace-nowrap text-[clamp(18px,2.4vw,30px)] font-semibold leading-[1.3] transition-[width,margin] duration-[800ms] ease-roll"
          style={{ width: s.say ? w : 0, marginLeft: s.say ? 6 : 0 }}
        >
          <span ref={inner} className="inline-block pl-[26px]">
            {label}
            {dots && [0, 1, 2].map((i) => (
              <u key={i} className="animate-dots no-underline" style={{ animationDelay: `${i * 0.2}s` }}>.</u>
            ))}
          </span>
        </div>
      </div>
      <div className={cn('absolute bottom-[3vw] left-[3vw] text-[clamp(26px,3.6vw,52px)] font-bold leading-none tracking-[-0.03em] transition-opacity duration-500', s.done && 'opacity-0')}>
        {String(Math.round(s.count)).padStart(3, '0')}
      </div>
    </div>
  )
}

export const ease = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2)

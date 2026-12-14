'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { PAGE_LABEL } from '@/lib/data'
import { cn } from '@/lib/cn'
import { useApp } from './AppProvider'
import { TransitionLink } from './TransitionLink'

/** A piece of text that hides behind a "/" and slides out on hover (or while `open`). */
function ClipText({ text, open, hidden, id }: { text: string; open: boolean; hidden?: boolean; id: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [vars, setVars] = useState({ c: 0, f: 0 })
  useLayoutEffect(() => {
    const measure = () => {
      const kids = ref.current?.children
      if (!kids || !kids.length) return
      const a = kids[Math.min(2, kids.length - 1)] as HTMLElement
      const z = kids[kids.length - 1] as HTMLElement
      setVars({ c: a.offsetLeft + a.offsetWidth * 0.5, f: z.offsetLeft + z.offsetWidth + 6 })
    }
    measure()
    document.fonts?.ready.then(measure)
  }, [text])
  return (
    <>
      <span
        ref={ref}
        id={id}
        className={cn(
          'slash-clip relative inline-block h-[30px] overflow-hidden whitespace-nowrap leading-[30px] transition-[width,opacity] duration-700 ease-roll group-hover:!w-[var(--f)]',
          hidden && '!w-0 opacity-0',
        )}
        style={{ ['--c' as string]: `${vars.c}px`, ['--f' as string]: `${vars.f}px`, width: open ? vars.f : vars.c }}
      >
        {[...text].map((ch, i) => (
          <span key={i} className="inline-block">{ch}</span>
        ))}
      </span>
      <i className={cn('-ml-[5px] mr-3 h-[34px] w-[2px] flex-none rotate-[19deg] bg-current transition-all duration-700', hidden && '!m-0 !w-0 opacity-0')} />
    </>
  )
}

export function Brand() {
  const path = usePathname().replace(/\/$/, '') || '/'
  const { ready } = useApp()
  const [intro, setIntro] = useState(false)
  useEffect(() => {
    if (!ready) return
    const a = setTimeout(() => setIntro(true), 300)
    const b = setTimeout(() => setIntro(false), 2500)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [ready])
  return (
    <TransitionLink href="/" aria-label="Aditya Gupta, home" className="group flex h-[34px] items-center text-[22px] font-extrabold tracking-[-0.02em]">
      <ClipText id="brand-name" text="Aditya" open={intro} hidden={path !== '/'} />
      <ClipText id="brand-page" text={PAGE_LABEL[path] ?? 'Home'} open={intro} />
    </TransitionLink>
  )
}

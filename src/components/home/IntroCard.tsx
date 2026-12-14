'use client'
import { useRef } from 'react'
import { useFloat } from '@/hooks/useFloat'
import { TransitionLink } from '@/components/chrome/TransitionLink'

export function IntroCard() {
  const ref = useRef<HTMLDivElement>(null)
  useFloat(ref, '', 1)
  return (
    <div ref={ref} className="glass absolute bottom-[19vh] left-[4vw] z-[3] w-[309px] p-[18px] max-[860px]:hidden">
      <h5 className="mb-2 mt-0 text-center text-[15px] font-bold">Developer &amp; Builder</h5>
      <p className="mb-[14px] mt-0 text-[13px] leading-[1.55]">
        I build agentic AI projects and websites for local businesses. B.Tech CSE (AIML) student from Kanpur.
      </p>
      <TransitionLink
        href="/projects"
        className="block rounded-xl bg-white p-[11px] text-center text-[13px] font-medium text-brand-red shadow-[0_6px_16px_rgba(0,0,0,.12)] transition hover:-translate-y-0.5 hover:bg-brand-red hover:text-white"
      >
        See my work
      </TransitionLink>
    </div>
  )
}

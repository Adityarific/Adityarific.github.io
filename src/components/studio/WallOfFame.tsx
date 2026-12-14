'use client'
import type { RefObject } from 'react'
import type { BadgeKind } from './BadgeWindow'
import { GOOGLE_BADGES } from '@/lib/data'
import { useLeetSolved } from '@/components/ui/LeetSolved'

const CATS = (leet: string): { k: BadgeKind; n: string; t: string; s: string }[] => [
  { k: 'cert', n: '01', t: 'Certificates', s: 'Anthropic · AWS · DeepLearning.AI' },
  { k: 'google', n: '02', t: 'Google Badges', s: `${GOOGLE_BADGES.length} skill badges · Arcade top-tier reward` },
  { k: 'leet', n: '03', t: 'LeetCode', s: `${leet} problems solved` },
]

/**
 * Blue "Wall of Fame" layer. The parent (Studio) drives its background colour, opacity and the
 * rising motion through refs while you scroll, so this component stays purely presentational.
 */
export function WallOfFame({
  wofRef, headRef, cardsRef, onOpen,
}: {
  wofRef: RefObject<HTMLDivElement>
  headRef: RefObject<HTMLDivElement>
  cardsRef: RefObject<HTMLDivElement>
  onOpen: (k: BadgeKind) => void
}) {
  const leet = useLeetSolved()
  return (
    <div ref={wofRef} data-in="false" className="group/w pointer-events-none absolute inset-0 z-[5] overflow-hidden opacity-0">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
        <path pathLength={1} d="M-50 420C200 120 420 560 700 280S1000 140 1060 60" className="animate-lineFlow" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeDasharray=".3 .7" vectorEffect="non-scaling-stroke" opacity={0.9} />
        <path pathLength={1} d="M-50 520C260 300 480 640 760 360S1010 260 1060 200" className="animate-lineFlow [animation-direction:reverse] [animation-duration:13s]" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeDasharray=".3 .7" vectorEffect="non-scaling-stroke" opacity={0.5} />
      </svg>
      <div ref={headRef} className="absolute left-[6vw] top-[9vh] text-white max-md:right-[6vw] max-md:top-[12vh]">
        <h2 className="m-0 font-display text-[clamp(48px,min(9vw,17vh),150px)] font-normal leading-[.9] max-md:text-[clamp(44px,17vw,80px)]">WALL OF<br />FAME</h2>
        <p className="mt-4 text-[15px] opacity-80 max-md:mt-2 max-md:text-[13px]">Certificates, badges and problem-solving milestones.</p>
      </div>
      <div ref={cardsRef} className="absolute inset-x-0 bottom-[12vh] flex justify-center gap-[2.2vw] max-md:bottom-[13vh] max-md:flex-col max-md:items-center max-md:gap-3">
        {CATS(leet).map((c, i) => (
          <button
            key={c.k}
            onClick={() => onOpen(c.k)}
            className="relative box-border flex aspect-[4/5] w-[min(220px,24vw,27vh)] max-md:aspect-auto max-md:h-[min(15vh,120px)] max-md:w-[min(88vw,420px)] translate-y-[70px] rotate-[4deg] flex-col justify-end gap-[6px] rounded-[18px] border border-white/45 p-[18px] text-left text-white opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,.4),0_30px_60px_-10px_rgba(0,0,0,.55)] transition-[transform,opacity] duration-[800ms] ease-pop hover:!-translate-y-3 hover:!-rotate-[1.5deg] group-data-[in=true]/w:translate-y-0 group-data-[in=true]/w:rotate-0 group-data-[in=true]/w:opacity-100"
            style={{ background: 'radial-gradient(circle at 50% 30%,#3550ff,#0b1668)', transitionDelay: `${i * 0.1}s` }}
          >
            <i className="pointer-events-none absolute inset-[10px] rounded-xl border border-white/40" />
            <span className="absolute left-6 top-[22px] text-[13px] font-bold opacity-80 max-md:left-auto max-md:right-6">{c.n}</span>
            <b className="font-display text-[clamp(26px,3vw,40px)] font-normal leading-none max-md:text-[clamp(24px,7vw,32px)]">{c.t}</b>
            <small className="text-xs leading-[1.4] opacity-80">{c.s}</small>
          </button>
        ))}
      </div>
    </div>
  )
}

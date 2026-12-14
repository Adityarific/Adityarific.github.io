'use client'
import { asset } from '@/lib/asset'
import { WaveTitle } from './WaveTitle'
import { NavCard } from './NavCard'
import { IntroCard } from './IntroCard'
import { SkillsDock } from './SkillsDock'

/** Landing page: big title behind the seated man, glass cards and the skills dock. */
export function Hero() {
  return (
    <section className="fixed inset-0 animate-fadeIn">
      <div className="absolute inset-x-0 top-[11vh] z-[1] text-center">
        <WaveTitle text="PORTFOLIO" />
        <div className="mx-auto mt-[6px] flex w-[min(86vw,1250px)] text-[clamp(14px,2.6vw,38px)] tracking-[.02em]">
          <span>ADITYA GUPTA</span>
        </div>
      </div>
      <div className="absolute right-[30%] top-[42%] h-[34px] w-[34px] animate-float rounded-full bg-brand-amber max-md:right-[12%] max-md:top-[50%] max-md:h-6 max-md:w-6" />
      <div className="absolute bottom-[9vh] left-[52%] z-[3] h-[14px] w-[14px] bg-brand-red max-md:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset('/images/man.webp')}
        alt="A man reading behind a red book"
        className="absolute bottom-[6vh] left-1/2 z-[2] h-[70vh] max-w-[92vw] -translate-x-1/2 object-contain max-[860px]:h-[46vh] max-md:bottom-[calc(2.4vh+58px)] max-md:h-[min(44vh,105vw)]"
      />
      <IntroCard />
      <NavCard />
      <SkillsDock />
    </section>
  )
}

'use client'
import { asset } from '@/lib/asset'
import { SOCIALS } from '@/lib/data'
import { ICONS } from '@/lib/icons'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export function PostCard({ onPanel }: { onPanel: (k: 'rec' | 'awd' | 'about') => void }) {
  const stop = (fn: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation()
    fn()
  }
  return (
    <div className="glass relative block h-[330px] w-[min(700px,60vw)] max-[1099px]:w-[min(640px,82vw)] max-md:h-[300px] max-md:w-[88vw] max-md:max-w-[400px]">
      {/* paper-clip */}
      <i className="absolute -top-8 left-10 h-[52px] w-[30px] rounded-b-[18px] border-4 border-t-0 border-[#8d8d8d]" />

      {/* stamp: small in the corner, grows on hover / focus */}
      <div className="stamp-mask absolute left-[26px] top-[26px] z-[2] box-border w-[208px] origin-top-left scale-[.6] bg-[#f4f3ef] max-md:left-5 max-md:top-5 max-md:!scale-[.55] px-[9px] pb-[34px] pt-[9px] text-[#333] transition-transform duration-[600ms] ease-pop group-hover:scale-100 group-data-[focused=true]:scale-100">
        <div className="aspect-[4/5] overflow-hidden bg-[#c9c9c9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset('/images/aditya.jpg')} alt="Aditya Gupta" className="block h-full w-full object-cover grayscale contrast-[1.05]" />
        </div>
        <div className="absolute inset-x-[14px] bottom-[9px] flex items-center justify-between text-[10px] tracking-[.07em]">
          <b>ADITYA GUPTA</b>
          <svg viewBox="0 0 30 14" className="w-[26px]">
            <path d="M1 4q3.5-4 7 0t7 0 7 0 7 0M1 9q3.5-4 7 0t7 0 7 0 7 0M1 14q3.5-4 7 0t7 0 7 0 7 0" fill="none" stroke="#777" strokeWidth="1.3" />
          </svg>
        </div>
      </div>

      {/* postmark + cancellation lines */}
      <svg className="pointer-events-none absolute left-[196px] top-[26px] w-[110px] -rotate-[8deg] opacity-30 max-md:left-[150px] max-md:top-[60px] max-md:w-[90px]" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="#d9d9d9" strokeWidth="2" />
        <circle cx="60" cy="60" r="34" fill="none" stroke="#d9d9d9" strokeWidth="1.5" />
        <path id="pmp" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" fill="none" />
        <text fontSize="10.5" fill="#d9d9d9" letterSpacing="2.4">
          <textPath href="#pmp">KANPUR · UTTAR PRADESH · INDIA · </textPath>
        </text>
        <path d="M36 54h48M36 62h48M36 70h48" stroke="#d9d9d9" strokeWidth="2" />
      </svg>
      <svg className="pointer-events-none absolute left-[314px] top-[34px] w-[120px] opacity-30 max-md:hidden" viewBox="0 0 120 40">
        <path d="M0 8q10-8 20 0t20 0 20 0 20 0 20 0 20 0M0 20q10-8 20 0t20 0 20 0 20 0 20 0 20 0M0 32q10-8 20 0t20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#d9d9d9" strokeWidth="2" />
      </svg>

      {/* briefcase + trophy */}
      <div className="absolute right-4 top-4 z-[3] flex gap-2">
        {([['rec', 'Where I’ve studied and built', <path key="a" d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" />, <rect key="b" x="3" y="7" width="18" height="13" rx="2" />],
          ['awd', 'Achievements', <path key="c" d="M8 4h8v6a4 4 0 01-8 0V4zM8 6H4v1a3 3 0 003 3M16 6h4v1a3 3 0 01-3 3M12 14v4M8 21h8" />, null]] as const).map(([k, label, a, b]) => (
          <button
            key={k}
            aria-label={label}
            onClick={stop(() => onPanel(k))}
            className="grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-white/20 bg-white/[.07] p-0 text-[#ddd] transition hover:bg-white hover:text-[#111]"
          >
            <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" {...stroke}>{b}{a}</svg>
          </button>
        ))}
      </div>

      {/* socials */}
      <div className="absolute bottom-[78px] left-[250px] z-[3] flex gap-4 max-md:bottom-[72px] max-md:left-5">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            target={s.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="text-[#ddd] transition hover:-translate-y-0.5 hover:scale-110 hover:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <svg viewBox="0 0 24 24" className="block h-[19px] w-[19px] fill-current"><path d={ICONS[s.icon]} /></svg>
          </a>
        ))}
      </div>

      {/* footer */}
      <div className="absolute bottom-[18px] left-[250px] right-[22px] flex max-md:left-5 max-md:right-5 items-center justify-between border-t border-dashed border-white/25 pt-3 text-[11px] tracking-[.1em] text-[#bbb]">
        <button onClick={stop(() => onPanel('about'))} className="rounded-lg border-0 bg-[#f2f2f0] px-4 py-2 text-xs font-semibold text-[#161616]">
          About me
        </button>
        <span>KANPUR → INDIA</span>
      </div>
    </div>
  )
}

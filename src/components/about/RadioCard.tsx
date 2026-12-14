'use client'
import { audio } from '@/lib/audio'
import { cn } from '@/lib/cn'

const fmt = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`

export function RadioCard({ cur, elapsed }: { cur: number; elapsed: number }) {
  const on = cur >= 0
  return (
    <div className="dark-card flex w-[min(390px,46vw)] items-center gap-4 max-md:w-[44vw] max-md:flex-col max-md:items-stretch max-md:gap-2 max-md:p-3">
      <div className="relative h-[130px] w-[140px] flex-none max-md:mx-auto max-md:h-[100px] max-md:w-[108px] max-md:[&>div]:mt-1 max-md:[&>div]:h-[88px] max-md:[&>div]:w-[88px] max-md:[&>i]:h-[70px]">
        <div
          className={cn('mt-[9px] h-[112px] w-[112px] animate-spin360 rounded-full shadow-[0_0_0_5px_#2b2b30,0_12px_26px_rgba(0,0,0,.6)]', !on && '[animation-play-state:paused]')}
          style={{
            background: 'repeating-radial-gradient(circle,#09090a 0 2px,#1c1c20 3px 4px)',
          }}
        >
          <span className="absolute inset-0 rounded-full" style={{ background: 'conic-gradient(transparent,rgba(255,255,255,.14) 10%,transparent 25%,transparent 50%,rgba(255,255,255,.14) 60%,transparent 75%)' }} />
          <span className="absolute inset-[32%] rounded-full" style={{ background: 'radial-gradient(#111 0 3px,#d12f1c 4px)' }} />
        </div>
        <i
          className={cn(
            'absolute right-[6px] top-[6px] h-[88px] w-[5px] origin-[50%_5px] rounded-[3px] bg-gradient-to-b from-[#e6e6e6] to-[#8a8a8a] transition-transform duration-1000',
            on ? 'rotate-[10deg]' : '-rotate-[30deg]',
          )}
        >
          <span className="absolute -bottom-[6px] -left-1 h-4 w-[13px] rounded-[3px] bg-[#cfcfcf]" />
        </i>
      </div>
      <div className="min-w-0 flex-1">
        <small className="block text-[11px] tracking-[.09em] opacity-55">{on ? 'RADIO::ON AIR' : 'RADIO::OFF-AIR'}</small>
        <b className="text-[15px] leading-tight max-md:text-[13px]">{on ? audio.tracks[cur].name : 'Tap to tune in'}</b>
        <small className="block text-[11px] tracking-[.09em] opacity-55">{on ? audio.tracks[cur].sub : 'Pick a track'}</small>
        <div className="my-[9px] mb-[5px] h-[3px] rounded-sm bg-white/20">
          <i className="block h-full rounded-sm bg-[#e9e9ea]" style={{ width: `${on ? (elapsed / 180) * 100 : 0}%` }} />
        </div>
        <small className="flex justify-between text-[11px] tracking-[.09em] opacity-55">
          <span>{fmt(on ? elapsed : 0)}</span>
          <span>-{fmt(on ? 180 - elapsed : 180)}</span>
        </small>
        <div className="mt-2 flex h-[14px] items-end gap-[2px]">
          {[0, 0.15, 0.3, 0.1, 0.25].map((d, i) => (
            <i key={i} className={cn('block h-1 w-[3px] rounded-[1px] bg-[#e9e9ea]', on && 'animate-eq')} style={{ animationDelay: `${d}s` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

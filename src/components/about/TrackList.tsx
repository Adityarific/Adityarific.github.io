'use client'
import { audio } from '@/lib/audio'
import { cn } from '@/lib/cn'

/** Text-only track list that staggers in beside the radio card. */
export function TrackList({ open, cur, onPlay }: { open: boolean; cur: number; onPlay: (i: number) => void }) {
  return (
    <div
      className={cn(
        'fixed left-[calc(36vw+300px)] top-1/2 z-[58] w-[300px] -translate-y-1/2 text-[#eee] transition-transform duration-500 ease-pop max-[900px]:bottom-[11vh] max-[900px]:left-1/2 max-[900px]:top-auto max-[900px]:-translate-x-1/2 max-[900px]:translate-y-0 max-md:bottom-[calc(5vh+54px)] max-md:w-[86vw]',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
    >
      <small className={cn('block pb-4 text-[10px] tracking-[.12em] transition-opacity duration-500', open ? 'opacity-55' : 'opacity-0')}>TRACKS · MADE IN YOUR BROWSER</small>
      <div className="group/list">
        {audio.tracks.map((t, i) => (
          <button
            key={t.name}
            onClick={() => onPlay(i)}
            className={cn(
              'group/item block w-full border-0 bg-transparent py-2 text-left transition-[opacity,transform] duration-700 ease-pop',
              open ? 'translate-x-0' : 'translate-x-[26px]',
              !open ? 'opacity-0' : i === cur ? 'opacity-100' : 'opacity-50 hover:!opacity-100 hover:translate-x-[10px] group-hover/list:opacity-25',
            )}
            style={{ transitionDelay: open ? `${i * 80 + 220}ms` : '0ms' }}
          >
            <b className="block text-[clamp(24px,2.6vw,38px)] font-medium leading-[1.1] tracking-[-0.03em]">
              {i === cur && <span className="mb-1 mr-3 inline-block h-[9px] w-[9px] animate-pulseDot rounded-full bg-[#ff5a2a]" />}
              {t.name}
            </b>
            <span className="mt-0.5 block text-[11px] tracking-[.08em] opacity-55">{t.sub}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

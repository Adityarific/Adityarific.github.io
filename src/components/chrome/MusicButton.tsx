'use client'
import { audio } from '@/lib/audio'
import { cn } from '@/lib/cn'
import { useApp } from './AppProvider'
import { usePathname } from 'next/navigation'

/** Toggles the quiet lo-fi background loop. Sits left of the menu button (top-right on Home). */
export function MusicButton() {
  const { musicOn, setMusicOn } = useApp()
  const home = (usePathname().replace(/\/$/, '') || '/') === '/'
  return (
    <button
      aria-label="Toggle music"
      onClick={() => {
        const on = !musicOn
        setMusicOn(on)
        // a track chosen on the About page owns the speakers while it plays
        if (on && audio.current < 0) audio.setAmbient(true)
        else if (!on) audio.setAmbient(false)
      }}
      className={cn(
        'fixed top-[22px] z-40 flex h-[42px] w-[46px] items-center justify-center gap-[3px] rounded-[21px] border border-[var(--bd)] bg-[var(--glass)] p-0 backdrop-blur-[14px] transition-all',
        home ? 'right-7' : 'right-[84px]',
      )}
    >
      {[0, 0.2, 0.4, 0.1].map((d, i) => (
        <i
          key={i}
          className={cn('block h-[6px] w-[3px] rounded-sm bg-[var(--fg)]', musicOn ? 'animate-eq opacity-100' : 'opacity-60')}
          style={{ animationDelay: `${d}s` }}
        />
      ))}
    </button>
  )
}

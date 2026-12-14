'use client'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/cn'
import { Brand } from './Brand'
import { MusicButton } from './MusicButton'
import { useApp } from './AppProvider'

/** Top bar: brand (left), music + hamburger (right). The hamburger is hidden on Home, which has its own nav card. */
export function Navbar() {
  const { menuOpen, setMenuOpen } = useApp()
  const home = (usePathname().replace(/\/$/, '') || '/') === '/'
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center px-7 py-[22px]">
        <div className="pointer-events-auto"><Brand /></div>
      </header>
      <MusicButton />
      <button
        aria-label="Menu"
        data-menu-btn
        onClick={() => setMenuOpen(!menuOpen)}
        className={cn(
          'fixed right-7 top-[22px] z-[70] grid h-[42px] w-[46px] place-content-center gap-[5px] rounded-[21px] border border-[var(--bd)] bg-[var(--glass)] p-0 backdrop-blur-[14px] transition-opacity duration-300',
          home && 'pointer-events-none opacity-0',
          menuOpen && '!border-transparent !bg-transparent !backdrop-blur-none',
        )}
      >
        {[0, 1, 2].map((i) => (
          <i
            key={i}
            className={cn(
              'block h-[2px] w-5 bg-[var(--fg)] transition-all duration-500 ease-roll',
              menuOpen && '!bg-white',
              menuOpen && i === 0 && 'translate-y-[7px] rotate-45',
              menuOpen && i === 1 && 'opacity-0',
              menuOpen && i === 2 && '-translate-y-[7px] -rotate-45',
            )}
          />
        ))}
      </button>
    </>
  )
}

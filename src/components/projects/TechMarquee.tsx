import { TECH_MARQUEE } from '@/lib/data'
import { ICONS } from '@/lib/icons'
import { cn } from '@/lib/cn'

function Row({ names, reverse }: { names: string[]; reverse?: boolean }) {
  const items = [...names, ...names, ...names, ...names]
  return (
    <div className="edge-fade mb-3 overflow-hidden">
      <div className={cn('flex w-max animate-marquee gap-14', reverse && '[animation-direction:reverse]')}>
        {items.map((n, i) => (
          <span key={i} className="flex items-center gap-[10px] whitespace-nowrap text-sm font-medium opacity-85">
            <svg viewBox="0 0 24 24" className="h-[26px] w-[26px] fill-white"><path d={ICONS[n]} /></svg>
            {n}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Two rows of technology logos scrolling in opposite directions. */
export function TechMarquee({ hidden }: { hidden: boolean }) {
  const h = Math.ceil(TECH_MARQUEE.length / 2)
  return (
    <div className={cn('pointer-events-none absolute inset-x-0 bottom-[3vh] text-white transition-opacity duration-500', hidden && 'opacity-0')}>
      <small className="block px-[4vw] pb-[10px] text-[11px] tracking-[.16em] opacity-55">TECHNOLOGIES I WORK WITH</small>
      <Row names={TECH_MARQUEE.slice(0, h)} />
      <Row names={TECH_MARQUEE.slice(h)} reverse />
    </div>
  )
}

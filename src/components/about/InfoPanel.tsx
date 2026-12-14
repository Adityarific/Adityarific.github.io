'use client'
import { ABOUT_PARAGRAPHS, ACHIEVEMENT_ROWS, LEET_LIVE, RECORD_ROWS, type Row } from '@/lib/data'
import { LeetSolved } from '@/components/ui/LeetSolved'
import { cn } from '@/lib/cn'

export type PanelKind = 'rec' | 'awd' | 'about'

const TITLES: Record<PanelKind, [string, string]> = {
  rec: ['THE RECORD::', 'Where I’ve studied and built.'],
  awd: ['ACHIEVEMENTS::', 'What the work picked up.'],
  about: ['FILE:: ABOUT', 'Hey, you pulled my file.'],
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <>
      {rows.map((r, i) => {
        const head = i === 0 || (!r[1] && !r[2])
        return (
          <div
            key={i}
            className={cn(
              'grid grid-cols-[1.6fr_1fr_auto] items-center gap-3 border-t border-white/10 py-[10px] text-[13px]',
              head && 'border-t-0 pt-[18px] text-[10px] tracking-[.14em] opacity-55',
            )}
          >
            <span>{r[0]}</span>
            {[r[1], r[2]].map((c, j) => c && (
              <u key={j} className={cn('justify-self-end no-underline', !head && 'rounded-md bg-white/[.08] px-[9px] py-[3px] text-[11px] text-[#d4d4d8]')}>{c === LEET_LIVE ? <LeetSolved /> : c}</u>
            ))}
          </div>
        )
      })}
    </>
  )
}

/** Dark dossier window used by the briefcase, trophy and "About me" buttons. */
export function InfoPanel({ kind, onClose }: { kind: PanelKind | null; onClose: () => void }) {
  const open = kind !== null
  const k = kind ?? 'about'
  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn(
        'fixed inset-0 z-[76] grid place-items-center bg-black/55 backdrop-blur-[6px] transition-opacity duration-300',
        open ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <div
        className={cn(
          'relative max-h-[84vh] w-[min(640px,92vw)] overflow-auto rounded-2xl border border-white/10 bg-[#141416] px-7 pb-6 pt-[26px] text-[#eee] shadow-[0_40px_90px_rgba(0,0,0,.7)] transition-transform duration-[450ms] ease-pop',
          open ? 'scale-100 translate-y-0' : 'translate-y-4 scale-[.94]',
        )}
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 h-8 w-8 rounded-lg border border-white/20 bg-white/[.06]">✕</button>
        <small className="text-[10px] tracking-[.14em] opacity-55">{TITLES[k][0]}</small>
        <h3 className="mb-[18px] mr-10 mt-[10px] text-[clamp(28px,4.4vw,44px)] font-medium leading-[1.05] tracking-[-0.03em]">{TITLES[k][1]}</h3>
        {k === 'about' ? (
          <div key={String(open)}>
            {ABOUT_PARAGRAPHS.map((p, i) => (
              <p key={i} className="mb-[14px] mt-0 animate-rise text-sm leading-[1.65] text-[#d6d6da]" style={{ animationDelay: `${0.25 + i * 0.13}s` }}>{p}</p>
            ))}
            <div className="mt-[18px] -rotate-3 animate-rise font-hand text-[46px] font-semibold leading-none text-[#f2f2f0]" style={{ animationDelay: '.7s' }}>Aditya Gupta</div>
          </div>
        ) : (
          <Rows rows={k === 'rec' ? RECORD_ROWS : ACHIEVEMENT_ROWS} />
        )}
      </div>
    </div>
  )
}

'use client'
import { PROJECTS } from '@/lib/data'
import { Thumb } from '@/components/ui/Thumbs'
import { cn } from '@/lib/cn'

/** Details window for a project: thumbnail, bullets, tech chips and a GitHub button. */
export function ProjectModal({ index, onClose }: { index: number | null; onClose: () => void }) {
  const open = index !== null
  const p = PROJECTS[index ?? 0]
  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn('fixed inset-0 z-[75] grid place-items-center bg-black/55 backdrop-blur-[6px] transition-opacity duration-300', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
    >
      <div className={cn('flex max-h-[84vh] w-[min(900px,92vw)] flex-col overflow-hidden rounded-2xl border border-white/[.14] bg-[#101114] text-[#eee] shadow-[0_40px_90px_rgba(0,0,0,.7)] transition-transform duration-[450ms] ease-pop', open ? 'translate-y-0 scale-100' : 'translate-y-5 scale-[.92]')}>
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}
          <b className="flex-1 text-center text-[13px] font-semibold">{p.title}</b>
          <button onClick={onClose} aria-label="Close" className="text-base text-[#ddd]">✕</button>
        </div>
        <div className="overflow-auto p-5">
          <div className="mb-4 h-[200px] overflow-hidden rounded-xl [&_svg]:block [&_svg]:h-full [&_svg]:w-full"><Thumb name={p.thumb} /></div>
          <ul className="mb-[14px] list-disc pl-[18px] text-sm leading-[1.6]">
            {p.bullets.map((b) => <li key={b} className="mb-[6px]">{b}</li>)}
          </ul>
          <div>{p.tech.map((t) => <u key={t} className="mb-[6px] mr-[6px] inline-block rounded-full bg-white/10 px-[10px] py-1 text-[11px] no-underline">{t}</u>)}</div>
          <div className="mt-[14px] flex items-center justify-between text-[13px]">
            {p.repo ? (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="rounded-[9px] bg-white px-4 py-[9px] font-semibold text-[#111]">View on GitHub ↗</a>
            ) : (
              <span className="opacity-55">Repository link coming soon</span>
            )}
            <em className="not-italic opacity-60">{p.year}</em>
          </div>
        </div>
      </div>
    </div>
  )
}

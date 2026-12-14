'use client'
import { CERTIFICATES, GOOGLE_BADGES, GOOGLE_PROFILE, LEETCODE_BADGES, LEETCODE_URL, LEETCODE_USER, type Fame } from '@/lib/data'
import { asset } from '@/lib/asset'
import { LeetSolved } from '@/components/ui/LeetSolved'
import { cn } from '@/lib/cn'

export type BadgeKind = 'cert' | 'google' | 'leet'
const TITLES: Record<BadgeKind, string> = { cert: 'Certificates', google: 'Google Skill Badges', leet: 'LeetCode' }

/** Remote badge images are used as-is; local ones get the GitHub Pages base path. */
const src = (p: string) => (p.startsWith('http') ? p : asset(p))

const Row = ({ children, dim }: { children: React.ReactNode; dim?: boolean }) => (
  <div className={cn('col-span-full flex items-center justify-between gap-[14px] rounded-xl border border-white/10 bg-[#17181d] px-[18px] py-4 text-sm', dim && 'text-[13px] opacity-65')}>{children}</div>
)
const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full border border-[#9db4ff]/40 px-3 py-1 text-xs text-[#9db4ff] transition-colors hover:bg-[#9db4ff]/15">{children} ↗</a>
)

/** A single certificate / badge row: optional image, title, issuer and a "Verify" link. */
const FameRow = ({ f, tag }: { f: Fame; tag: string }) => (
  <Row>
    <div className="flex items-center gap-3">
      {f.image && <img src={src(f.image)} alt="" className="h-11 w-11 rounded-lg object-contain" />}
      <div><b>{f.title}</b>{f.issuer && <small className="mt-1 block opacity-60">{f.issuer}</small>}</div>
    </div>
    {f.url ? <Ext href={f.url}>Verify</Ext> : <span className="text-xs opacity-70">{tag}</span>}
  </Row>
)

/** Square badge tile: links to the badge page when a url is given. */
const Tile = ({ f }: { f: Fame }) => {
  const body = (
    <>
      {f.image ? <img src={src(f.image)} alt={f.title} loading="lazy" className="h-[62%] w-[62%] object-contain" /> : <span className="text-2xl">🏅</span>}
      <span className="line-clamp-2 px-1 text-[10.5px] leading-tight opacity-80">{f.title}</span>
    </>
  )
  const cls = 'flex aspect-square flex-col items-center justify-center gap-2 rounded-[14px] border border-white/15 bg-gradient-to-br from-[#1d1f26] to-[#13141a] p-2 text-center transition-transform hover:-translate-y-1'
  const tip = f.date ? `${f.title} · earned ${f.date}` : f.title
  return f.url ? <a href={f.url} title={tip} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a> : <div title={tip} className={cls}>{body}</div>
}

/** macOS-style window listing certificates / badges. Content comes from the Wall of Fame block in src/lib/data.ts. */
export function BadgeWindow({ kind, onClose }: { kind: BadgeKind | null; onClose: () => void }) {
  const open = kind !== null
  const k = kind ?? 'cert'
  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn('fixed inset-0 z-[75] grid place-items-center bg-black/55 backdrop-blur-[6px] transition-opacity duration-300', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
    >
      <div className={cn('flex h-[min(620px,80vh)] w-[min(900px,92vw)] flex-col max-md:h-auto max-md:max-h-[84vh] overflow-hidden rounded-2xl border border-white/[.14] bg-[#101114] text-[#eee] shadow-[0_40px_90px_rgba(0,0,0,.7)] transition-transform duration-[450ms] ease-pop', open ? 'translate-y-0 scale-100' : 'translate-y-5 scale-[.92]')}>
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}
          <b className="flex-1 text-center text-[13px] font-semibold">{TITLES[k]}</b>
          <button onClick={onClose} aria-label="Close" className="border-0 bg-transparent text-base text-[#ddd]">✕</button>
        </div>
        <div className="grid auto-rows-max grid-cols-[repeat(auto-fill,minmax(118px,1fr))] content-start gap-[14px] overflow-auto p-5 max-md:grid-cols-3 max-md:gap-2 max-md:p-3">
          {k === 'cert' && CERTIFICATES.map((c) => <FameRow key={c.title} f={c} tag="Certificate" />)}
          {k === 'google' && (
            <>
              <Row>
                <div><b>{GOOGLE_BADGES.length} Google Skills badges</b><small className="mt-1 block opacity-60">Google Arcade top-tier reward · tap a badge to verify it</small></div>
                {GOOGLE_PROFILE && <Ext href={GOOGLE_PROFILE}>View all badges</Ext>}
              </Row>
              {GOOGLE_BADGES.map((b) => <Tile key={b.title} f={b} />)}
            </>
          )}
          {k === 'leet' && (
            <>
              <Row>
                <div><b><LeetSolved /></b><small className="mt-1 block opacity-60">Pattern-based Data Structures and Algorithms</small></div>
                <Ext href={LEETCODE_URL}>Profile</Ext>
              </Row>
              <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer" className="col-span-full block overflow-hidden rounded-xl border border-white/10">
                {/* Live stats card, refreshed by leetcard.jacoblin.cool from the public LeetCode profile. */}
                <img src={`https://leetcard.jacoblin.cool/${LEETCODE_USER}?theme=dark&font=Inter&ext=heatmap`} alt="LeetCode stats" loading="lazy" className="w-full" />
              </a>
              {LEETCODE_BADGES.map((b) => <Tile key={b.title} f={b} />)}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// Illustrated project thumbnails. Swap these for real screenshots (next/image) when you have them.
export type ThumbKey = 'rag' | 'yt' | 'leaf' | 'graph'

function RagThumb() {
  return (
    <svg viewBox="0 0 212 134"><rect width="212" height="134" fill="#0f1f1a"/><rect x="14" y="20" width="44" height="54" rx="6" fill="#2c4a3f" transform="rotate(-6 36 47)"/><rect x="22" y="34" width="44" height="54" rx="6" fill="#3b6455"/><path d="M32 52h26M32 62h20M32 72h24" stroke="#9fd6c2" strokeWidth="3" strokeLinecap="round"/><path d="M74 62h26" stroke="#7bd4b0" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round"/><rect x="108" y="16" width="92" height="104" rx="10" fill="#142a22" stroke="#2f5a49"/><rect x="116" y="26" width="58" height="22" rx="8" fill="#2f5a49"/><rect x="134" y="56" width="58" height="22" rx="8" fill="#7bd4b0"/><rect x="116" y="86" width="44" height="22" rx="8" fill="#2f5a49"/><g fill="#7bd4b0" opacity=".7"><circle cx="30" cy="104" r="3"/><circle cx="46" cy="112" r="3"/><circle cx="62" cy="102" r="3"/><circle cx="78" cy="110" r="3"/></g></svg>
  )
}

function YtThumb() {
  return (
    <svg viewBox="0 0 212 134"><rect width="212" height="134" fill="#1a1010"/><rect x="14" y="14" width="120" height="68" rx="8" fill="#2b1a1a"/><rect x="62" y="34" width="28" height="20" rx="6" fill="#ff3b30"/><path d="M72 38l12 6-12 6z" fill="#fff"/><rect x="14" y="70" width="120" height="4" rx="2" fill="#4a2a2a"/><rect x="14" y="70" width="52" height="4" rx="2" fill="#ff3b30"/><path d="M14 98h104M14 110h86M14 122h96" stroke="#e8c4c0" strokeWidth="3" strokeLinecap="round"/><rect x="146" y="14" width="52" height="106" rx="8" fill="#241616" stroke="#5a3030"/><path d="M160 36h24M160 50h18M160 64h22M160 78h14" stroke="#ff8a80" strokeWidth="3" strokeLinecap="round"/><circle cx="172" cy="100" r="9" fill="#ff3b30" opacity=".85"/></svg>
  )
}

function LeafThumb() {
  return (
    <svg viewBox="0 0 212 134"><rect width="212" height="134" fill="#0f1c10"/><path d="M106 118C40 100 38 40 106 14c68 26 66 86 0 104z" fill="#2f7d32"/><path d="M106 22v96" stroke="#1b4d1e" strokeWidth="3"/><g fill="#8a5a1f"><circle cx="86" cy="52" r="7"/><circle cx="122" cy="70" r="9"/><circle cx="92" cy="88" r="5"/></g><rect x="108" y="54" width="34" height="34" rx="4" fill="none" stroke="#ffd54f" strokeWidth="2" strokeDasharray="5 3"/><rect x="108" y="40" width="58" height="14" rx="4" fill="#ffd54f"/><path d="M114 47h30" stroke="#3a2c00" strokeWidth="3" strokeLinecap="round"/></svg>
  )
}

function GraphThumb() {
  return (
    <svg viewBox="0 0 212 134"><rect width="212" height="134" fill="#14122b"/><path d="M40 40L90 24M90 24L150 50M40 40L70 92M70 92L130 100M130 100L150 50M90 24L70 92M150 50L180 90M130 100L180 90" stroke="#6b63d6" strokeWidth="2"/><g fill="#2a2660" stroke="#8a82ff" strokeWidth="2"><circle cx="40" cy="40" r="9"/><circle cx="90" cy="24" r="9"/><circle cx="70" cy="92" r="9"/><circle cx="130" cy="100" r="9"/><circle cx="180" cy="90" r="9"/></g><circle cx="150" cy="50" r="12" fill="#8a82ff"/><rect x="14" y="112" width="84" height="16" rx="8" fill="#26a269"/><path d="M26 120l4 4 8-8" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round"/><path d="M46 120h40" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></svg>
  )
}

const MAP: Record<ThumbKey, () => JSX.Element> = {
  rag: RagThumb,
  yt: YtThumb,
  leaf: LeafThumb,
  graph: GraphThumb,
}

export function Thumb({ name }: { name: ThumbKey }) {
  const C = MAP[name]
  return <C />
}

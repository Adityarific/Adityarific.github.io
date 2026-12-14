'use client'
import { useEffect, useState } from 'react'

/** Decorative telemetry card: live Kanpur clock + a random "activity" grid (generated after mount). */
export function TeleCard() {
  const [time, setTime] = useState('--:--:--')
  const [cells, setCells] = useState<number[]>([])
  useEffect(() => {
    setCells(Array.from({ length: 126 }, () => { const r = Math.random(); return r < 0.45 ? 50 + Math.random() * 30 : r < 0.72 ? 110 : 200 + Math.random() * 40 }))
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' }) + ' IST')
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="dark-card w-[min(330px,40vw)] max-md:w-[44vw] max-md:p-3">
      <small className="block text-[11px] tracking-[.09em] opacity-55">TELEMETRY::LIVE</small>
      <div className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-[5px] text-xs max-md:grid-cols-1 max-md:gap-y-0 max-md:text-[10.5px] max-md:[&>b]:mt-[6px] max-md:[&>b]:text-[9px]">
        <b className="font-normal opacity-50">LOCAL::</b><span>{time}</span>
        <b className="font-normal opacity-50">POS::</b><span>N 26°27′ / E 80°21′</span>
        <b className="font-normal opacity-50">BASE::</b><span>Kanpur, India</span>
        <b className="font-normal opacity-50">FOCUS::</b><span>Agentic AI + web</span>
      </div>
      <small className="mt-3 block text-[11px] tracking-[.09em] opacity-55">ACTIVITY::</small>
      <div className="mt-2 grid grid-cols-[repeat(18,1fr)] gap-[3px]">
        {cells.map((g, i) => (
          <i key={i} className="aspect-square rounded-sm" style={{ background: `rgb(${g | 0},${g | 0},${g | 0})` }} />
        ))}
      </div>
    </div>
  )
}

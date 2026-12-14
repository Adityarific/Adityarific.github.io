'use client'
import type { RefObject } from 'react'

/** "KEEP SCROLLING TO LEARN MORE … NEXT PAGE ——" strip; the parent drives `fillRef` width and `rootRef` opacity. */
export function ScrollStrip({ rootRef, fillRef }: { rootRef: RefObject<HTMLDivElement>; fillRef: RefObject<HTMLElement> }) {
  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[29] flex items-end justify-between px-[4vw] pb-[3vh] pt-[26px] text-[10px] font-medium tracking-[.12em] text-white opacity-0 transition-opacity duration-500"
      style={{ background: 'linear-gradient(transparent,rgba(8,16,100,.92) 55%)' }}
    >
      <small>KEEP SCROLLING<br />TO LEARN MORE</small>
      <span className="flex items-center gap-[14px]">
        NEXT PAGE
        <em className="relative block h-[2px] w-[150px] bg-white/30">
          <i ref={fillRef as RefObject<HTMLElement>} className="absolute left-0 top-0 block h-[2px] w-0 bg-white" />
        </em>
      </span>
    </div>
  )
}

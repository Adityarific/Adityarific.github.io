'use client'
import { useEffect, useState } from 'react'

/** Phone-width breakpoint shared by layouts whose positions are computed in JS (Tailwind's `md` = 768px). */
export const MOBILE_QUERY = '(max-width: 767px)'

/** True on phone-width screens. Starts false (static export renders the desktop layout) and updates after mount. */
export const useIsMobile = () => useMedia(MOBILE_QUERY)

/** True while the media query matches. */
export function useMedia(query: string) {
  const [m, setM] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setM(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return m
}

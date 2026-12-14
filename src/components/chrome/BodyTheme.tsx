'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/** Home is light, Contact is blue, everything else is the textured dark theme. */
export function BodyTheme() {
  const path = usePathname()
  useEffect(() => {
    const p = path.replace(/\/$/, '') || '/'
    document.body.dataset.theme = p === '/' ? 'light' : p === '/contact' ? 'contact' : 'dark'
  }, [path])
  return null
}

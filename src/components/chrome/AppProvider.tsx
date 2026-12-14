'use client'
import { createContext, useContext, useState, type ReactNode } from 'react'

type Ctx = {
  /** true once the first-load intro has finished */
  ready: boolean
  setReady: (v: boolean) => void
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
  musicOn: boolean
  setMusicOn: (v: boolean) => void
}

const AppCtx = createContext<Ctx | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  return <AppCtx.Provider value={{ ready, setReady, menuOpen, setMenuOpen, musicOn, setMusicOn }}>{children}</AppCtx.Provider>
}

export function useApp() {
  const c = useContext(AppCtx)
  if (!c) throw new Error('useApp must be used inside <AppProvider>')
  return c
}

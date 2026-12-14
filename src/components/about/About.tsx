'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { audio } from '@/lib/audio'
import { FloatCard } from '@/components/ui/FloatCard'
import { useApp } from '@/components/chrome/AppProvider'
import { PostCard } from './PostCard'
import { TeleCard } from './TeleCard'
import { RadioCard } from './RadioCard'
import { TrackList } from './TrackList'
import { InfoPanel, type PanelKind } from './InfoPanel'
import { useRadio } from './useRadio'

const POST = 0
const TELE = 1
const DECK = 2

/** About: three floating cards. Click one to bring it forward; the radio card also opens a track list. */
export function About() {
  const { musicOn } = useApp()
  const [focus, setFocus] = useState<number | null>(null)
  const [panel, setPanel] = useState<PanelKind | null>(null)
  const radio = useRadio()

  const focusRef = useRef<number | null>(null)
  focusRef.current = focus

  const close = useCallback(() => {
    setPanel(null)
    if (focusRef.current === DECK && audio.current >= 0) {
      radio.stop()
      if (musicOn) audio.setAmbient(true) // back to the calm background loop
    }
    setFocus(null)
  }, [radio, musicOn])

  const select = (i: number) => {
    if (focus === DECK && i !== DECK && audio.current >= 0) {
      radio.stop()
      if (musicOn) audio.setAmbient(true)
    }
    setFocus(i)
  }

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [close])

  // leaving the page ends any chosen track
  useEffect(
    () => () => {
      if (audio.current >= 0) audio.stop()
    },
    [],
  )

  const any = focus !== null
  const common = { anyFocused: any, onClick: () => undefined }
  return (
    <section onClick={(e) => e.target === e.currentTarget && close()} className="fixed inset-0 animate-fadeIn">
      <FloatCard x={50} y={36} depth={1} rot={-1.4} focused={focus === POST} maxScale={1.22} {...common} onClick={() => select(POST)}>
        <PostCard onPanel={(k) => { setPanel(k); select(POST) }} />
      </FloatCard>
      <FloatCard x={21} y={73} depth={1.5} rot={1} focused={focus === TELE} maxScale={1.7} {...common} onClick={() => select(TELE)}>
        <TeleCard />
      </FloatCard>
      <FloatCard x={79} y={71} depth={1.9} rot={-0.8} focused={focus === DECK} focusAt={0.36} maxScale={1.45} {...common} onClick={() => select(DECK)}>
        <RadioCard cur={radio.cur} elapsed={radio.elapsed} />
      </FloatCard>

      <TrackList open={focus === DECK} cur={radio.cur} onPlay={radio.play} />
      <InfoPanel kind={panel} onClose={() => setPanel(null)} />

      <button
        aria-label="Close card"
        onClick={close}
        className={`fixed bottom-[5vh] left-1/2 z-[45] -ml-[21px] h-[42px] w-[42px] rounded-full border border-[var(--bd)] bg-[var(--glass)] backdrop-blur-[14px] transition-opacity duration-500 ${any ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        ✕
      </button>
    </section>
  )
}

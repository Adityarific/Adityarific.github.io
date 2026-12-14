'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { audio } from '@/lib/audio'
import { FloatCard } from '@/components/ui/FloatCard'
import { useApp } from '@/components/chrome/AppProvider'
import { useIsMobile, useMedia } from '@/hooks/useIsMobile'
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
  const mobile = useIsMobile()
  const tablet = useMedia('(max-width: 1099px)')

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
  // phone: postcard on top, telemetry + radio side by side underneath
  const L = mobile
    ? { post: [50, 31], tele: [26, 76], deck: [74, 76], deckFocus: 0.5, deckY: 0.3 }
    : tablet
      ? { post: [50, 34], tele: [25, 74], deck: [73, 74], deckFocus: 0.5, deckY: 0.3 }
      : { post: [50, 36], tele: [21, 73], deck: [79, 71], deckFocus: 0.36, deckY: undefined }
  const common = { anyFocused: any, onClick: () => undefined }
  return (
    <section onClick={(e) => e.target === e.currentTarget && close()} className="fixed inset-0 animate-fadeIn">
      <FloatCard x={L.post[0]} y={L.post[1]} depth={1} rot={-1.4} focused={focus === POST} maxScale={1.22} {...common} onClick={() => select(POST)}>
        <PostCard onPanel={(k) => { setPanel(k); select(POST) }} />
      </FloatCard>
      <FloatCard x={L.tele[0]} y={L.tele[1]} depth={1.5} rot={1} focused={focus === TELE} maxScale={1.7} {...common} onClick={() => select(TELE)}>
        <TeleCard />
      </FloatCard>
      <FloatCard x={L.deck[0]} y={L.deck[1]} depth={1.9} rot={-0.8} focused={focus === DECK} focusAt={L.deckFocus} focusY={L.deckY} maxScale={1.45} {...common} onClick={() => select(DECK)}>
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

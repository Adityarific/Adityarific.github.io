'use client'
import { useEffect, useState } from 'react'
import { audio } from '@/lib/audio'

/** Mirrors the audio engine's track state into React (polled; it changes on a timer, not on events). */
export function useRadio() {
  const [cur, setCur] = useState(-1)
  const [el, setEl] = useState(0)
  useEffect(() => {
    const id = setInterval(() => {
      setCur(audio.current)
      setEl(audio.elapsed())
    }, 250)
    return () => clearInterval(id)
  }, [])
  return {
    cur,
    elapsed: el,
    play: (i: number) => {
      audio.play(i)
      setCur(i)
    },
    stop: () => {
      audio.stop()
      setCur(-1)
    },
  }
}

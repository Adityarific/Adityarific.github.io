'use client'
import { useEffect, useState } from 'react'
import { LEETCODE_FALLBACK, LEETCODE_USER } from '@/lib/data'

/**
 * Live LeetCode solved count. LeetCode has no public API that browsers may call, so this reads the
 * number out of the same leetcard.jacoblin.cool stats card shown in the LeetCode window.
 * Until it loads, or if that service is down, the fixed LEETCODE_FALLBACK (e.g. "230+") is shown.
 */
let cache: Promise<number | null> | null = null
const load = () =>
  (cache ??= fetch(`https://leetcard.jacoblin.cool/${LEETCODE_USER}`)
    .then((r) => (r.ok ? r.text() : ''))
    .then((svg) => {
      const n = Number(svg.match(/id="total-solved-text"[^>]*>\s*(\d+)/)?.[1])
      return n > 0 ? n : null
    })
    .catch(() => null))

export function useLeetSolved() {
  const [n, setN] = useState<number | null>(null)
  useEffect(() => {
    let alive = true
    load().then((v) => alive && setN(v))
    return () => { alive = false }
  }, [])
  return n === null ? LEETCODE_FALLBACK : String(n)
}

/** "234 problems solved" (live) or "230+ problems solved" (fallback). */
export function LeetSolved({ suffix = ' problems solved' }: { suffix?: string }) {
  return <>{useLeetSolved()}{suffix}</>
}

'use client'

import { useEffect, useRef } from 'react'

// When the last demo link was clicked. Module state survives client-side navigation,
// and is empty after a full page load.
let clickedAt: number | null = null

export function markClick() {
  clickedAt = performance.now()
}

/** put on the page with the demo links, so browser back / forward is not measured from an old click */
export function ResetTiming() {
  useEffect(() => {
    clickedAt = null
  }, [])
  return null
}

/** shows how long after the click this element appeared */
export function Elapsed({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return
    ref.current.textContent = clickedAt === null
      ? '不是由範例連結進入，沒有計時'
      : `點擊後 ${Math.round(performance.now() - clickedAt)} ms`
  }, [])

  return <div>{`${label}: `}<span ref={ref} /></div>
}

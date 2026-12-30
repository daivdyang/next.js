'use client'

import { ReactNode, useEffect, useRef, useState, useTransition } from 'react'
import { usePathname, useRouter } from 'next/navigation'

const DEBOUNCE_MS = 300

export function LiveSearch({ initialQuery, children }: { initialQuery: string; children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  // the input keeps its own state: the URL lags behind while typing
  const [value, setValue] = useState(initialQuery)
  const [pending, startTransition] = useTransition()
  const timer = useRef<number | undefined>(undefined)

  // Drop a scheduled search when the user leaves, or it would bring them back here.
  // Unmounting is too late on a slow network: this page stays mounted until the next one has
  // loaded, and a search firing in between replaces that navigation. So cancel on link clicks too.
  useEffect(() => {
    const cancel = () => window.clearTimeout(timer.current)
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('a')) cancel()
    }
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      cancel()
    }
  }, [])

  const search = (q: string) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const query = q.trim() ? `?${new URLSearchParams({ q: q.trim() })}` : ''
      // replace, not push: otherwise every pause while typing adds a history entry
      startTransition(() => router.replace(`${pathname}${query}`, { scroll: false }))
    }, DEBOUNCE_MS)
  }

  return (
    <div>
      <div className="border-4 p-2">
        <label htmlFor="live-q">關鍵字: </label>
        <input
          type="text"
          id="live-q"
          className="border-2 p-1"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            // with an IME (e.g. Zhuyin), wait for the composed text instead of searching half-typed input
            if (!(e.nativeEvent as InputEvent).isComposing) search(e.target.value)
          }}
          onCompositionEnd={(e) => search(e.currentTarget.value)}
        />
        <span role="status" className="ml-2">{pending ? '搜尋中 ...' : ''}</span>
      </div>
      <div className={pending ? 'opacity-50' : ''}>{children}</div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { filterItems } from '../data'
import { ItemList } from '../ItemList'

export function ClientSearch() {
  const q = useSearchParams().get('q') ?? ''
  const [value, setValue] = useState(q)

  const onChange = (next: string) => {
    setValue(next)
    const query = next.trim() ? `?${new URLSearchParams({ q: next.trim() })}` : ''
    // Next.js keeps useSearchParams in sync with the native history API, and unlike
    // router.replace it does not request the page from the server again
    window.history.replaceState(null, '', `${window.location.pathname}${query}`)
  }

  return (
    <div>
      <div className="border-4 p-2">
        <label htmlFor="static-q">關鍵字: </label>
        <input type="text" id="static-q" className="border-2 p-1" value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
      <ItemList items={filterItems(q)} />
    </div>
  )
}

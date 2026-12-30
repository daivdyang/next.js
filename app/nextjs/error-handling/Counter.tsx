'use client'

import { useState } from 'react'

/** lives in a layout, to show that the layout keeps its state while an error is displayed below it */
export function Counter({ name }: { name: string }) {
  const [count, setCount] = useState(0)

  return (
    <div className="my-2 border-4 p-2">
      <span>{`${name}的計數: ${count}`}</span>
      <button type="button" className="mx-2 rounded-xl p-2 bg-[#0000001d]" onClick={() => setCount(count + 1)}>+1</button>
    </div>
  )
}

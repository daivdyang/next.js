'use client'
import { useState, useEffect } from 'react'

export function Hello() {
  // start at 1 directly instead of setting it in an effect, which would render twice
  const [count, setCount] = useState<number>(1)

  useEffect(() => {
    console.log('init Hello comp state')
  }, [])

  return (
    <div className="flex flex-col items-center">
      <div>{`Count:${count}`}</div>
      <button className="m-2 rounded-xl p-2 bg-[#0000001d]" onClick={() => setCount((state) => state + 1)}>Count+1</button>
    </div>
  )
}

export function Hello2() {
    const [text] = useState('BBB')
    return <div>Hello { text }</div>
  }
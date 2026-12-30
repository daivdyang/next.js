'use client'

import { useState, useTransition } from 'react'

const buttonClass = 'rounded-xl p-2 bg-[#0000001d]'

export function ClientErrors() {
  const [broken, setBroken] = useState(false)
  const [message, setMessage] = useState('')
  const [, startTransition] = useTransition()

  if (broken) {
    throw new Error('渲染時發生錯誤')
  }

  const onClickHandled = () => {
    try {
      throw new Error('事件處理函式中的錯誤')
    } catch (e) {
      setMessage(`自行 try/catch 並顯示: ${(e as Error).message}`)
    }
  }

  return (
    <div className="border-4 p-2">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} onClick={() => setBroken(true)}>渲染時丟出</button>
        <button type="button" className={buttonClass} onClick={() => startTransition(() => { throw new Error('startTransition 中的錯誤') })}>startTransition 中丟出</button>
        <button type="button" className={buttonClass} onClick={() => { throw new Error('沒有處理的事件錯誤') }}>事件中丟出(不處理)</button>
        <button type="button" className={buttonClass} onClick={onClickHandled}>事件中丟出(自行處理)</button>
      </div>
      <div aria-live="polite" className="text-red-600">{message}</div>
    </div>
  )
}

'use client'

import { type FormEvent, useOptimistic, useState, useTransition } from 'react'
import { clearMessages, sendMessage } from './actions'
import type { Message } from './messages'

type BoardMessage = Message & { sending?: boolean }

const buttonClass = 'rounded-xl p-2 bg-[#0000001d]'

export function MessageBoard({ messages }: { messages: Message[] }) {
  const [text, setText] = useState('')
  const [optimistic, setOptimistic] = useState(true)
  const [simulateFailure, setSimulateFailure] = useState(false)
  const [error, setError] = useState('')
  const [pending, startTransition] = useTransition()

  // Shows `messages` plus the ones being sent. When the transition ends React drops the additions
  // and shows `messages` again: with the new message if it was saved, without it if it failed.
  const [boardMessages, addSending] = useOptimistic<BoardMessage[], Message>(messages, (current, added) =>
    // the real one may arrive while others are still being sent
    current.some(({ id }) => id === added.id) ? current : [...current, { ...added, sending: true }])

  // onSubmit instead of <form action>: React resets the form when an action finishes,
  // which would clear the next message if it is typed while this one is being sent
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const message = { id: Math.random().toString(36).slice(2, 14), text }
    setText('')
    setError('')

    startTransition(async () => {
      if (optimistic) addSending(message)

      let failure: string | null
      try {
        failure = await sendMessage(message.id, message.text, simulateFailure)
      } catch {
        // the request itself failed, e.g. offline
        failure = '無法連線到伺服器'
      }

      if (failure) {
        setError(`「${message.text}」傳送失敗: ${failure}`)
        // give the text back, unless the next message is already being typed
        setText((current) => current || message.text)
      }
    })
  }

  return (
    <div className="border-4 p-2">
      <ul aria-label="留言">
        {boardMessages.map(({ id, text, sending }) => (
          <li key={id} className={`break-words ${sending ? 'opacity-50' : ''}`}>{`${text}${sending ? ' (傳送中 ...)' : ''}`}</li>
        ))}
        {boardMessages.length === 0 && <li>還沒有留言</li>}
      </ul>

      <form onSubmit={onSubmit} className="py-2">
        <label htmlFor="message">留言: </label>
        <input type="text" id="message" autoComplete="off" className="border-2 p-1" value={text} onChange={(e) => setText(e.target.value)} />
        <button className={`m-2 ${buttonClass}`}>送出</button>
        <button type="button" className={buttonClass} disabled={pending} onClick={() => startTransition(clearMessages)}>清除全部</button>
        <span role="status" className="ml-2">{pending ? '處理中 ...' : ''}</span>
      </form>

      <div className="flex flex-wrap gap-4">
        <label><input type="checkbox" checked={optimistic} onChange={(e) => setOptimistic(e.target.checked)} /> 使用樂觀更新</label>
        <label><input type="checkbox" checked={simulateFailure} onChange={(e) => setSimulateFailure(e.target.checked)} /> 模擬傳送失敗</label>
      </div>
      <div aria-live="polite" className="break-words text-red-600">{error}</div>
    </div>
  )
}

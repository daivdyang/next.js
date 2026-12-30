'use client'

import { useActionState } from 'react'
import { subscribe, type FormState } from './actions'

const initialState: FormState = { ok: false, message: '' }

export function ExpectedErrorForm() {
  const [state, formAction, pending] = useActionState(subscribe, initialState)

  return (
    <form action={formAction} className="border-4 p-2">
      <label htmlFor="email">Email: </label>
      {/* type="text" on purpose: let the invalid value reach the server */}
      <input type="text" id="email" name="email" className="border-2 p-1 text-black" />
      <button className="m-2 rounded-xl p-2 bg-[#0000001d]" disabled={pending}>送出</button>
      <div aria-live="polite" className={state.ok ? 'text-green-600' : 'text-red-600'}>{state.message}</div>
    </form>
  )
}

'use client'

import { useActionState } from 'react'
import { login } from '../actions'

type Props = { next: string; users: { id: string; label: string }[] }

export function LoginForm({ next, users }: Props) {
  const [error, action, pending] = useActionState(login, '')

  return (
    <form action={action} className="border-4 p-2">
      <input type="hidden" name="next" value={next} />
      <fieldset>
        <legend>選擇示範帳號</legend>
        {users.map(({ id, label }, i) => (
          <label key={id} className="block py-1"><input type="radio" name="userId" value={id} defaultChecked={i === 0} /> {label}</label>
        ))}
      </fieldset>
      <button className="my-2 rounded-xl p-2 bg-[#0000001d]" disabled={pending}>{pending ? '登入中 ...' : '登入'}</button>
      <div aria-live="polite" className="text-red-600">{error}</div>
    </form>
  )
}

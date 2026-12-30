'use client'

import { useActionState } from 'react'
import { publishAnnouncement } from '../actions'

export function AnnouncementButton() {
  const [message, action, pending] = useActionState(publishAnnouncement, '')

  return (
    <form action={action}>
      <button className="rounded-xl p-2 bg-[#0000001d]" disabled={pending}>發布公告</button>
      <span role="status" className="ml-2">{pending ? '處理中 ...' : message}</span>
    </form>
  )
}

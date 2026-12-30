'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { AUTH_PATH, SESSION_COOKIE, safeNext } from './constants'
import { demoUsers, getUser } from './dal'
import { createSession, decodePayload, deleteSession, encodePayload, setSessionCookie } from './session'

/** returns an error message; redirects when it succeeds */
export async function login(_: string, formData: FormData): Promise<string> {
  const user = demoUsers.find(({ id }) => id === formData.get('userId'))
  if (!user) return '請選擇帳號'
  if (!await createSession(user.id)) return '伺服器尚未設定 SESSION_SECRET，無法登入'
  redirect(safeNext(formData.get('next')))
}

export async function logout() {
  await deleteSession()
  redirect(AUTH_PATH)
}

/** Demo only: what an attacker would do, change the user in the cookie but keep the old signature. */
export async function tamperSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value ?? ''
  const session = decodePayload(token)
  if (session) await setSessionCookie(`${encodePayload({ ...session, userId: 'admin' })}.${token.split('.')[1]}`)
}

/** Can be called by anyone with a plain POST, whether or not a page shows the button, so it checks by itself. */
export async function publishAnnouncement(): Promise<string> {
  const user = await getUser()
  if (!user) return '請先登入'
  if (user.role !== 'admin') return `拒絕: ${user.name} 不是管理員`
  return '已發布公告 (模擬)'
}

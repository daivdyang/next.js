import 'server-only'
import { cookies } from 'next/headers'
import { AUTH_PATH, SESSION_COOKIE } from './constants'

const MAX_AGE = 60 * 60 // seconds

type Session = { userId: string; expiresAt: number }

const encoder = new TextEncoder()

/** null when SESSION_SECRET is missing or too short: nobody can log in, instead of signing with a weak key */
async function getKey() {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 32) return null
  return crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

export const encodePayload = (session: Session) => Buffer.from(JSON.stringify(session)).toString('base64url')

/** Reads the payload WITHOUT checking the signature. Never use the result to decide what a user may do. */
export function decodePayload(token: string): Session | null {
  try {
    const value = JSON.parse(Buffer.from(token.split('.')[0], 'base64url').toString())
    return typeof value?.userId === 'string' && typeof value?.expiresAt === 'number' ? value : null
  } catch {
    return null
  }
}

/** The cookie is `payload.signature`. Returns false when SESSION_SECRET is not configured. */
export async function createSession(userId: string) {
  const key = await getKey()
  if (!key) return false

  const payload = encodePayload({ userId, expiresAt: Date.now() + MAX_AGE * 1000 })
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
  await setSessionCookie(`${payload}.${Buffer.from(signature).toString('base64url')}`)
  return true
}

export async function setSessionCookie(token: string) {
  ;(await cookies()).set(SESSION_COOKIE, token, {
    path: AUTH_PATH,
    maxAge: MAX_AGE,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  })
}

export async function deleteSession() {
  ;(await cookies()).delete({ name: SESSION_COOKIE, path: AUTH_PATH })
}

/** the session, or null when the signature is wrong or it has expired */
export async function readSession(): Promise<Session | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  const key = await getKey()
  if (!token || !key) return null

  const [payload, signature = ''] = token.split('.')
  // verify() compares in constant time, unlike ===
  const valid = await crypto.subtle.verify('HMAC', key, Buffer.from(signature, 'base64url'), encoder.encode(payload))
  if (!valid) return null

  const session = decodePayload(token)
  // maxAge only asks the browser to drop the cookie, so the server checks the time as well
  return session && session.expiresAt > Date.now() ? session : null
}

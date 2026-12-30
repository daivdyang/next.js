import { cookies } from 'next/headers'

export type Message = { id: string; text: string }

export const MAX_MESSAGES = 5
export const MAX_LENGTH = 50

const COOKIE = 'optimistic-messages'
const PATH = '/nextjs/optimistic'

const isMessage = (value: unknown): value is Message => {
  const { id, text } = (value ?? {}) as Partial<Message>
  return typeof id === 'string' && typeof text === 'string'
}

// The messages live in a cookie, so every visitor has their own and no database is needed.
// A module variable would not work: Cloudflare Workers runs many instances that share no memory.
export async function readMessages(): Promise<Message[]> {
  try {
    const value: unknown = JSON.parse((await cookies()).get(COOKIE)?.value ?? '[]')
    return Array.isArray(value) ? value.filter(isMessage) : []
  } catch {
    // the cookie can be edited by the visitor
    return []
  }
}

/** only callable from a Server Action; setting a cookie there also re-renders the page */
export async function writeMessages(messages: Message[]) {
  // a cookie holds about 4 KB, so keep only the latest messages
  const value = JSON.stringify(messages.slice(-MAX_MESSAGES))
  ;(await cookies()).set(COOKIE, value, { path: PATH, maxAge: 60 * 60, httpOnly: true, sameSite: 'lax' })
}

'use server'

import { MAX_LENGTH, readMessages, writeMessages } from './messages'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** returns an error message, or null when the message was saved */
export async function sendMessage(id: string, text: string, simulateFailure: boolean): Promise<string | null> {
  await delay(1000)

  // a Server Action is a public endpoint: the types above are not checked at runtime
  if (typeof id !== 'string' || !/^[a-z0-9]{1,16}$/.test(id) || typeof text !== 'string') return '資料格式不正確'
  const trimmed = text.trim()
  if (!trimmed) return '內容不能是空白'
  if (Array.from(trimmed).length > MAX_LENGTH) return `內容不能超過 ${MAX_LENGTH} 個字`
  if (simulateFailure) return '模擬的伺服器錯誤'

  await writeMessages([...await readMessages(), { id, text: trimmed }])
  return null
}

export async function clearMessages() {
  await writeMessages([])
}

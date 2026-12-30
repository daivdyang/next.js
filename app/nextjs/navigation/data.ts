import { connection } from 'next/server'

export const DELAY_MS = 2000

/** a slow query that runs on every request; returns when the server finished it */
export async function loadSlowData() {
  await connection()
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  return new Date().toLocaleTimeString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false })
}

import { ReactNode } from 'react'
import { connection } from 'next/server'

export default async function Layout({ children }: { children: ReactNode }) {
  // wait for a real request, so the error is not thrown while prerendering at build time
  await connection()
  if (children) {
    throw new Error('layout-error/layout.tsx 發生錯誤')
  }
  return children
}

'use client'

import type { MouseEvent } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const HOME = '/nextjs/error-handling'

export type ErrorPageProps = {
  // anything can be thrown, so narrow it before reading message or digest
  error: unknown
  retry: () => void
  reset: () => void
}

export function ErrorPanel({ caughtBy, error, retry, reset }: ErrorPageProps & { caughtBy: string }) {
  const pathname = usePathname()
  const message = error instanceof Error ? error.message : String(error)
  const digest = error instanceof Error && 'digest' in error ? String(error.digest) : '(無，錯誤來自 client)'

  // The error boundary is cleared when the pathname changes. An error on HOME itself would stay,
  // because linking to the current URL is not a route change, so clear it with reset() instead.
  const onClickHome = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== HOME) return
    e.preventDefault()
    reset()
  }

  return (
    <div role="alert" className="my-2 border-4 border-red-500 p-2">
      <div className="font-bold">{`由 ${caughtBy} 接住錯誤`}</div>
      <div className="break-words">{`message: ${message}`}</div>
      <div>{`digest: ${digest}`}</div>
      <div className="my-2 flex flex-wrap gap-2">
        <button type="button" className="rounded-xl p-2 bg-[#0000001d]" onClick={() => retry()}>retry()：重新取得資料並渲染</button>
        <button type="button" className="rounded-xl p-2 bg-[#0000001d]" onClick={() => reset()}>reset()：只重新渲染</button>
        <Link className="rounded-xl p-2 bg-[#0000001d]" href={HOME} onClick={onClickHome}>回到錯誤處理</Link>
      </div>
    </div>
  )
}

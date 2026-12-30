'use client'

import { useState } from 'react'

type Result = {
  status: number
  'x-data-test': string | null
  body: unknown
}

export function FetchDemo() {
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setError(null)
    try {
      const res = await fetch('/nextjs/middleware-test/api')
      setResult({ status: res.status, 'x-data-test': res.headers.get('x-data-test'), body: await res.json() })
    } catch (e) {
      setResult(null)
      setError(String(e))
    }
  }

  return (
    <div className="my-2">
      <button type="button" className="m-2 rounded-xl p-2 bg-[#0000001d]" onClick={handleClick}>
        Fetch /nextjs/middleware-test/api
      </button>
      {result && <pre className="border-4 p-2 whitespace-pre-wrap break-all">{JSON.stringify(result, null, 2)}</pre>}
      {error && <div className="p-2 text-red-600">{error}</div>}
    </div>
  )
}

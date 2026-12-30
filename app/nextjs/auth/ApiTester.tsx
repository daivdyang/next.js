'use client'

import { useState } from 'react'

export function ApiTester() {
  const [result, setResult] = useState('')

  const onClick = async () => {
    setResult('處理中 ...')
    try {
      const response = await fetch('/nextjs/auth/api')
      setResult(`${response.status} ${await response.text()}`)
    } catch {
      setResult('無法連線到伺服器')
    }
  }

  return (
    <div>
      <button className="rounded-xl p-2 bg-[#0000001d]" onClick={onClick}>呼叫報表 API</button>
      <span role="status" className="ml-2 break-all">{result}</span>
    </div>
  )
}

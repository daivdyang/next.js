import Link from 'next/link'
import { UnstableData } from '../UnstableData'

export default function Page() {
  return (
    <div>
      <div className="text-[1.2rem] font-bold">Server Component 隨機錯誤</div>
      <div className="py-2">約一半機率失敗，請多重新整理幾次．這一層沒有 error.tsx，所以錯誤會往上交給 error-handling/error.tsx．</div>
      <UnstableData />
      <Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/error-handling'}>回到錯誤處理</Link>
    </div>
  )
}

import Link from 'next/link'
import { UnstableData } from '../UnstableData'

export default function Page() {
  return (
    <div>
      <div className="text-[1.2rem] font-bold">巢狀 error.tsx</div>
      <div className="py-2">約一半機率失敗，請多重新整理幾次．這一層有自己的 error.tsx，所以內外兩層 layout 都會保留．</div>
      <UnstableData />
      <Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/error-handling'}>回到錯誤處理</Link>
    </div>
  )
}

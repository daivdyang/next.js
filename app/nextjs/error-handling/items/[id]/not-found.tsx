import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <div className="my-2 border-4 border-amber-500 p-2">找不到這個項目(由 items/[id]/not-found.tsx 顯示，不是全站的 404 頁)</div>
      <Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/error-handling'}>回到錯誤處理</Link>
    </div>
  )
}

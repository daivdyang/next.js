import { Suspense } from 'react'
import Link from 'next/link'
import { ClientSearch } from './ClientSearch'

export default function Page() {
  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Search Params] 靜態頁面</div>
      <div className="py-2">這一頁在 build 時產生，當時還沒有網址參數，所以使用 useSearchParams 的元件要包在 Suspense 中，否則 build 會失敗．HTML 只會包含 fallback，實際結果由瀏覽器渲染．</div>
      <div className="py-2">篩選在瀏覽器進行，並用 window.history.replaceState 更新網址，輸入時不會向 server 請求頁面資料．適合資料量小、可以全部送到瀏覽器的情況．</div>
      <Suspense fallback={<div className="my-2 border-4 p-2">載入搜尋元件 ...</div>}>
        <ClientSearch />
      </Suspense>
      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/search-params'}>回到 Search Params</Link></div>
    </div>
  )
}

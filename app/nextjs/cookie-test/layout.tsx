import { ReactNode } from 'react'
import Link from 'next/link'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Cookie Test]</div>
      <div className="text-[1.2rem] font-bold p-4">模擬設定cookie以及更新cookie內容(key的時效性只設定10秒，10秒內刷新頁面不會有307導轉)</div>
      <div className="p-4">進入時檢查cookie.key是否存在，若空值就發請求到/nextjs/cookie-test/api(固定延遲一秒)的rsc payload，然後同時header存在set-cookie來將用戶端的cookie更新，同時因307導轉，故設定完cookie後就再回此頁面，這時候本地的cookie一定存在，若手動將網址後綴加上/api，會再將本地的cookie更新一次．</div>
      {/* On client-side navigation the page renders nothing until the redirect to /api and back is done;
          the hint shows while this box is empty. A loading.tsx is not used on purpose: it would start
          streaming with status 200, and the 307 redirect is what this page demonstrates. */}
      <div className="border-4 p-2 empty:before:content-['設定_cookie_中_...']">{children}</div>
      <div className="my-4"><Link className="m-2 rounded-xl p-2 bg-[#0000001d]" href={'/nextjs'}>Back</Link></div>
    </div>
  )
}

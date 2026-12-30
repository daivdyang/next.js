import { cookies, headers } from 'next/headers'
import Link from 'next/link'
import { VISIT_COOKIE, VISIT_HEADER } from './constants'
import { FetchDemo } from './FetchDemo'

export default async function Page() {
  const headerList = await headers()
  const cookieStore = await cookies()

  const cookieVisits = cookieStore.get(VISIT_COOKIE)?.value ?? '(無)'
  const headerVisits = headerList.get(VISIT_HEADER) ?? '(無，middleware 沒有執行)'
  const host = headerList.get('host') ?? 'localhost:3000'
  const proto = headerList.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https')
  const apiUrl = `${proto}://${host}/nextjs/middleware-test/api`

  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Middleware Test]</div>
      <div className="p-2">
        此頁及其下的路徑會先經過根目錄的 middleware.ts（matcher: /nextjs/middleware-test/:path*），以下示範 middleware 的三種用法．
      </div>

      <section className="p-2">
        <div className="text-[1.2rem] font-bold">1. 修改 request / response 後繼續處理</div>
        <div className="py-2">
          middleware 讀取 cookie {VISIT_COOKIE} 並加一，透過 request header {VISIT_HEADER} 傳給此頁，同時在 response 設定新的 cookie 與 header x-middleware-demo（可在 DevTools Network 查看）．Server Component 不能設定 cookie，但 middleware 可以；而且 middleware 設定的 cookie 在同一個請求中就會反映到頁面的 cookies()，所以兩個數字相同．重新整理頁面數字會增加．
        </div>
        <div className="border-4 p-2">
          <div>{`頁面用 cookies() 讀到的 ${VISIT_COOKIE}: ${cookieVisits}`}</div>
          <div>{`middleware 傳給頁面的 ${VISIT_HEADER}: ${headerVisits}`}</div>
        </div>
      </section>

      <section className="p-2">
        <div className="text-[1.2rem] font-bold">2. 直接由 middleware 回應</div>
        <div className="py-2">
          專案中沒有 /nextjs/middleware-test/api 這個 route，回應的 JSON 與 header x-data-test 是 middleware 直接產生的，請求不會進到頁面或 route handler．
        </div>
        <FetchDemo />
      </section>

      <section className="p-2">
        <div className="text-[1.2rem] font-bold">3. CORS</div>
        <div className="py-2">
          只有白名單內的 Origin 才會在回應中拿到 Access-Control-Allow-Origin，瀏覽器才允許跨域讀取；OPTIONS 預檢請求由 middleware 直接回 204．可以在 https://nextjs.org（白名單內）的 DevTools Console 執行下面的指令，換成其他網站則會被瀏覽器擋下：
        </div>
        <pre className="border-4 p-2 whitespace-pre-wrap break-all">{`fetch('${apiUrl}').then(r => r.json()).then(console.log)`}</pre>
        <div className="py-2">或用 curl 比較回應標頭：</div>
        <pre className="border-4 p-2 whitespace-pre-wrap break-all">
          {`curl -i -H 'Origin: https://nextjs.org' ${apiUrl}\ncurl -i -H 'Origin: https://evil.example' ${apiUrl}`}
        </pre>
      </section>

      <div className="my-4"><Link className="m-2 rounded-xl p-2 bg-[#0000001d]" href={'/nextjs'}>Back</Link></div>
    </div>
  )
}

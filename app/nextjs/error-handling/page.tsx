import Link from 'next/link'
import { ClientErrors } from './ClientErrors'
import { ExpectedErrorForm } from './ExpectedErrorForm'

const linkClass = 'underline text-[blue] dark:text-sky-400'

export default function Page() {
  return (
    <div>
      <div className="text-[1.2rem] font-bold">區分「預期內的錯誤」與「未預期的錯誤」</div>
      <div className="py-2">預期內的錯誤(例如表單驗證失敗)當作回傳值處理；未預期的錯誤直接丟出，由最近的 error.tsx 接住並顯示替代畫面．</div>
      <div className="py-2">上方的計數器放在 layout，先按幾次 +1 再進入下面的範例，可以觀察發生錯誤時 layout 的狀態是否保留．</div>

      <section className="py-2">
        <div className="font-bold">1. 預期內的錯誤</div>
        <div className="py-2">Server Action 驗證失敗時回傳訊息，不丟出錯誤，所以不會觸發 error.tsx．</div>
        <ExpectedErrorForm />
      </section>

      <section className="py-2">
        <div className="font-bold">2. Server Component 的錯誤</div>
        {/* no prefetch: these pages fail on purpose and render on every request */}
        <ul className="list-disc p-2 pl-6">
          <li><Link className={linkClass} href={'/nextjs/error-handling/random'} prefetch={false}>隨機錯誤</Link>：這一層沒有 error.tsx，由上一層接住</li>
          <li><Link className={linkClass} href={'/nextjs/error-handling/nested'} prefetch={false}>巢狀 error.tsx</Link>：由最近的 error.tsx 接住，內層 layout 也會保留</li>
          <li><Link className={linkClass} href={'/nextjs/error-handling/layout-error'} prefetch={false}>layout 的錯誤</Link>：error.tsx 接不到同層 layout.tsx 的錯誤，會交給上一層</li>
        </ul>
        <div>retry() 會重新向 server 取得內容，所以可能恢復；reset() 只用現有內容重新渲染，Server Component 的錯誤會再次出現．</div>
        <div>production 不會把 server 端的錯誤訊息傳到瀏覽器，只提供 digest，可用它對照 server log．npm run dev 則會顯示完整訊息．</div>
      </section>

      <section className="py-2">
        <div className="font-bold">3. Client Component 的錯誤</div>
        <div className="py-2">error.tsx 只接得到渲染時與 startTransition 中的錯誤．事件處理函式中的錯誤要自行處理，否則畫面沒有任何反應，只會出現在 Console．</div>
        <ClientErrors />
      </section>

      <section className="py-2">
        <div className="font-bold">4. notFound()</div>
        <ul className="list-disc p-2 pl-6">
          <li><Link className={linkClass} href={'/nextjs/error-handling/items/1'}>存在的項目</Link></li>
          <li><Link className={linkClass} href={'/nextjs/error-handling/items/999'} prefetch={false}>不存在的項目</Link>：顯示該路由專屬的 not-found.tsx，直接開啟網址時狀態碼為 404</li>
        </ul>
      </section>

      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs'}>Back</Link></div>
    </div>
  )
}

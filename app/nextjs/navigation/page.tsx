import Link from 'next/link'
import { DemoLink } from './DemoLink'
import { ResetTiming } from './timing'

const PATH = '/nextjs/navigation'

export default function Page() {
  return (
    <div className="p-4">
      <ResetTiming />
      <div className="text-[1.5rem]">[Navigation]</div>
      <div className="text-[1.2rem] font-bold">比較 prefetch 設定、loading.tsx 與 useLinkStatus</div>
      {process.env.NODE_ENV === 'development' && (
        <div role="note" className="my-2 border-4 border-amber-500 p-2 font-bold">
          目前是開發模式(npm run dev)，prefetch 不會執行，所有 prefetch 範例都看不出差別．
        </div>
      )}
      <div className="py-2">下面的動態頁面都要 2 秒才能產生，進入後會顯示從點擊到內容出現的時間．等待換頁時，連結旁會用 useLinkStatus 顯示「載入中 ...」．</div>
      <div className="py-2">prefetch 只在 production 執行，請用 npm run build 與 npm run start 測試，並開啟 DevTools Network 觀察(篩選 _rsc)．</div>

      <section className="py-2">
        <div className="font-bold">1. 動態頁面，沒有 loading.tsx</div>
        <ul className="list-disc p-2 pl-6">
          <li><DemoLink href={`${PATH}/slow/default`}>預設</DemoLink>：不會預先取得頁面內容，點擊後停在原頁約 2 秒</li>
          <li><DemoLink href={`${PATH}/slow/false`} prefetch={false}>{'prefetch={false}'}</DemoLink>：完全不 prefetch，結果與預設相近</li>
          <li><DemoLink href={`${PATH}/slow/true`} prefetch>{'prefetch={true}'}</DemoLink>：連結出現在畫面時就取得完整內容，等 2 秒後再點會立即顯示</li>
          <li><DemoLink href={`${PATH}/slow/hover`} prefetchOnHover>滑鼠移入時才 prefetch</DemoLink>：用 router.prefetch，只為可能點擊的連結付出成本</li>
        </ul>
      </section>

      <section className="py-2">
        <div className="font-bold">2. 動態頁面，有 loading.tsx</div>
        <ul className="list-disc p-2 pl-6">
          <li><DemoLink href={`${PATH}/with-loading/default`}>預設</DemoLink>：只預先取得到 loading.tsx 為止，點擊後立即換頁並顯示載入畫面</li>
          <li><DemoLink href={`${PATH}/with-loading/false`} prefetch={false}>{'prefetch={false}'}</DemoLink>：點擊後要先等 server 回應，才會顯示載入畫面</li>
        </ul>
      </section>

      <section className="py-2">
        <div className="font-bold">3. 靜態頁面</div>
        <ul className="list-disc p-2 pl-6">
          <li><DemoLink href={`${PATH}/static`}>預設</DemoLink>：完整內容已經預先取得，點擊後立即顯示</li>
        </ul>
      </section>

      <section className="py-2">
        <div className="font-bold">注意事項</div>
        <ul className="list-disc p-2 pl-6">
          <li>{'prefetch={true} 會讓 server 為每個看得到的連結渲染完整頁面，即使使用者沒有點擊．連結很多時不要使用．'}</li>
          <li>{'prefetch={true} 的內容預設會在瀏覽器保留 5 分鐘，顯示的可能是舊資料(比較頁面上的 server 渲染完成時間)．'}</li>
          <li>優先使用 loading.tsx 或 Suspense，useLinkStatus 適合補足無法立即換頁的情況．</li>
        </ul>
      </section>

      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs'}>Back</Link></div>
    </div>
  )
}

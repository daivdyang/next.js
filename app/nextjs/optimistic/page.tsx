import Link from 'next/link'
import { MessageBoard } from './MessageBoard'
import { MAX_LENGTH, MAX_MESSAGES, readMessages } from './messages'

export default async function Page() {
  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Optimistic Update]</div>
      <div className="text-[1.2rem] font-bold">用 useOptimistic 在伺服器回應前先更新畫面</div>
      <div className="py-2">{`傳送需要 1 秒．使用樂觀更新時，留言會立即以「傳送中」顯示；取消勾選再送一次，可以比較等待回應的差別．留言存在你的 cookie，保留 1 小時，最多 ${MAX_MESSAGES} 則．`}</div>

      <MessageBoard messages={await readMessages()} />

      <section className="py-4">
        <div className="font-bold">可以試試</div>
        <ul className="list-disc p-2 pl-6">
          <li>勾選「模擬傳送失敗」：留言先出現，失敗後自動消失，文字會還給輸入框．</li>
          <li>{`輸入超過 ${MAX_LENGTH} 個字：由 server 驗證並回傳錯誤．`}</li>
          <li>連續快速送出幾則：同一個瀏覽器的 Server Action 會依序執行，所以是一則一則完成，不會同時處理．</li>
        </ul>
      </section>

      <section className="py-2">
        <div className="font-bold">注意事項</div>
        <ul className="list-disc p-2 pl-6">
          <li>useOptimistic 的更新必須在 transition 或 action 中呼叫，結束後會自動換回真實資料，不需要自己還原．</li>
          <li>適合成功機率高、失敗影響小的操作．付款這類操作應該等伺服器確認．</li>
          <li>Server Action 等同公開的 API，參數一定要在 server 端驗證．</li>
        </ul>
      </section>

      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs'}>Back</Link></div>
    </div>
  )
}

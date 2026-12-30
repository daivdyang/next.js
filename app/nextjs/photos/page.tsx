import Link from 'next/link'
import { photos } from './data'
import { PhotoImage } from './PhotoImage'

export default function Page() {
  return (
    <div>
      <div className="text-[1.5rem]">[Intercepting Routes] 攔截路由 Modal</div>
      <div className="text-[1.2rem] font-bold">同一個網址，依進入方式顯示 Modal 或完整頁面</div>
      <div className="py-2">從列表點圖片時，@modal/(.)[id] 會攔截路由，在列表上方開啟 Modal，網址同時改變．重新整理或直接開啟該網址時不會攔截，顯示的是 [id]/page.tsx 的完整頁面．</div>
      <div className="py-2">
        <label htmlFor="note">先輸入一些文字，開關 Modal 後列表的狀態會保留: </label>
        <input type="text" id="note" className="border-2 p-1" />
      </div>

      <ul className="grid grid-cols-2 gap-4 py-2 sm:grid-cols-3">
        {photos.map((photo) => (
          <li key={photo.id}>
            {/* scroll={false}: the list stays behind the modal, so keep its scroll position */}
            <Link href={`/nextjs/photos/${photo.id}`} scroll={false}>
              <PhotoImage photo={photo} className="h-32" />
              <div className="text-center">{photo.title}</div>
            </Link>
          </li>
        ))}
      </ul>

      <section className="py-2">
        <div className="font-bold">注意事項</div>
        <ul className="list-disc p-2 pl-6">
          <li>(.) 表示攔截同一層的路由．層級依網址計算，@modal 這種 slot 不算一層．</li>
          <li>@modal/default.tsx 用在直接開啟 /photos/1 時：這個 slot 沒有對應的頁面，要有內容可以顯示．</li>
          <li>npm run dev 執行中修改 (.)[id] 資料夾內的檔案後，點圖片可能變成 404，重新啟動 dev server 即可恢復．</li>
          <li>關閉 Modal 用 router.back()，網址才會回到列表，瀏覽器的上一頁也會是關閉 Modal．</li>
        </ul>
      </section>

      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs'}>Back</Link></div>
    </div>
  )
}

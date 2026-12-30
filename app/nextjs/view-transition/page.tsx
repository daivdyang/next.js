import Link from 'next/link'
import { photos } from '../photos/data'
import { PhotoImage } from '../photos/PhotoImage'
import { PageTransition, PhotoTransition } from './transitions'

export default function Page() {
  return (
    <PageTransition>
      <div className="text-[1.5rem]">[View Transitions]</div>
      <div className="text-[1.2rem] font-bold">用 React 的 ViewTransition 製作換頁動畫</div>
      <div className="py-2">點擊圖片後，縮圖會放大成詳細頁的主圖，其他內容往左滑動；用詳細頁的「回到列表」連結返回時方向相反．</div>

      <ul className="grid grid-cols-2 gap-4 py-2 sm:grid-cols-3">
        {photos.map((photo) => (
          <li key={photo.id}>
            <Link href={`/nextjs/view-transition/${photo.id}`} transitionTypes={['nav-forward']}>
              <PhotoTransition id={photo.id}>
                <PhotoImage photo={photo} className="h-32" />
              </PhotoTransition>
              <div className="text-center">{photo.title}</div>
            </Link>
          </li>
        ))}
      </ul>

      <section className="py-2">
        <div className="font-bold">三種動畫</div>
        <ul className="list-disc p-2 pl-6">
          <li>共用元素：兩頁的 ViewTransition 使用相同的 name，React 會自動配對並做出縮放與位移．</li>
          <li>換頁方向：Link 用 transitionTypes 標示前進或返回，ViewTransition 再依類型套用不同的 CSS class．</li>
          <li>載入完成：詳細頁的說明延遲 1.2 秒，Suspense 的 fallback 淡出後，內容由下往上出現．</li>
        </ul>
      </section>

      <section className="py-2">
        <div className="font-bold">注意事項</div>
        <ul className="list-disc p-2 pl-6">
          <li>瀏覽器的上一頁、下一頁與 router.back() 不會有動畫，這是 React 為了還原捲動位置與表單而刻意略過的．</li>
          <li>同一個畫面上的 name 不能重複．</li>
          <li>共用元素要在換頁的當下就渲染，放在還在等待的 Suspense 裡會無法配對．</li>
          <li>系統開啟「減少動態效果」時會停用動畫；不支援的瀏覽器會直接換頁．</li>
        </ul>
      </section>

      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs'}>Back</Link></div>
    </PageTransition>
  )
}

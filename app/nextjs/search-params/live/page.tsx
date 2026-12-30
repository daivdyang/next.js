import Link from 'next/link'
import { firstValue, searchItems } from '../data'
import { ItemList } from '../ItemList'
import { LiveSearch } from './LiveSearch'

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = firstValue((await searchParams).q)
  const items = await searchItems(q)

  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Search Params] 即時搜尋</div>
      <div className="py-2">停止輸入 0.3 秒後才用 router.replace 更新網址(debounce)，再由 server 篩選．用 replace 而不是 push，瀏覽紀錄才不會塞滿輸入過程．</div>
      <div className="py-2">更新包在 useTransition 中，等待時會保留舊結果並變淡，而不是換成載入畫面．</div>
      <LiveSearch initialQuery={q}>
        <ItemList items={items} />
      </LiveSearch>
      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/search-params'}>回到 Search Params</Link></div>
    </div>
  )
}

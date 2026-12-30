import { Suspense } from 'react'
import Form from 'next/form'
import Link from 'next/link'
import { categories, firstValue, searchItems } from './data'
import { ItemList } from './ItemList'

const PAGE_SIZE = 5
const PATH = '/nextjs/search-params'
const linkClass = 'underline text-[blue] dark:text-sky-400'

type Query = { q: string; category: string; page: number }

/** leave default values out, so the same result always has the same short URL */
function toHref({ q, category, page }: Query) {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  if (category) params.set('category', category)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${PATH}?${query}` : PATH
}

async function Results(query: Query) {
  const items = await searchItems(query.q, query.category)
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const page = Math.min(query.page, totalPages)

  return (
    <div>
      <ItemList items={items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)} />
      <div className="flex gap-4">
        {page > 1 && <Link className={linkClass} href={toHref({ ...query, page: page - 1 })} prefetch={false}>上一頁</Link>}
        <span>{`第 ${page} / ${totalPages} 頁，共 ${items.length} 筆`}</span>
        {page < totalPages && <Link className={linkClass} href={toHref({ ...query, page: page + 1 })} prefetch={false}>下一頁</Link>}
      </div>
    </div>
  )
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams
  // the URL is user input: ignore unknown categories and invalid page numbers
  const category = categories.find((name) => name === firstValue(params.category)) ?? ''
  const pageParam = Number(firstValue(params.page))
  const query: Query = {
    q: firstValue(params.q),
    category,
    page: Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1,
  }

  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Search Params]</div>
      <div className="text-[1.2rem] font-bold">把搜尋、篩選與分頁的狀態放在網址</div>
      <div className="py-2">狀態放在網址，所以重新整理、分享連結或按上一頁都能還原同樣的結果．page 透過 searchParams 讀取參數，並在 server 端篩選(模擬延遲 0.6 秒)．使用 searchParams 的頁面會在每次請求時渲染．</div>

      {/* A string action navigates to ?q=... on the client. Only the form's own fields end up in the URL:
          the category is kept by a hidden input, and page is left out to go back to the first page. */}
      <Form action={PATH} className="border-4 p-2">
        <label htmlFor="q">關鍵字: </label>
        {/* uncontrolled, so remount it when the URL changes, e.g. on browser back */}
        <input key={query.q} type="text" id="q" name="q" defaultValue={query.q} className="border-2 p-1" />
        {category && <input type="hidden" name="category" value={category} />}
        <button className="m-2 rounded-xl p-2 bg-[#0000001d]">搜尋</button>
        <Link className={linkClass} href={PATH}>清除</Link>
      </Form>

      <div className="flex gap-4 py-2">
        {['', ...categories].map((name) => (
          <Link
            key={name}
            href={toHref({ q: query.q, category: name, page: 1 })}
            prefetch={false}
            aria-current={name === category ? 'true' : undefined}
            className={name === category ? 'font-bold' : linkClass}
          >
            {name || '全部'}
          </Link>
        ))}
      </div>

      {/* the key makes each query a new boundary, so the fallback shows again while results load */}
      <Suspense key={JSON.stringify(query)} fallback={<div className="my-2 border-4 p-2">搜尋中 ...</div>}>
        <Results {...query} />
      </Suspense>

      <section className="py-4">
        <div className="font-bold">其他做法</div>
        <ul className="list-disc p-2 pl-6">
          <li><Link className={linkClass} href={`${PATH}/live`}>即時搜尋</Link>：輸入時用 router.replace 更新網址，由 server 篩選</li>
          <li><Link className={linkClass} href={`${PATH}/static`}>靜態頁面</Link>：用 useSearchParams 在瀏覽器篩選，頁面維持靜態</li>
        </ul>
      </section>

      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs'}>Back</Link></div>
    </div>
  )
}

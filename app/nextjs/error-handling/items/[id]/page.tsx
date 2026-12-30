import Link from 'next/link'
import { notFound } from 'next/navigation'

const items: Record<string, string> = { '1': '第一個項目', '2': '第二個項目' }

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  // own keys only, so ids like "constructor" are not found either
  if (!Object.hasOwn(items, id)) {
    notFound()
  }

  return (
    <div>
      <div className="my-2 border-4 p-2">{`Id: ${id}, ${items[id]}`}</div>
      <Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/error-handling'}>回到錯誤處理</Link>
    </div>
  )
}

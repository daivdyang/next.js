import Link from 'next/link'
import { loadSlowData } from './data'
import { Elapsed } from './timing'

export async function SlowResult({ mode }: { mode: string }) {
  const renderedAt = await loadSlowData()

  return (
    <div>
      <div className="my-2 border-4 border-green-600 p-2">
        <div>{`連結設定: ${mode}`}</div>
        <Elapsed label="完整內容出現" />
        <div>{`server 渲染完成時間: ${renderedAt}`}</div>
      </div>
      <Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/navigation'}>回到導覽與 Prefetch</Link>
    </div>
  )
}

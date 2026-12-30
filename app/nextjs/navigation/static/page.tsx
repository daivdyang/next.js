import Link from 'next/link'
import { Elapsed } from '../timing'

export default function Page() {
  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Navigation] 靜態頁面</div>
      <div className="my-2 border-4 border-green-600 p-2">
        <Elapsed label="完整內容出現" />
      </div>
      <Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/navigation'}>回到導覽與 Prefetch</Link>
    </div>
  )
}

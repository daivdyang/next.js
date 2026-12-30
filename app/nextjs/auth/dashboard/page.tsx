import Link from 'next/link'
import { logout } from '../actions'
import { ADMIN_PATH, AUTH_PATH, DASHBOARD_PATH } from '../constants'
import { requireUser } from '../dal'
import { AnnouncementButton } from './AnnouncementButton'

export default async function Page() {
  const user = await requireUser(DASHBOARD_PATH)

  return (
    <div className="p-4">
      <div className="text-[1.5rem]">會員頁</div>
      <div className="py-2">{`你好，${user.name} (${user.role})`}</div>

      <div className="border-4 p-2">
        <div className="pb-2">這個按鈕只有管理員能使用，但刻意對所有人顯示：隱藏按鈕不是權限控管，Server Action 必須自己檢查．</div>
        <AnnouncementButton />
      </div>

      <div className="my-4 flex flex-wrap gap-2">
        <Link className="rounded-xl p-2 bg-[#0000001d]" href={AUTH_PATH}>回到說明</Link>
        <Link className="rounded-xl p-2 bg-[#0000001d]" href={ADMIN_PATH}>管理頁</Link>
        <form action={logout}><button className="rounded-xl p-2 bg-[#0000001d]">登出</button></form>
      </div>
    </div>
  )
}

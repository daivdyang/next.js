import Link from 'next/link'
import { ADMIN_PATH, AUTH_PATH, DASHBOARD_PATH } from '../constants'
import { getReport, requireUser } from '../dal'

export default async function Page() {
  const user = await requireUser(ADMIN_PATH)
  const report = await getReport()

  return (
    <div className="p-4">
      <div className="text-[1.5rem]">管理頁</div>
      <div className="my-2 border-4 p-2">
        {report
          ? `${report.title}: ${report.visitors} 位訪客`
          // already logged in, so sending them to the login page would not help
          : `沒有權限: ${user.name} (${user.role}) 不能查看報表`}
      </div>
      <div className="my-4 flex flex-wrap gap-2">
        <Link className="rounded-xl p-2 bg-[#0000001d]" href={AUTH_PATH}>回到說明</Link>
        <Link className="rounded-xl p-2 bg-[#0000001d]" href={DASHBOARD_PATH}>會員頁</Link>
      </div>
    </div>
  )
}

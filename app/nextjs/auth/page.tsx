import { cookies } from 'next/headers'
import Link from 'next/link'
import { ApiTester } from './ApiTester'
import { logout, tamperSession } from './actions'
import { ADMIN_PATH, DASHBOARD_PATH, LOGIN_PATH, SESSION_COOKIE } from './constants'
import { getUser } from './dal'
import { decodePayload } from './session'

const buttonClass = 'rounded-xl p-2 bg-[#0000001d]'

export default async function Page() {
  const user = await getUser()
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  const payload = token ? decodePayload(token) : null

  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Auth]</div>
      <div className="text-[1.2rem] font-bold">用簽章的 cookie 登入，並在讀取資料處檢查權限</div>

      <div className="my-2 border-4 p-2">
        <div>{`目前狀態: ${user ? `已登入，${user.name} (${user.role})` : '未登入'}`}</div>
        <div className="break-all">{`cookie 內容: ${payload ? JSON.stringify(payload) : '無'}`}</div>
        {token && !user && <div className="text-red-600">瀏覽器有 cookie，但簽章不符或已過期，所以視為未登入．</div>}
        <div className="flex flex-wrap gap-2 py-2">
          {!user && <Link className={buttonClass} href={LOGIN_PATH}>登入</Link>}
          <Link className={buttonClass} href={DASHBOARD_PATH}>會員頁</Link>
          <Link className={buttonClass} href={ADMIN_PATH}>管理頁</Link>
          {user && <form action={tamperSession}><button className={buttonClass}>竄改 cookie，冒充管理員</button></form>}
          {token && <form action={logout}><button className={buttonClass}>登出</button></form>}
        </div>
        <ApiTester />
      </div>

      <section className="py-2">
        <div className="font-bold">可以試試</div>
        <ul className="list-disc p-2 pl-6">
          <li>未登入時開啟管理頁：middleware 導向登入頁，登入後回到管理頁．</li>
          <li>用小明登入，開啟管理頁、發布公告、呼叫報表 API：三個地方都會被拒絕．</li>
          <li>用小明登入後竄改 cookie，再開啟管理頁：cookie 還在，所以 middleware 會放行，但頁面驗證簽章失敗，仍然導向登入頁．</li>
        </ul>
      </section>

      <section className="py-2">
        <div className="font-bold">檢查分成兩層</div>
        <ul className="list-disc p-2 pl-6">
          <li>middleware：只看有沒有 cookie，讓未登入的人早點看到登入頁．這是為了體驗，不是安全防線．</li>
          <li>讀取資料處 (dal.ts)：驗證簽章、期限與角色．頁面、Server Action 和 API 都經過這裡．</li>
        </ul>
      </section>

      <section className="py-2">
        <div className="font-bold">注意事項</div>
        <ul className="list-disc p-2 pl-6">
          <li>簽章只能防止竄改，不會加密．上面的 cookie 內容任何人都能解開，不要放機密資料．</li>
          <li>不要只在 layout 檢查：換頁時 layout 不會重新執行．</li>
          <li>這種 session 沒有存在 server，登出只會刪除瀏覽器的 cookie；被複製走的 cookie 在到期前仍然有效．需要立即失效時，要把 session 存進資料庫．</li>
          <li>密鑰放在環境變數 SESSION_SECRET，不能加 NEXT_PUBLIC_，否則會被打包到瀏覽器．</li>
          <li>這裡沒有密碼，只是示範．正式網站建議使用現成的驗證套件或服務．</li>
        </ul>
      </section>

      <div className="my-4"><Link className={buttonClass} href={'/nextjs'}>Back</Link></div>
    </div>
  )
}

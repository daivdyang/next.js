import Link from 'next/link'
import { redirect } from 'next/navigation'
import { AUTH_PATH, safeNext } from '../constants'
import { demoUsers, getUser } from '../dal'
import { LoginForm } from './LoginForm'

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const next = safeNext((await searchParams).next)
  // the full check: with only "is there a cookie", an expired one would loop between this page and `next`
  if (await getUser()) redirect(next)

  return (
    <div className="p-4">
      <div className="text-[1.5rem]">登入</div>
      <div className="py-2">{`登入後會前往 ${next}`}</div>
      <LoginForm next={next} users={demoUsers.map(({ id, name, role }) => ({ id, label: `${name} (${role})` }))} />
      <div className="my-4"><Link className="rounded-xl p-2 bg-[#0000001d]" href={AUTH_PATH}>回到說明</Link></div>
    </div>
  )
}

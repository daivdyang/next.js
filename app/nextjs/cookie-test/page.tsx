import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function Page() {
  const cookie = await cookies()
  const data = cookie.get('key')
  if (!data) {
    // throw a next.js error 'NEXT_REDIRECT' then response 307 for redirect to url
    redirect('/nextjs/cookie-test/api')
  }

  console.log('cookie test page data', data)
  return <div>{`Cookie 'key' data:${data.value}`}</div>
}

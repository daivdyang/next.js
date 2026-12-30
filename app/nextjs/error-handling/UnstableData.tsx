import { connection } from 'next/server'

/** a Server Component that fails about half of the time */
export async function UnstableData() {
  // render on every request, otherwise the result (or the error) would be fixed at build time
  await connection()

  // being random per request is the point of this demo
  // eslint-disable-next-line react-hooks/purity
  if (Math.random() < 0.5) {
    throw new Error('模擬資料庫連線失敗(含不該外洩的細節: db-host-01)')
  }

  return <div className="my-2 border-4 border-green-600 p-2">資料載入成功</div>
}

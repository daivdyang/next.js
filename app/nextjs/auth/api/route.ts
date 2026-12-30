import { getReport, getUser } from '../dal'

// An API answers with a status code instead of redirecting to a login page.
export async function GET() {
  // per user, so no cache may keep it
  const headers = { 'Cache-Control': 'private, no-store' }

  if (!await getUser()) return Response.json({ error: '請先登入' }, { status: 401, headers })
  const report = await getReport()
  if (!report) return Response.json({ error: '沒有權限' }, { status: 403, headers })
  return Response.json(report, { headers })
}

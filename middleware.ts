import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { AUTH_PATH, SESSION_COOKIE, loginUrl } from './app/nextjs/auth/constants'
import { VISIT_COOKIE, VISIT_HEADER } from './app/nextjs/middleware-test/constants'

// Middleware practice, shown on the /nextjs/middleware-test and /nextjs/auth pages.
// Only the paths in config.matcher run through this function.

// Cross-origin requests get Access-Control-Allow-Origin only from these origins.
// Try it from the browser console on https://nextjs.org:
//   fetch('https://<this site>/nextjs/middleware-test/api').then(r => r.json())
const allowedOrigins = ['https://nextjs.org', 'http://localhost:3000']

const corsOptions = {
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export function middleware(request: NextRequest) {
  return request.nextUrl.pathname.startsWith(AUTH_PATH) ? checkLogin(request) : middlewareTest(request)
}

// Only a shortcut to the login page: any value in the cookie passes.
// The real check is next to the data, in app/nextjs/auth/dal.ts.
function checkLogin(request: NextRequest) {
  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next()
  return NextResponse.redirect(new URL(loginUrl(request.nextUrl.pathname), request.url))
}

function middlewareTest(request: NextRequest) {
  const origin = request.headers.get('origin') ?? ''
  const corsHeaders: Record<string, string> = {
    ...corsOptions,
    // the response differs per Origin, so caches must not share it across origins
    Vary: 'Origin',
    // only echo the origin back when it is in the allow list
    ...(allowedOrigins.includes(origin) && { 'Access-Control-Allow-Origin': origin }),
  }

  // 1. CORS preflight: answer directly, no page or route handler runs
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, { status: 204, headers: corsHeaders })
  }

  // 2. respond directly from middleware: there is no app/nextjs/middleware-test/api route
  if (request.nextUrl.pathname === '/nextjs/middleware-test/api') {
    return NextResponse.json(
      { message: 'response from middleware', method: request.method, time: new Date().toISOString() },
      { headers: { ...corsHeaders, 'x-data-test': 'abc' } },
    )
  }

  // 3. continue to the page, passing data both ways:
  //    request header -> read by the page with headers()
  //    response header and cookie -> sent to the browser
  //    (a Server Component cannot set cookies, but middleware can)
  const previous = Number.parseInt(request.cookies.get(VISIT_COOKIE)?.value ?? '', 10)
  const visits = (Number.isInteger(previous) && previous >= 0 ? previous : 0) + 1

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set(VISIT_HEADER, String(visits))

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set('x-middleware-demo', 'hello from middleware')
  response.cookies.set(VISIT_COOKIE, String(visits), { path: '/nextjs/middleware-test', maxAge: 60 * 60 })
  return response
}

export const config = {
  matcher: ['/nextjs/middleware-test/:path*', '/nextjs/auth/dashboard', '/nextjs/auth/admin'],
}

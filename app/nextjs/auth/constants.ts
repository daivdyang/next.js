// shared with middleware.ts, so keep server-only code out of this file
export const SESSION_COOKIE = 'auth-session'
export const AUTH_PATH = '/nextjs/auth'
export const LOGIN_PATH = '/nextjs/auth/login'
export const DASHBOARD_PATH = '/nextjs/auth/dashboard'
export const ADMIN_PATH = '/nextjs/auth/admin'

/** `next` comes from the URL: only allow known pages, or a link could send the user to another site after login */
export const safeNext = (next: unknown) => (next === ADMIN_PATH ? ADMIN_PATH : DASHBOARD_PATH)

export const loginUrl = (next: string) => `${LOGIN_PATH}?next=${encodeURIComponent(next)}`

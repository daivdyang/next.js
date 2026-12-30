import 'server-only'
import { cache } from 'react'
import { redirect } from 'next/navigation'
import { loginUrl } from './constants'
import { readSession } from './session'

// Data Access Layer: everything that reads protected data goes through here,
// so the check cannot be forgotten by a page, a route handler or a Server Action.

export type User = { id: string; name: string; role: 'member' | 'admin' }

// Stands in for a database. There are no passwords because this site and its source are public.
export const demoUsers: User[] = [
  { id: 'member', name: '小明', role: 'member' },
  { id: 'admin', name: '管理員', role: 'admin' },
]

/** the logged-in user or null; cache() makes several calls in one render verify only once */
export const getUser = cache(async (): Promise<User | null> => {
  const session = await readSession()
  // the role is looked up here, not stored in the cookie, so changing it takes effect at once
  return demoUsers.find(({ id }) => id === session?.userId) ?? null
})

/** for pages: go to the login page when not logged in, and come back to `path` afterwards */
export async function requireUser(path: string) {
  return await getUser() ?? redirect(loginUrl(path))
}

/** null unless the user is an admin */
export async function getReport() {
  const user = await getUser()
  if (user?.role !== 'admin') return null
  return { title: '本月報表', visitors: 1234, generatedAt: new Date().toISOString() }
}

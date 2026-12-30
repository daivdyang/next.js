'use server'

export type FormState = { ok: boolean; message: string }

/** expected errors are returned as values, not thrown, so the form can show them */
export async function subscribe(_prevState: FormState, formData: FormData): Promise<FormState> {
  const email = formData.get('email')
  if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, message: 'Email 格式不正確' }
  }
  return { ok: true, message: `已收到 ${email}(僅示範，不會儲存)` }
}

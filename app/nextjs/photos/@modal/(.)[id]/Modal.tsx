'use client'

import { ReactNode, useLayoutEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

const buttonClass = 'rounded-xl p-2 bg-[#0000001d] dark:bg-gray-700'

export function Modal({ title, children }: { title: string; children: ReactNode }) {
  const router = useRouter()
  const ref = useRef<HTMLDialogElement>(null)
  const leaving = useRef(false)

  // showModal() traps focus, makes the page behind inert and supports Escape.
  // Closing in a layout effect cleanup happens before the element is removed,
  // so the browser can return focus to the clicked link.
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  // Every way of closing ends in the dialog's close event, which leaves the intercepted URL.
  // The event is asynchronous: ignore it when it comes from the cleanup above, where the dialog
  // is already gone, or open again after React Strict Mode has rerun the effect. When the user closes
  // it before that extra event arrives there are two events, so also make sure to go back only once.
  const onClose = () => {
    if (!ref.current || ref.current.open || leaving.current) return
    leaving.current = true
    router.back()
  }

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      // the padding is on the inner div, so a click on the dialog itself is a click on the backdrop
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      className="m-auto w-[min(90vw,32rem)] rounded-lg bg-white text-black backdrop:bg-black/60 dark:bg-gray-900 dark:text-white"
    >
      <div className="p-4">
        <div className="text-[1.2rem] font-bold">{title}</div>
        {children}
        <div className="flex gap-2">
          <button type="button" className={buttonClass} onClick={() => ref.current?.close()}>關閉</button>
          <button type="button" className={buttonClass} onClick={() => window.location.reload()}>重新整理，顯示完整頁面</button>
        </div>
      </div>
    </dialog>
  )
}

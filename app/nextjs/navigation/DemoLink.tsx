'use client'

import type { ReactNode } from 'react'
import Link, { useLinkStatus } from 'next/link'
import { useRouter } from 'next/navigation'
import { markClick } from './timing'

/** only works inside a <Link>; always rendered so that showing it does not shift the layout */
function LinkHint() {
  const { pending } = useLinkStatus()

  return (
    <span aria-hidden className={`ml-2 inline-block ${pending ? 'animate-pulse opacity-100 delay-100' : 'opacity-0'}`}>
      載入中 ...
    </span>
  )
}

type DemoLinkProps = {
  href: string
  prefetch?: boolean
  /** do not prefetch when visible, only once the pointer or focus is on the link */
  prefetchOnHover?: boolean
  children: ReactNode
}

export function DemoLink({ href, prefetch, prefetchOnHover, children }: DemoLinkProps) {
  const router = useRouter()
  const prefetchNow = prefetchOnHover ? () => router.prefetch(href, { kind: 'full' }) : undefined

  return (
    <Link
      href={href}
      prefetch={prefetchOnHover ? false : prefetch}
      onMouseEnter={prefetchNow}
      onFocus={prefetchNow}
      onClick={markClick}
      className="underline text-[blue] dark:text-sky-400"
    >
      {children}
      <LinkHint />
    </Link>
  )
}

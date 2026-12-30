'use client' // error boundaries must be Client Components

import { ErrorPanel, type ErrorPageProps } from '../ErrorPanel'

// Never shown in this demo: error.tsx does not wrap the layout.tsx of its own segment,
// so the error goes up to ../error.tsx
export default function ErrorPage(props: ErrorPageProps) {
  return <ErrorPanel caughtBy="layout-error/error.tsx" {...props} />
}

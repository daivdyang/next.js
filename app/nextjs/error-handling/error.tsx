'use client' // error boundaries must be Client Components

import { ErrorPanel, type ErrorPageProps } from './ErrorPanel'

export default function ErrorPage(props: ErrorPageProps) {
  return <ErrorPanel caughtBy="error-handling/error.tsx" {...props} />
}

'use client' // error boundaries must be Client Components

import { ErrorPanel, type ErrorPageProps } from '../ErrorPanel'

export default function ErrorPage(props: ErrorPageProps) {
  return <ErrorPanel caughtBy="nested/error.tsx" {...props} />
}

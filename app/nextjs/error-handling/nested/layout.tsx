import { ReactNode } from 'react'
import { Counter } from '../Counter'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="border-4 p-2">
      <div>nested/layout.tsx</div>
      <Counter name="內層 layout" />
      {children}
    </div>
  )
}

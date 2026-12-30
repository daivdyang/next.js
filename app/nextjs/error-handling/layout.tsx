import { ReactNode } from 'react'
import { Counter } from './Counter'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Error Handling]</div>
      <Counter name="外層 layout" />
      {children}
    </div>
  )
}

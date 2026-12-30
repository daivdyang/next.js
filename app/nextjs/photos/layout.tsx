import { ReactNode } from 'react'

// `modal` is the @modal slot: empty on the list, filled when a photo link is intercepted
export default function Layout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <div className="p-4">
      {children}
      {modal}
    </div>
  )
}

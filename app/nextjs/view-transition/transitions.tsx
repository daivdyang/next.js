import { ReactNode, ViewTransition } from 'react'

const byDirection = { 'nav-forward': 'vt-forward', 'nav-back': 'vt-back', default: 'none' }

/**
 * Slides a page in the direction given by the transitionTypes of the clicked <Link>.
 * Use it in each page.tsx: a layout stays mounted, so enter and exit never happen there.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={byDirection} exit={byDirection} default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}

/** Two of these with the same id, one on the old page and one on the new, morph into each other. */
export function PhotoTransition({ id, children }: { id: string; children: ReactNode }) {
  return (
    // the name has to be unique on the page; default="none" keeps it out of unrelated transitions
    <ViewTransition name={`vt-photo-${id}`} share="vt-morph" default="none">
      {children}
    </ViewTransition>
  )
}

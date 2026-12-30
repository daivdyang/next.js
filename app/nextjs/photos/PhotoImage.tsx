import type { Photo } from './data'

export function PhotoImage({ photo, className = '' }: { photo: Photo; className?: string }) {
  return <div role="img" aria-label={photo.title} className={`rounded-lg ${className}`} style={{ background: photo.background }} />
}

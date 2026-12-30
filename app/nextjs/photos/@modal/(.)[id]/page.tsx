import { notFound } from 'next/navigation'
import { getPhoto, photos } from '../../data'
import { PhotoImage } from '../../PhotoImage'
import { Modal } from './Modal'

export function generateStaticParams() {
  return photos.map(({ id }) => ({ id }))
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const photo = getPhoto((await params).id)
  if (!photo) {
    notFound()
  }

  return (
    <Modal title={`[Modal] ${photo.title}`}>
      <PhotoImage photo={photo} className="my-2 h-64" />
      <div className="py-2">{photo.description}</div>
      <div className="py-2">這是 @modal/(.)[id]/page.tsx，由列表的連結攔截而來．</div>
    </Modal>
  )
}

import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPhoto, photos } from '../data'
import { PhotoImage } from '../PhotoImage'

export function generateStaticParams() {
  return photos.map(({ id }) => ({ id }))
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const photo = getPhoto((await params).id)
  if (!photo) {
    notFound()
  }

  return (
    <div>
      <div className="text-[1.5rem]">{`[完整頁面] ${photo.title}`}</div>
      <PhotoImage photo={photo} className="my-2 h-96" />
      <div className="py-2">{photo.description}</div>
      <div className="py-2">這是 [id]/page.tsx，沒有經過攔截．</div>
      <Link className="rounded-xl p-2 bg-[#0000001d]" href={'/nextjs/photos'}>回到列表</Link>
    </div>
  )
}

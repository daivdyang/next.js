import { Suspense, ViewTransition } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { getPhoto, photos, type Photo } from '../../photos/data'
import { PhotoImage } from '../../photos/PhotoImage'
import { PageTransition, PhotoTransition } from '../transitions'

const PATH = '/nextjs/view-transition'
const buttonClass = 'rounded-xl p-2 bg-[#0000001d]'

async function Description({ photo }: { photo: Photo }) {
  // render on every request, so the loading state is always visible
  await connection()
  await new Promise((resolve) => setTimeout(resolve, 1200))

  return <div className="border-4 border-green-600 p-2">{photo.description}</div>
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const photo = getPhoto((await params).id)
  if (!photo) {
    notFound()
  }

  const index = photos.indexOf(photo)
  const previous = photos[index - 1]
  const next = photos[index + 1]

  return (
    // the key makes going from one photo to another a new page, instead of an update of the same one
    <PageTransition key={photo.id}>
      <div className="text-[1.5rem]">{photo.title}</div>
      {/* outside Suspense: the image has to be there when the navigation happens to be matched */}
      <PhotoTransition id={photo.id}>
        <PhotoImage photo={photo} className="my-2 h-80" />
      </PhotoTransition>

      <Suspense
        fallback={
          <ViewTransition exit="vt-reveal-out" default="none">
            <div className="border-4 p-2">說明載入中 ...</div>
          </ViewTransition>
        }
      >
        <ViewTransition enter="vt-reveal-in" default="none">
          <Description photo={photo} />
        </ViewTransition>
      </Suspense>

      <div className="my-4 flex gap-2">
        <Link className={buttonClass} href={PATH} transitionTypes={['nav-back']}>回到列表</Link>
        {previous && <Link className={buttonClass} href={`${PATH}/${previous.id}`} transitionTypes={['nav-back']}>上一張</Link>}
        {next && <Link className={buttonClass} href={`${PATH}/${next.id}`} transitionTypes={['nav-forward']}>下一張</Link>}
      </div>
    </PageTransition>
  )
}

import { notFound } from 'next/navigation'
import { createOgImage } from '@/components/og/ogImage'
import { mdCache } from '../data'

export { contentType, size } from '@/components/og/ogImage'
export const alt = '文章標題'

// create every image when building, so visitors never wait for the font and the rendering
export async function generateStaticParams() {
  return (await mdCache()).map(({ date }) => ({ date }))
}
export const dynamicParams = false

export default async function Image({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params
  const post = (await mdCache()).find(post => post.date === date)
  if (!post) notFound()
  return createOgImage(post.title, post.displayDate)
}

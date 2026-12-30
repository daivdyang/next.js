import type { Metadata } from 'next'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remark2rehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import { mdCache } from '../data'
import { notFound } from 'next/navigation'
import { SITE_NAME } from '@/data/site'
// import addClasses from 'rehype-add-classes'

export async function generateStaticParams() {
  // github markdown file list
  const list = await mdCache()
  return Promise.resolve(list)
}

function replaceImageUrl(input: string) {
  // ../public/img/posts/2025-02-05/01.png -> https://raw.githubusercontent.com/daivdyang/next.js/main/public/img/posts/2025-02-05/01.png
  return input.replace(/\.{2}\/public\/img\/posts/gim, 'https://raw.githubusercontent.com/daivdyang/next.js/main/public/img/posts')
}

type PageProps = { params: Promise<{ date: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { date } = await params
  // same cached list as the page, so this does not fetch the posts again
  const post = (await mdCache()).find(post => post.date === date)
  // the page itself responds with notFound()
  if (!post) return {}

  const { title, displayDate } = post
  // some posts have no paragraph to summarize; leave it out and inherit the site description
  const description = post.description || undefined
  const url = `/blog/${date}`

  return {
    title,
    ...(description && { description }),
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      title,
      description,
      url,
      publishedTime: displayDate,
    },
  }
}

export default async function Page({ params }: PageProps) {
  const { date } = await params
  const list = await mdCache()
  const post = list.find(post => post.date === date)

  if (!post) {
    notFound()
  }
  const fileContent = replaceImageUrl(post.content)
  const processContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remark2rehype)
    // .use(addClasses, {
    //   h1: 'text-[4rem]',
    //   code: 'lang-js', // add custom classname
    //   p: 'px-4'
    // })
    .use(rehypeStringify)
    .process(fileContent)
  const htmlContent = processContent.toString()

  return (
    <div>
      <div className='flex justify-between py-2'>
        <div>{post.displayDate}</div>
        <div className='text-[gray]'>{post.stats.text}</div>
      </div>
      <article className='prose dark:prose-invert lg:prose-xl' dangerouslySetInnerHTML={{ __html: htmlContent }}></article>
    </div>
  )
}
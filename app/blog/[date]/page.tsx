import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remark2rehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import { mdCache } from '../data'
import { notFound } from 'next/navigation'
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

function stripHackMDImageSize(input: string) {
  // HackMD image size syntax is not standard markdown, remove it so the image still renders
  // ![alt](https://example.com/a.png =250x) -> ![alt](https://example.com/a.png)
  return input.replace(/(!\[[^\]]*\]\(\S+)\s+=\d*x\d*\)/g, '$1)')
}

export default async function Page({ params } :{ params : Promise<{ date: string }> }) {
  const { date } = await params
  const list = await mdCache()
  const post = list.find(post => post.date === date)

  if (!post) {
    notFound()
  }
  const fileContent = stripHackMDImageSize(replaceImageUrl(post.content))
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
      <article className='prose lg:prose-xl' dangerouslySetInnerHTML={{ __html: htmlContent }}></article>
    </div>
  )
}
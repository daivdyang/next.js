import { cache } from 'react'
import readingTime, { type ReadTimeResults } from 'reading-time'
import { getSummary } from './summary'
import { parseFrontmatter } from './frontmatter'

export const mdFileList = [
  { date: '2025-08-15-01.md' },
  { date: '2025-07-31-01.md' },
  { date: '2025-07-27-01.md' },
  { date: '2025-06-23-01.md' },
  { date: '2025-05-14-01.md' },
  { date: '2025-04-14-02.md' },
  { date: '2025-04-14-01.md' },
  { date: '2025-03-09-01.md' },
  { date: '2025-02-05-01.md' },
  { date: '2024-11-08-01.md' },
  { date: '2023-07-03-01.md' },
  { date: '2022-09-07-01-.md' },
  { date: '2022-09-05-02-.md' },
  { date: '2022-09-05-01.md' },
  { date: '2021-04-14-01.md' },
  { date: '2020-03-04-01.md' },
  { date: '2019-12-08-01.md' },
  { date: '2019-09-10-01.md' },
  { date: '2019-04-07-01.md' },
  { date: '2019-01-08-01.md' },
]

// Markdown file path. A deployment reads the posts of its own commit: the URL of `main` stays the same
// after a push, so GitHub's or the build's cache could still return the previous version.
const ref = process.env.POSTS_COMMIT || 'refs/heads/main'
// The content of a commit never changes, so a deployment does not need to regenerate its posts (and their
// share images) with ISR. Only `main` is checked again, once a day.
const postsRevalidate = process.env.POSTS_COMMIT ? false : 24 * 3600
const getUrl = (date: string) => `https://github.com/daivdyang/next.js/raw/${ref}/posts/${date}`

type MarkDownInfo = {
  /** create date */
  date: string
  content: string
  stats: ReadTimeResults
  displayDate: string
  title: string
  description: string
}

const Unknown = 'Unknown'

function stripHackMDImageSize(input: string) {
  // HackMD image size syntax is not standard markdown, remove it so the image still renders
  // ![alt](https://example.com/a.png =250x) -> ![alt](https://example.com/a.png)
  return input.replace(/(!\[[^\]]*\]\(\S+)\s+=\d*x\d*\)/g, '$1)')
}

/** turn a post file's raw markdown into the info the blog list and post page need */
export function parsePost(date: string, rawContent: string): MarkDownInfo {
  // frontmatter is metadata, keep it out of the rendered content, reading time and summary
  const { data: frontmatter, content } = parseFrontmatter(rawContent, date)
  const mdContent = stripHackMDImageSize(content)
  const stats = readingTime(mdContent)
  const [displayDate] = /\d{4}-\d{2}-\d{2}/.exec(date) ?? []
  const [, title] = /^\s*# (.+)/.exec(mdContent) ?? []

  return {
    date,
    content: mdContent,
    stats,
    displayDate: displayDate ?? Unknown,
    title: title?.trim() || Unknown,
    description: frontmatter.description ?? getSummary(mdContent)
  }
}

// markdown file list cache
export const mdCache = cache(async () => {
  const list: MarkDownInfo[] = []
  for (const { date } of mdFileList) {
    const url = getUrl(date)
    const rawContent = await (await fetch(url, { next: { revalidate: postsRevalidate } })).text()
    list.push(parsePost(date, rawContent))
  }

  return list
})
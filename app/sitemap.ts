import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/site'
import { mdFileList } from './blog/data'

const toUrl = (path: string) => new URL(path, SITE_URL).toString()

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: toUrl('/') },
    { url: toUrl('/blog') },
    ...mdFileList.map(({ date }) => ({
      url: toUrl(`/blog/${date}`),
      // the publish date, taken from the YYYY-MM-DD file name prefix
      lastModified: date.slice(0, 10),
    })),
  ]
}

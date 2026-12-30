import { createOgImage } from '@/components/og/ogImage'
import { SITE_NAME } from '@/data/site'

export { contentType, size } from '@/components/og/ogImage'
export const alt = SITE_NAME

// default for every page without its own image
export default function Image() {
  return createOgImage(SITE_NAME, '技術文章與筆記')
}

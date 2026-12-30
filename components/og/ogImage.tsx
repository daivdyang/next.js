import { ImageResponse } from 'next/og'
import { SITE_NAME } from '@/data/site'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const FONT = 'Noto Sans TC'

// A full Chinese font is several MB. Google Fonts can return only the characters in `text`, a few KB.
async function loadFont(text: string) {
  const chars = Array.from(new Set(text)).sort().join('')
  const cssUrl = `https://fonts.googleapis.com/css2?family=${FONT.replaceAll(' ', '+')}:wght@700&text=${encodeURIComponent(chars)}`
  // the images are created when building: without the font every Chinese character would be an empty box,
  // so let the build fail instead of publishing those
  const css = await fetchOk(cssUrl)
  // ImageResponse cannot read woff2; Google sends ttf because this request has no browser user agent
  const [, fontUrl] = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(await css.text()) ?? []
  if (!fontUrl) throw new Error(`[og image] no ttf font in ${cssUrl}`)
  return (await fetchOk(fontUrl)).arrayBuffer()
}

async function fetchOk(url: string) {
  const response = await fetch(url, { cache: 'force-cache' })
  if (!response.ok) throw new Error(`[og image] ${response.status} from ${url}`)
  return response
}

/** the picture shown when a page is shared; only flexbox and a subset of CSS work here */
export async function createOgImage(title: string, note: string) {
  const data = await loadFont(`${title}${note}${SITE_NAME}…`)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          color: '#fff',
          backgroundColor: '#030712',
          backgroundImage: 'linear-gradient(135deg, #030712 50%, #1e3a8a)',
          fontFamily: FONT,
        }}
      >
        <div
          style={{
            display: 'block',
            // three lines of either size fit above the footer
            fontSize: Array.from(title).length > 30 ? 64 : 80,
            lineHeight: 1.35,
            lineClamp: 3,
            wordBreak: 'break-word',
          }}
        >
          {title}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 36 }}>
          <div style={{ color: '#60a5fa' }}>{SITE_NAME}</div>
          <div style={{ color: '#9ca3af' }}>{note}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: FONT, data, weight: 700, style: 'normal' }] },
  )
}

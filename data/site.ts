export const SITE_NAME = 'Knock Space'

// Public origin of the site, used for absolute URLs (canonical, Open Graph, sitemap, robots).
// Those pages are prerendered, so NEXT_PUBLIC_SITE_URL has to be set when building.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

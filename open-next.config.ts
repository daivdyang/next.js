import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

// Serve pages and fetch data prerendered at build time from Workers static assets.
// This cache is read-only: `revalidate` does not regenerate pages, a new deploy does.
// Switch to the R2 incremental cache if revalidation is needed (https://opennext.js.org/cloudflare/caching).
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
})

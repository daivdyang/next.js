import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import kvIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache'
import memoryQueue from '@opennextjs/cloudflare/overrides/queue/memory-queue'

// ISR: prerendered pages and fetch data are stored in Workers KV, so they can be replaced while the site is running.
// KV works without enabling R2 on the account, but it is eventually consistent: a regenerated page can take about a
// minute to show up. The free plan allows 1,000 writes a day, so avoid short `revalidate` times.
// When a stale page is requested, the queue asks this Worker (WORKER_SELF_REFERENCE) to generate it again.
// The memory queue only removes duplicates within one Worker instance: with more traffic, a page may be
// generated a few times at once. Switch to the Durable Object queue if that becomes a problem; Workers with
// a Durable Object get no version URLs for other branches.
// revalidateTag / revalidatePath also need a tag cache, which is not configured
// (https://opennext.js.org/cloudflare/caching).
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  queue: memoryQueue,
  enableCacheInterception: true,
})

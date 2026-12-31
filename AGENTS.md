<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project notes

Personal blog (`/blog`) and Next.js practice pages (`/nextjs`), deployed to Cloudflare Workers with OpenNext. See `README.md` for setup and deployment, and `docs/` for the reasons behind past decisions.

### Commands

- Use Node.js 24 (`nvm use`); the build fails on Node.js 20.
- There is no test suite. Check changes with `npm run lint`, `npx tsc --noEmit` and `npm run build`. Do not run `tsc` and the build at the same time: the build recreates `.next/types`.
- `npm run dev` does not show ISR behavior. Use `npm run build && npm run start`, or `npm run preview` for the Cloudflare runtime.

### Deployment

- Pushing to `main` deploys the live site. Each deployment uses about 150 of the 1,000 free daily KV writes, so do not push only to test something.
- Deploy with `npm run deploy`, never `wrangler deploy`, which skips the KV cache.
- Every ISR regeneration is also a KV write: keep `revalidate` at 300 seconds or more.
- There is no tag cache, so `revalidateTag` and `revalidatePath` do not work on the live site.
- Keep `middleware.ts`. Next.js 16 renames it to `proxy.ts`, but OpenNext support for that is experimental.

### Content

- Posts are fetched from GitHub, not from local files: edits in `posts/` do not show up locally until they are pushed to `main`.
- A new post also needs an entry in `mdFileList` in `app/blog/data.ts` (newest first).
- A new practice page goes in `app/nextjs/<name>/` and needs a link in `app/nextjs/page.tsx`.

### Code

- Effects that start timers or async loops must stop them in their cleanup. Clicking a link to the current page can rerun an effect, because props from Server Components get new references.

import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    // Set by Cloudflare Workers Builds, empty elsewhere. Inlined here because the variable only exists
    // while building, and the Worker has to use the same URLs to find the posts cached by the build.
    POSTS_COMMIT: process.env.WORKERS_CI_COMMIT_SHA ?? '',
  },
  // allowedDevOrigins: ['10.45.110.108']
};

export default nextConfig;

// make Cloudflare bindings available to `next dev` through getCloudflareContext()
initOpenNextCloudflareForDev()

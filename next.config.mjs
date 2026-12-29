import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // allowedDevOrigins: ['10.45.110.108']
};

export default nextConfig;

// make Cloudflare bindings available to `next dev` through getCloudflareContext()
initOpenNextCloudflareForDev()

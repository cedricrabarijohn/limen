import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Monorepo packages are transpiled by Next.
  transpilePackages: ['ui', 'bricks'],
}

// Payload v3 registers itself inside the Next app (same process, same container).
export default withPayload(nextConfig)

// A GitHub Pages project site is served from /<repo>, so the build needs that
// prefix. NEXT_PUBLIC_BASE_PATH is set by the deploy workflow; it stays empty
// for a local build and for a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
}

export default nextConfig

// Static export so the site can be hosted on GitHub Pages (or any static host).
// For a project page like https://user.github.io/portfolio, build with:
//   NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
}

export default nextConfig

import nextI18nextConfig from "./next-i18next.config.js"
import { securityHeaders } from "./security-headers.mjs"

const production = process.env.NODE_ENV === "production"

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: nextI18nextConfig.i18n,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders({ production }) }]
  },
  images: {
    // Optimized images come from content-hashed static imports, so a new
    // image always gets a new URL and can be cached for a year.
    minimumCacheTTL: 31536000,
  },
}

export default nextConfig

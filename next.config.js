/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/webp'],
    remotePatterns: [],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  webpack: (config) => {
    // Fix for react-pdf and pdfjs-dist
    config.resolve.alias.canvas = false
    config.resolve.alias.encoding = false
    
    return config
  },
}

module.exports = nextConfig

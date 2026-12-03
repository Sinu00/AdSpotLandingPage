/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'adspotevent.com',
      },
      // Instagram feed images (media_url / thumbnail_url from the Graph API)
      { protocol: 'https', hostname: '**.cdninstagram.com' },
      { protocol: 'https', hostname: '**.fbcdn.net' },
    ],
  },
  async redirects() {
    // www.adspotevent.com served a full duplicate of the site; send it to the main domain.
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.adspotevent.com' }],
        destination: 'https://adspotevent.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig

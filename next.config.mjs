/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/qr',
        destination: '/pages/qr',
        permanent: true,
      },
      {
        source: '/scan',
        destination: '/pages/qr',
        permanent: true,
      },
    ]
  },
}

export default nextConfig

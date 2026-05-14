import type { Metadata } from 'next'
import { SITE, META } from '@/lib/content'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: META.home.title,
    template: `%s | ${SITE.name}`,
  },
  description: META.home.description,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: META.home.ogTitle,
    description: META.home.ogDescription,
    url: SITE.url,
    siteName: SITE.name,
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}

import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Radiance Laser & Medspa | Premium Laser Hair Removal',
  description:
    'Experience medical-grade laser hair removal with spa-level comfort. FDA-approved technology, board-certified specialists. Book your free consultation today.',
  keywords: [
    'laser hair removal',
    'medspa',
    'permanent hair removal',
    'skin treatment',
    'medical spa',
    'aesthetic treatments',
  ],
  authors: [{ name: 'Radiance Laser & Medspa' }],
  openGraph: {
    title: 'Radiance Laser & Medspa | Premium Laser Hair Removal',
    description:
      'Silky smooth skin, permanently. Medical-grade precision meets spa-level comfort.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Radiance Laser & Medspa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Radiance Laser & Medspa',
    description: 'Premium laser hair removal with spa-level comfort',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#FAFAF9',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SpeedInsights />
      </body>
    </html>
  )
}

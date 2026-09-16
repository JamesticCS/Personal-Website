import '@/app/globals.css'
import 'katex/dist/katex.min.css'
import type { ReactNode } from 'react'
import type { Metadata, Viewport } from 'next'
import { Source_Serif_4 } from 'next/font/google'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import { profile } from '@/content/profile'

const serif = Source_Serif_4({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fcfcfa' },
    { media: '(prefers-color-scheme: dark)', color: '#17191d' },
  ],
}

const description = profile.tagline

export const metadata: Metadata = {
  metadataBase: new URL('https://www.jessehines.ca'),
  title: {
    default: profile.name,
    template: `%s | ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name }],
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    title: profile.name,
    description,
    siteName: profile.name,
  },
  icons: {
    icon: [{ url: '/favicon.svg' }],
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={serif.variable}>
      <body className="font-serif">
        <div className="fade-in mx-auto flex min-h-dvh max-w-page flex-col px-5 py-6 sm:px-6 sm:py-8">
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}

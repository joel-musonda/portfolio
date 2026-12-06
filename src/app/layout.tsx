import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Link from 'next/link'
import './globals.css'
import { Analytics } from "@vercel/analytics/next"
import { PostHogProvider } from '@/components/PostHogProvider'
import { JsonLd } from '@/components/JsonLd'
import { personSchema, siteConfig, websiteSchema } from '@/lib/site'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans'
})

const mono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono'
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  keywords: [...siteConfig.keywords],
  category: 'technology',
  alternates: {
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Joel Musonda — Machine Learning Developer & Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '5b4fb3ad962c0937',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${mono.variable}`}>
      <body className="bg-neutral-950 text-neutral-100 font-sans antialiased min-h-screen flex flex-col selection:bg-neutral-800 selection:text-neutral-100">
        <JsonLd data={personSchema} />
        <JsonLd data={websiteSchema} />

        {/* Floating Glassmorphism Header */}
        <header className="sticky top-3 sm:top-4 z-50 mx-auto max-w-2xl px-3 sm:px-4 w-full">
          <nav className="flex items-center justify-between rounded-full border border-neutral-800 bg-neutral-900/80 px-4 sm:px-6 py-2.5 sm:py-3 backdrop-blur-md shadow-lg text-xs sm:text-sm">
            <Link href="/" className="font-semibold tracking-tight hover:text-neutral-400 transition-colors shrink-0">
              Joel Musonda
            </Link>
            <div className="flex items-center space-x-3 sm:space-x-5 text-neutral-400 font-medium">
              <Link href="/projects" className="hover:text-neutral-100 transition-colors">
                Projects
              </Link>
              <Link href="/blog" className="hover:text-neutral-100 transition-colors">
                Blog
              </Link>
              <Link href="/questions" className="hover:text-neutral-100 transition-colors">
                Questions
              </Link>
              <a 
                href="https://github.com/joel-musonda" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-neutral-100 transition-colors"
              >
                github ↗
              </a>
            </div>
          </nav>
        </header>

        {/* Main Page Content */}
        <main className="flex-1 max-w-2xl mx-auto px-4 w-full py-8 sm:py-12">
          <PostHogProvider>{children}</PostHogProvider>
        </main>

        {/* Minimal Footer */}
        <footer className="max-w-2xl mx-auto px-4 py-6 sm:py-8 w-full border-t border-neutral-900 text-xs text-neutral-500 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} • Built by Joel Musonda</p>
        </footer>

        <Analytics />
      </body>
    </html>
  )
}
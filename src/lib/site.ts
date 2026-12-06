import type { Metadata } from 'next'

export const siteConfig = {
  name: 'Joel Musonda',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://joelmusonda.vercel.app',
  locale: 'en_US',
  title: 'Joel Musonda — Machine Learning Developer & Software Developer',
  description:
    'Joel Musonda is a machine learning developer and software developer in Lusaka, Zambia, and an aspiring AI researcher. He writes about deep learning, neural networks, computer vision, and building products.',
  author: {
    name: 'Joel Musonda',
    github: 'https://github.com/joel-musonda',
    email: 'joel1musonda2@gmail.com',
  },
  keywords: [
    'Joel Musonda',
    'machine learning developer',
    'software developer',
    'aspiring AI researcher',
    'deep learning',
    'neural networks',
    'computer vision',
    'artificial intelligence',
    'Python',
    'Lusaka',
    'Zambia',
  ],
} as const

export function absoluteUrl(path = '/'): string {
  return new URL(path, siteConfig.url).toString()
}

type BuildMetadataOptions = {
  title: string
  description: string
  path: string
  keywords?: string[]
  absoluteTitle?: boolean
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  tags?: string[]
  authors?: string[]
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
  type = 'website',
  publishedTime,
  modifiedTime,
  tags,
  authors,
}: BuildMetadataOptions): Metadata {
  const url = absoluteUrl(path)
  const image = {
    url: absoluteUrl('/opengraph-image'),
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — Machine Learning Developer & Software Developer`,
  }

  const openGraph: Metadata['openGraph'] =
    type === 'article'
      ? {
          type: 'article',
          url,
          siteName: siteConfig.name,
          locale: siteConfig.locale,
          title,
          description,
          images: [image],
          publishedTime,
          modifiedTime,
          authors,
          tags,
        }
      : {
          type: 'website',
          url,
          siteName: siteConfig.name,
          locale: siteConfig.locale,
          title,
          description,
          images: [image],
        }

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: path,
      types: {
        'application/rss+xml': '/feed.xml',
      },
    },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  }
}

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${siteConfig.url}/#person`,
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: 'Machine Learning Developer & Software Developer',
  description: siteConfig.description,
  email: siteConfig.author.email,
  sameAs: [siteConfig.author.github],
  knowsAbout: [
    'Machine Learning',
    'Deep Learning',
    'Artificial Intelligence',
    'Neural Networks',
    'Computer Vision',
    'Software Engineering',
    'Python',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lusaka',
    addressCountry: 'ZM',
  },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: 'en',
  publisher: { '@id': `${siteConfig.url}/#person` },
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function blogPostingSchema(post: {
  title: string
  summary: string
  date: string
  slugAsParams: string
  tags: string[]
  wordCount?: number
}) {
  const url = absoluteUrl(`/blog/${post.slugAsParams}`)

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.summary,
    image: absoluteUrl('/opengraph-image'),
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en',
    url,
    wordCount: post.wordCount,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@id': `${siteConfig.url}/#person` },
    publisher: { '@id': `${siteConfig.url}/#person` },
    keywords: post.tags.join(', '),
    articleSection: post.tags[0],
    isPartOf: { '@id': `${siteConfig.url}/#website` },
  }
}

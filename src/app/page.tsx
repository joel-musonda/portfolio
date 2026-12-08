import type { Metadata } from 'next'
import Link from 'next/link'
import { posts } from '@velite'
import { ExternalLink } from 'lucide-react'
import { buildMetadata, siteConfig } from '@/lib/site'

export const metadata: Metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: '/',
  keywords: [...siteConfig.keywords],
  absoluteTitle: true,
})

// Featured projects list highlighting your latest work
const featuredProjects = [
  {
    title: 'Isotope',
    description: 'An autonomous software maintenance platform that monitors applications, detects failures, investigates their underlying causes, prepares code corrections, tests those corrections, and provides evidence for developers to review.',
    tags: ['Python', 'TypeScript', 'Telemetry', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'LLM'],
    link: 'https://isotopeide.vercel.app/',
    github: 'https://github.com/joel-musonda/isotope',
    year: '2026',
  },
  {
    title: 'Pneumonia Classifier (CNN)',
    description: 'How many labeled chest X-rays does a convolutional neural network need to detect pneumonia, and how much of the performance lost to scarce labels can data augmentation and self-supervised pretraining recover?.',
    tags: [' Python', ' NumPy', ' Pandas', ' Google Colab'],
    link: 'https://github.com/joel-musonda',
    github: 'https://github.com/joel-musonda/cnn-pneumonia-classification',
    year: '2026',
  }
]

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export default function Home() {
  // Sort posts by date (newest first) without mutating the original array
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="space-y-16">
      
      {/* Hero Section */}
      <section className="space-y-4 pt-4">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl">
          Hi, I&apos;m Joel
        </h1>
        <p className="text-sm font-mono text-neutral-500">
          Software Developer · Machine Learning Developer · Aspiring AI Researcher
        </p>
        <p className="text-neutral-400 leading-relaxed text-base">
          I&apos;m fascinated by neural networks, human-computer interaction and deep learning.
          AI is going to change the way we work, learn, and create. Can we build it to continuously perceive the world, learn from it, and make decisions based on that knowledge?
          Can we proliferate it to every human being on the planet so we all have access to the same knowledge and information?
        </p>
        <p className="text-neutral-400 leading-relaxed text-base">
          I want to dedicate my undergrad to solving the former; in doing so, more talent, effort, and resources can be devoted to the latter.
        </p>
      </section>

      {/* A Lil About Me Section */}
      <section className="space-y-4">
        <h2 className="text-sm font-mono text-neutral-500 uppercase tracking-wider">
          // A little About Me
        </h2>
        <div className="text-neutral-400 text-base leading-relaxed space-y-4">
          <p>
            I&apos;m currently studying A-Levels at <a href="https://cruciblelusaka.org" target="_blank" rel="noreferrer" className="text-neutral-200 underline underline-offset-4 hover:text-white transition-colors">Crucible International Leadership Academy of Lusaka</a>. 
            I enjoy reading books (I occasionally write book reviews here). I&apos;m deeply interested in human ingenuity, learning, and working with like-minded individuals to build products that solve real-world problems. I love to learn and share knowledge, which is why I write about my experiences and learnings on this blog.
          </p>
          <p>
            Currently, I&apos;m the founder and lead organizer of <a href="https://tedxcruciblelusaka.netlify.app" target="_blank" rel="noreferrer" className="text-neutral-200 underline underline-offset-4 hover:text-white transition-colors">TEDx Crucible Lusaka</a>; previously I co-founded an electronics maker lab, where we repurposed discarded e-waste to build robotics projects.
          </p>
          <p>
            When I&apos;m not writing code or building stuff, you can find me playing Go, padel or swimming. I also enjoy walking in parks, hiking as well as camping with friends and family. 
          </p>
          <p className="text-neutral-300 font-medium">
            I actively respond to emails and am always open to connecting with
            like-minded individuals. Say hello at{" "}
            <a
              href="mailto:joel1musonda2@gmail.com"
              className="text-neutral-200 underline underline-offset-4 hover:text-white transition-colors"
            >
              joel1musonda2@gmail.com
            </a>
            .
          </p>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="space-y-6">
        <div className="flex justify-between items-baseline">
          <h2 className="text-sm font-mono text-neutral-500 uppercase tracking-wider">
            // What I&apos;m Working on
          </h2>
          <Link href="/projects" className="text-xs font-mono text-neutral-400 hover:text-white transition-colors">
            View all projects →
          </Link>
        </div>
        <div className="grid gap-4">
          {featuredProjects.map((project, idx) => (
            <div
              key={idx}
              className="group block p-5 rounded-xl border border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 hover:bg-neutral-900/80 transition-all space-y-3"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-neutral-200 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <span className="text-xs text-neutral-500 font-mono">{project.year}</span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="px-2 py-0.5 text-xs rounded border border-neutral-800 bg-neutral-900 text-neutral-300 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 pt-2 border-t border-neutral-800/60 text-xs font-mono text-neutral-400">
                <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-neutral-100 transition-colors">
                  Live Demo <ExternalLink size={11} />
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-neutral-100 transition-colors">
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="space-y-6">
        <div className="flex justify-between items-baseline">
          <h2 className="text-sm font-mono text-neutral-500 uppercase tracking-wider">
            // Recent Writings
          </h2>
          <Link href="/blog" className="text-xs font-mono text-neutral-400 hover:text-white transition-colors">
            View all writing →
          </Link>
        </div>
        <div className="divide-y divide-neutral-900 border-t border-b border-neutral-900">
          {sortedPosts.slice(0, 2).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slugAsParams}`}
              className="group block py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 hover:opacity-80 transition-opacity"
            >
              <span className="font-medium text-neutral-200 group-hover:text-white">
                {post.title}
              </span>
              <time dateTime={post.date} className="text-xs text-neutral-500 font-mono">
                {formatDate(post.date)}
              </time>
            </Link>
          ))}
          {sortedPosts.length === 0 && (
            <p className="py-4 text-sm text-neutral-500 italic">No posts published yet.</p>
          )}
        </div>
      </section>

    </div>
  )
}
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@velite";
import { MdxContent } from "@/components/MdxContent";
import { ScrollTracker } from "@/components/ScrollTracker";
import { JsonLd } from "@/components/JsonLd";
import {
  blogPostingSchema,
  breadcrumbSchema,
  buildMetadata,
  siteConfig,
} from "@/lib/site";

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slugAsParams,
  }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slugAsParams === slug);

  if (!post) {
    return {};
  }

  return buildMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slugAsParams}`,
    keywords: post.tags,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.date,
    tags: post.tags,
    authors: [siteConfig.author.name],
  });
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slugAsParams === slug);

  if (!post) {
    notFound();
  }

  const relatedByTag = posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      sharedTags: p.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .filter((entry) => entry.sharedTags > 0)
    .sort((a, b) => b.sharedTags - a.sharedTags)
    .slice(0, 3)
    .map((entry) => entry.post);

  const relatedPosts =
    relatedByTag.length > 0
      ? relatedByTag
      : [...posts]
          .filter((p) => p.slug !== post.slug)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 3);

  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
      <JsonLd
        data={blogPostingSchema({
          ...post,
          wordCount: post.metadata.wordCount,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slugAsParams}` },
        ])}
      />

      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-neutral-500">
          <li>
            <Link href="/" className="hover:text-neutral-200 transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/blog"
              className="hover:text-neutral-200 transition-colors"
            >
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li
            aria-current="page"
            className="truncate max-w-[16rem] text-neutral-400"
          >
            {post.title}
          </li>
        </ol>
      </nav>

      <header className="mb-10 border-b border-neutral-800 pb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-100 leading-snug">
          {post.title}
        </h1>
        <p className="mt-3 text-xs text-neutral-400 font-mono">
          By {siteConfig.author.name}
          {" · "}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {" · "}
          {post.metadata.readingTime} min read
        </p>
        {post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="px-2 py-0.5 text-xs rounded border border-neutral-800 bg-neutral-900 text-neutral-300 font-mono"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div id="post-content" className="prose prose-invert max-w-none">
        <MdxContent code={post.code} />
      </div>

      {relatedPosts.length > 0 && (
        <aside className="mt-14 border-t border-neutral-800 pt-8">
          <h2 className="text-sm font-mono text-neutral-500 uppercase tracking-wider">
            {'// Related reading'}
          </h2>
          <ul className="mt-4 space-y-3">
            {relatedPosts.map((related) => (
              <li key={related.slug}>
                <Link
                  href={`/blog/${related.slugAsParams}`}
                  className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                >
                  <span className="text-neutral-200 group-hover:text-white transition-colors">
                    {related.title}
                  </span>
                  <time
                    dateTime={related.date}
                    className="text-xs text-neutral-500 font-mono"
                  >
                    {formatDate(related.date)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <ScrollTracker targetId="post-content" />
    </article>
  );
}
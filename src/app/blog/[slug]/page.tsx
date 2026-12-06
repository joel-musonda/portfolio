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
      </header>

      <div id="post-content" className="prose prose-invert max-w-none">
        <MdxContent code={post.code} />
      </div>

      <ScrollTracker targetId="post-content" />
    </article>
  );
}
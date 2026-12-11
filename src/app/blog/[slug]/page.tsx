import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleProse } from "@/components/article-prose";
import { MdxContent } from "@/components/mdx-content";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/blog";

export const dynamicParams = false;

function formatPublicationDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00.000Z`));
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getBlogPostBySlug((await params).slug);

  return post ? { title: post.title, description: post.description } : {};
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="px-6 pb-28 pt-32 sm:pb-36 sm:pt-40">
      <header className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-medium tracking-[0.14em] text-[var(--muted)]">
          {post.category}
        </p>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
          {post.title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
          {post.description}
        </p>
        <p className="mt-8 text-sm text-[var(--subtle)]">
          By Revat Saharan <span aria-hidden="true">·</span>{" "}
          <time dateTime={post.date}>{formatPublicationDate(post.date)}</time>{" "}
          <span aria-hidden="true">·</span> {post.readingTimeMinutes} min read
        </p>
      </header>

      <article className="mt-20 sm:mt-24">
        <ArticleProse>
          <MdxContent source={post.content} />
        </ArticleProse>
      </article>
    </main>
  );
}

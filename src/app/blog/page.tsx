import Link from "next/link";
import { getBlogPosts, type BlogArticleMetadata } from "@/lib/blog";

function formatPublicationDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00.000Z`));
}

function groupPostsByYear(posts: BlogArticleMetadata[]) {
  return posts.reduce<Map<string, BlogArticleMetadata[]>>((groups, post) => {
    const year = post.date.slice(0, 4);
    const currentPosts = groups.get(year) ?? [];

    currentPosts.push(post);
    groups.set(year, currentPosts);
    return groups;
  }, new Map());
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const postsByYear = groupPostsByYear(posts);

  return (
    <main className="px-6 pb-28 pt-32 sm:pb-36">
      <div className="mx-auto max-w-[var(--content-width)]">
        <header className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-[var(--muted)]">
            WRITING
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Notes on building AI systems that have to work.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            Engineering notes on production AI, reliability, evaluation,
            retrieval, and the decisions behind building systems beyond the
            prototype.
          </p>
        </header>

        <div className="mt-36 space-y-20 sm:mt-44 sm:space-y-28">
          {[...postsByYear].map(([year, yearPosts]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h2
                id={`year-${year}`}
                className="mb-6 text-sm font-medium tracking-[0.16em] text-[var(--muted)]"
              >
                {year}
              </h2>

              <div className="border-t border-[var(--border)]">
                {yearPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group block border-b border-[var(--border)] transition-colors duration-200 md:hover:border-[var(--subtle)]"
                  >
                    <article className="py-10 sm:py-12">
                      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
                        <div className="max-w-3xl">
                          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                            {post.category}
                          </p>
                          <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.025em] opacity-90 transition-opacity duration-200 md:group-hover:opacity-100 sm:text-3xl">
                            {post.title}
                          </h3>
                          <p className="mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                            {post.description}
                          </p>
                          <p className="mt-5 text-sm text-[var(--subtle)]">
                            <time dateTime={post.date}>
                              {formatPublicationDate(post.date)}
                            </time>
                            <span aria-hidden="true"> · </span>
                            {post.readingTimeMinutes} min read
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="hidden self-end text-xl transition-transform duration-200 group-hover:translate-x-1 md:block"
                        >
                          →
                        </span>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

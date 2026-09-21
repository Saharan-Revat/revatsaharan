import Link from "next/link";
import { getBlogPosts, type BlogArticleMetadata } from "@/lib/blog";

function formatPublicationDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "UTC",
    day: "numeric",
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
    <main className="px-5 pb-28 pt-32 sm:px-8 sm:pb-36">
      <div className="mx-auto max-w-5xl">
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

        <div className="mt-28 space-y-20 sm:mt-36 sm:space-y-28">
          {[...postsByYear].map(([year, yearPosts]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <div className="flex items-baseline justify-between gap-6 border-b border-[var(--border)] pb-4">
                <h2
                  id={`year-${year}`}
                  className="text-sm font-medium tracking-[0.16em] text-[var(--muted)]"
                >
                  {year}
                </h2>
                <p className="text-sm text-[var(--subtle)]">
                  {yearPosts.length}{" "}
                  {yearPosts.length === 1 ? "article" : "articles"}
                </p>
              </div>

              <div>
                {yearPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group block border-b border-[var(--border)]"
                  >
                    <article className="py-9 sm:py-11">
                      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
                        <div className="min-w-0">
                          <h3 className="max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.025em] transition-transform duration-200 ease-out motion-safe:md:group-hover:translate-x-1 sm:text-3xl">
                            {post.title}
                          </h3>
                          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                            {post.description}
                          </p>
                          <div className="mt-7 flex items-end justify-between gap-6 text-xs text-[var(--subtle)] sm:text-sm">
                            <p className="min-w-0 uppercase tracking-[0.12em]">
                              {post.category}
                              <span aria-hidden="true" className="mx-2">
                                ·
                              </span>
                              <span className="normal-case tracking-normal">
                                {post.readingTimeMinutes} min read
                              </span>
                            </p>
                            <span
                              aria-hidden="true"
                              className="shrink-0 text-base transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 sm:text-lg"
                            >
                              ↗
                            </span>
                          </div>
                        </div>

                        <time
                          dateTime={post.date}
                          className="order-first text-sm text-[var(--subtle)] md:order-none md:pt-1"
                        >
                          {formatPublicationDate(post.date)}
                        </time>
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

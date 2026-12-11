import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI systems Revat Saharan has built, with the architecture, decisions, results and limitations behind them.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="px-5 pb-28 pt-32 sm:px-8 sm:pb-36">
      <div className="mx-auto max-w-5xl">
        <header className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-[var(--muted)]">
            PROJECTS
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Systems I&apos;ve built, and what building them taught me.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            Each project is written up as a case study: the problem, the
            architecture, the decisions behind it, measured results, and what
            still doesn&apos;t work.
          </p>
        </header>

        <div className="mt-28 border-t border-[var(--border)] sm:mt-36">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block border-b border-[var(--border)]"
            >
              <article className="py-9 sm:py-11">
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--subtle)] sm:text-sm">
                  {project.category}
                </p>
                <h2 className="mt-4 max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.025em] transition-transform duration-200 ease-out motion-safe:md:group-hover:translate-x-1 sm:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                  {project.description}
                </p>
                <div className="mt-7 flex items-end justify-between gap-6">
                  <p className="min-w-0 font-mono text-xs leading-relaxed text-[var(--subtle)]">
                    {project.stack}
                  </p>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-base transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1 sm:text-lg"
                  >
                    →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

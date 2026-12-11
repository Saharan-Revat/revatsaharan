import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleProse } from "@/components/article-prose";
import { MdxContent } from "@/components/mdx-content";
import { getProjectBySlug, getProjects } from "@/lib/projects";

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = await getProjectBySlug((await params).slug);

  return project ? { title: project.title, description: project.description } : {};
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="px-6 pb-28 pt-32 sm:pb-36 sm:pt-40">
      <header className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-medium tracking-[0.14em] text-[var(--muted)]">
          {project.category}
        </p>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
          {project.title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
          {project.description}
        </p>
        <p className="mx-auto mt-8 max-w-2xl font-mono text-xs leading-relaxed text-[var(--subtle)]">
          {project.stack}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base font-medium">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="transition-opacity hover:opacity-60"
          >
            GitHub ↗
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-60"
            >
              Live demo ↗
            </a>
          ) : null}
        </div>
      </header>

      <article className="mt-20 sm:mt-24">
        <ArticleProse>
          <MdxContent source={project.content} />
        </ArticleProse>
      </article>
    </main>
  );
}

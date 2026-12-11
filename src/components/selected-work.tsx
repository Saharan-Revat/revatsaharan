import Image from "next/image";
import Link from "next/link";
import { getProjects, type ProjectMetadata } from "@/lib/projects";

function ProjectVisual({ project }: { project: ProjectMetadata }) {
  if (!project.cover || !project.coverAlt) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] p-4 sm:p-8">
      <Image
        src={project.cover}
        alt={project.coverAlt}
        width={1400}
        height={380}
        sizes="(min-width: 1200px) 1100px, 100vw"
        className={`h-auto w-full ${project.coverMobile ? "hidden sm:block" : ""}`}
      />
      {project.coverMobile ? (
        <Image
          src={project.coverMobile}
          alt={project.coverAlt}
          width={600}
          height={974}
          sizes="100vw"
          className="mx-auto h-auto w-full max-w-sm sm:hidden"
        />
      ) : null}
    </div>
  );
}

function ProjectDetails({ project, number }: { project: ProjectMetadata; number: string }) {
  return (
    <div className="px-1 pb-2 sm:px-2 lg:py-8">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
        {number} <span aria-hidden="true">—</span> {project.category}
      </p>
      <h3 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.04] tracking-[-0.035em] sm:text-4xl">
        {project.title}
      </h3>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
        {project.description}
      </p>
      <p className="mt-7 font-mono text-xs leading-relaxed text-[var(--muted)]">{project.stack}</p>
      <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium">
        <Link href={`/projects/${project.slug}`} className="transition-opacity hover:opacity-60">
          Read the case study →
        </Link>
        <a href={project.github} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">
          GitHub ↗
        </a>
        {project.demo ? (
          <a href={project.demo} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">
            Live demo ↗
          </a>
        ) : null}
      </div>
    </div>
  );
}

export async function SelectedWork() {
  const projects = (await getProjects()).filter((project) => project.featured).slice(0, 3);

  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--content-width)]">
        <div className="mb-16 sm:mb-20">
          <p className="text-sm font-medium tracking-[0.16em] text-[var(--muted)]">SELECTED WORK</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Systems built to solve real AI engineering problems.
          </h2>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[color:var(--surface)]/60 p-4 sm:p-6 lg:p-8"
            >
              <ProjectVisual project={project} />
              <div className={project.cover ? "mt-8 border-t border-[var(--border)] pt-2 sm:mt-10 sm:pt-3" : ""}>
                <ProjectDetails project={project} number={String(index + 1).padStart(2, "0")} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-end">
          <Link href="/projects" className="text-sm font-medium transition-opacity hover:opacity-60">
            All projects →
          </Link>
        </div>
      </div>
    </section>
  );
}

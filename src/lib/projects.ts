import "server-only";

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const PROJECTS_DIRECTORY = path.join(process.cwd(), "content", "projects");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type ProjectMetadata = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  stack: string;
  github: string;
  demo: string | null;
  cover: string | null;
  coverMobile: string | null;
  coverAlt: string | null;
  featured: boolean;
};

export type Project = ProjectMetadata & {
  content: string;
};

function getString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function getDate(value: unknown): string | null {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.toISOString().slice(0, 10);
  }

  const date = getString(value);
  return date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
}

function parseProject(source: string, slug: string): Project | null {
  try {
    const { content, data } = matter(source);
    const title = getString(data.title);
    const description = getString(data.description);
    const date = getDate(data.date);
    const category = getString(data.category);
    const stack = getString(data.stack);
    const github = getString(data.github);
    const cover = getString(data.cover);
    const coverAlt = getString(data.coverAlt);

    if (
      !title ||
      !description ||
      !date ||
      !category ||
      !stack ||
      !github ||
      typeof data.featured !== "boolean" ||
      (cover && !coverAlt)
    ) {
      return null;
    }

    return {
      slug,
      title,
      description,
      date,
      category,
      stack,
      github,
      demo: getString(data.demo),
      cover,
      coverMobile: getString(data.coverMobile),
      coverAlt,
      featured: data.featured,
      content,
    };
  } catch {
    return null;
  }
}

export async function getProjects(): Promise<ProjectMetadata[]> {
  try {
    const entries = await readdir(PROJECTS_DIRECTORY, {
      encoding: "utf8",
      withFileTypes: true,
    });
    const projects = await Promise.all(
      entries.flatMap((entry) => {
        const slug = entry.isFile() && entry.name.endsWith(".mdx")
          ? entry.name.slice(0, -".mdx".length)
          : null;

        if (!slug || !SLUG_PATTERN.test(slug)) {
          return [];
        }

        return readFile(path.join(PROJECTS_DIRECTORY, entry.name), "utf8")
          .then((source) => parseProject(source, slug))
          .catch(() => null);
      }),
    );

    return projects
      .filter((project): project is Project => project !== null)
      .map((project): ProjectMetadata => {
        const metadata: Partial<Project> = { ...project };
        delete metadata.content;
        return metadata as ProjectMetadata;
      })
      .sort((first, second) => Date.parse(second.date) - Date.parse(first.date));
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  try {
    const source = await readFile(path.join(PROJECTS_DIRECTORY, `${slug}.mdx`), "utf8");
    return parseProject(source, slug);
  } catch {
    return null;
  }
}

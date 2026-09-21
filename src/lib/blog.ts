import "server-only";

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 200;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  category: string;
  featured: boolean;
};

export type BlogArticleMetadata = BlogFrontmatter & {
  slug: string;
  readingTimeMinutes: number;
};

export type BlogArticle = BlogArticleMetadata & {
  content: string;
};

function getRequiredString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function getDate(value: unknown): string | null {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.toISOString().slice(0, 10);
  }

  const date = getRequiredString(value);

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return null;
  }

  const parsedDate = new Date(`${date}T00:00:00.000Z`);
  return Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date
    ? null
    : date;
}

function parseFrontmatter(data: unknown): BlogFrontmatter | null {
  if (!data || typeof data !== "object") {
    return null;
  }

  const frontmatter = data as Record<string, unknown>;
  const title = getRequiredString(frontmatter.title);
  const description = getRequiredString(frontmatter.description);
  const date = getDate(frontmatter.date);
  const category = getRequiredString(frontmatter.category);

  if (!title || !description || !date || !category || typeof frontmatter.featured !== "boolean") {
    return null;
  }

  return { title, description, date, category, featured: frontmatter.featured };
}

function calculateReadingTime(content: string): number {
  const readableContent = content
    .replace(/```[\s\S]*?```/g, "")
    .replace(/<[^>]*>/g, "");
  const wordCount = readableContent.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)?.length ?? 0;

  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

function toSlug(fileName: string): string | null {
  if (!fileName.endsWith(".mdx")) {
    return null;
  }

  const slug = fileName.slice(0, -".mdx".length);
  return SLUG_PATTERN.test(slug) ? slug : null;
}

function parseArticle(source: string, slug: string): BlogArticle | null {
  try {
    const { content, data } = matter(source);
    const frontmatter = parseFrontmatter(data);

    if (!frontmatter) {
      return null;
    }

    return {
      ...frontmatter,
      slug,
      content,
      readingTimeMinutes: calculateReadingTime(content),
    };
  } catch {
    return null;
  }
}

export async function getBlogPosts(): Promise<BlogArticleMetadata[]> {
  try {
    const entries = await readdir(BLOG_DIRECTORY, {
      encoding: "utf8",
      withFileTypes: true,
    });
    const posts = await Promise.all(
      entries.flatMap((entry) => {
        const slug = entry.isFile() ? toSlug(entry.name) : null;

        if (!slug) {
          return [];
        }

        return readFile(path.join(BLOG_DIRECTORY, entry.name), "utf8")
          .then((source) => parseArticle(source, slug))
          .catch(() => null);
      }),
    );

    return posts
      .filter((post): post is BlogArticle => post !== null)
      .map((post) => ({
        slug: post.slug,
        title: post.title,
        description: post.description,
        date: post.date,
        category: post.category,
        featured: post.featured,
        readingTimeMinutes: post.readingTimeMinutes,
      }))
      .sort((first, second) => Date.parse(second.date) - Date.parse(first.date));
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogArticle | null> {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  try {
    const source = await readFile(path.join(BLOG_DIRECTORY, `${slug}.mdx`), "utf8");
    return parseArticle(source, slug);
  } catch {
    return null;
  }
}

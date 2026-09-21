import Image from "next/image";
import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";

export const mdxComponents = {
  h1: (props: ComponentProps<"h1">) => (
    <h1 className="font-geist mt-14 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl" {...props} />
  ),
  h2: (props: ComponentProps<"h2">) => (
    <h2 className="font-geist mt-14 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] sm:text-4xl" {...props} />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3 className="font-geist mt-10 text-2xl font-semibold leading-[1.18] tracking-[-0.025em] sm:text-3xl" {...props} />
  ),
  p: (props: ComponentProps<"p">) => (
    <p className="mt-7 text-lg leading-[1.8] sm:text-xl" {...props} />
  ),
  strong: (props: ComponentProps<"strong">) => (
    <strong className="font-semibold text-[var(--foreground)]" {...props} />
  ),
  em: (props: ComponentProps<"em">) => (
    <em className="italic" {...props} />
  ),
  a: (props: ComponentProps<"a">) => (
    <a className="font-medium text-[var(--foreground)] underline decoration-[var(--subtle)] decoration-1 underline-offset-4 transition-colors hover:decoration-[var(--foreground)]" {...props} />
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul className="mt-7 list-disc space-y-3 pl-6 text-lg leading-[1.75] sm:text-xl" {...props} />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol className="mt-7 list-decimal space-y-3 pl-6 text-lg leading-[1.75] sm:text-xl" {...props} />
  ),
  li: (props: ComponentProps<"li">) => <li {...props} />,
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote className="mt-10 border-l-2 border-[var(--border)] pl-5 text-xl leading-[1.65] text-[var(--muted)] sm:text-2xl" {...props} />
  ),
  img: ({ src, alt }: ComponentProps<"img">) =>
    typeof src === "string" ? (
      <Image
        src={src}
        alt={alt ?? ""}
        width={1200}
        height={675}
        sizes="(min-width: 768px) 720px, 100vw"
        className="mt-10 h-auto w-full rounded-[var(--radius-sm)] border border-[var(--border)]"
      />
    ) : null,
  pre: (props: ComponentProps<"pre">) => (
    <pre className="font-mono mt-10 overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-7 sm:p-6 [&_code]:rounded-none [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit" {...props} />
  ),
  code: (props: ComponentProps<"code">) => (
    <code className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--foreground)]" {...props} />
  ),
  table: (props: ComponentProps<"table">) => (
    <div className="mt-10 overflow-x-auto border border-[var(--border)]">
      <table className="w-full min-w-[560px] border-collapse text-left text-base" {...props} />
    </div>
  ),
  th: (props: ComponentProps<"th">) => (
    <th className="font-geist border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-medium" {...props} />
  ),
  td: (props: ComponentProps<"td">) => (
    <td className="border-b border-[var(--border)] px-4 py-3 text-[var(--muted)]" {...props} />
  ),
  hr: (props: ComponentProps<"hr">) => <hr className="my-14 border-[var(--border)]" {...props} />,
} satisfies MDXComponents;

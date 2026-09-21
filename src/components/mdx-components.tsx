import Image from "next/image";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/callout";
import { CopyCodeButton } from "@/components/copy-code-button";
import { Figure } from "@/components/figure";

type CodeBlockProps = ComponentProps<"pre"> & {
  "data-code-title"?: string;
};

function getTextContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getTextContent).join("");
  }

  if (node && typeof node === "object" && "props" in node) {
    const element = node as ReactElement<{ children?: ReactNode }>;
    return getTextContent(element.props.children);
  }

  return "";
}

function CodeBlock({
  children,
  className,
  ["data-code-title"]: title,
  ...props
}: CodeBlockProps) {
  const code = getTextContent(children);
  const pre = (
    <pre
      className={`font-mono max-w-full overflow-x-auto border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-7 sm:p-6 ${title ? "rounded-b-[var(--radius-sm)] border-t-0 pr-5 sm:pr-6" : "rounded-[var(--radius-sm)] pr-5 pt-16 sm:pr-6 sm:pt-16"} ${className ?? ""}`}
      {...props}
    >
      {children}
    </pre>
  );

  if (title) {
    return (
      <div className="mt-10 max-w-full">
        <div className="flex min-h-12 items-center justify-between gap-4 rounded-t-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
          <span className="min-w-0 truncate font-geist-mono text-xs text-[var(--muted)]">
            {title}
          </span>
          <CopyCodeButton code={code} />
        </div>
        {pre}
      </div>
    );
  }

  return (
    <div className="relative mt-10 max-w-full">
      <CopyCodeButton
        code={code}
        className="absolute right-1 top-1 z-10"
      />
      {pre}
    </div>
  );
}

export const mdxComponents = {
  Callout,
  Figure,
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
  pre: CodeBlock,
  code: (props: ComponentProps<"code">) => (
    <code className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--foreground)] [&_span]:bg-transparent [&_span]:p-0" {...props} />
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

import type { ReactNode } from "react";

export function ArticleProse({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[var(--reading-width)] font-serif text-[var(--foreground)]">
      {children}
    </div>
  );
}

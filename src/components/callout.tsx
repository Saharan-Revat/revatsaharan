import type { ReactNode } from "react";

type CalloutType = "note" | "warning" | "insight";

type CalloutProps = {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
};

const typeLabels: Record<CalloutType, string> = {
  note: "Note",
  warning: "Warning",
  insight: "Insight",
};

export function Callout({
  type = "note",
  title,
  children,
}: CalloutProps) {
  return (
    <aside
      role="note"
      className={`my-10 rounded-[var(--radius-sm)] border px-5 py-5 sm:px-6 sm:py-6 ${
        type === "warning"
          ? "border-[var(--subtle)] bg-[var(--surface)]"
          : type === "insight"
            ? "border-[var(--border)] bg-[var(--surface)]/70"
            : "border-[var(--border)] bg-[var(--surface)]/50"
      }`}
    >
      {title ? (
        <p className="font-geist mt-0 text-sm font-semibold text-[var(--foreground)]">
          {title}
        </p>
      ) : (
        <p className="font-geist mt-0 text-xs font-medium uppercase tracking-[0.14em] text-[var(--subtle)]">
          {typeLabels[type]}
        </p>
      )}
      <div className="[&>p:first-child]:mt-3">{children}</div>
    </aside>
  );
}

export type { CalloutProps, CalloutType };

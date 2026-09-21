"use client";

import { useState } from "react";

export function CopyCodeButton({
  code,
  className,
}: {
  code: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"copy" | "copied" | "failed">("copy");

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
      window.setTimeout(() => setStatus("copy"), 2000);
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copyCode}
      className={`font-geist inline-flex min-h-11 min-w-11 items-center justify-center rounded px-2.5 py-1.5 text-xs text-[var(--muted)] opacity-75 transition-colors hover:text-[var(--foreground)] hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)] ${className ?? ""}`}
      aria-label={status === "copied" ? "Code copied" : "Copy code"}
    >
      {status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy"}
    </button>
  );
}

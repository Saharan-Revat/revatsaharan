"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const githubUrl = "https://github.com/Saharan-Revat/";
const linkedinUrl = "https://www.linkedin.com/in/revat-saharan/";

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleAboutClick(event: React.MouseEvent<HTMLAnchorElement>) {
    closeMenu();

    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[color:var(--background)]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-14 max-w-[var(--content-width)] items-center justify-between px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-[-0.01em]"
          onClick={closeMenu}
        >
          Revat Saharan
        </Link>

        <div className="hidden items-center gap-7 text-sm text-[var(--muted)] md:flex">
          <Link
            href="/blog"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            Writing
          </Link>

          <Link
            href="/projects"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            Projects
          </Link>

          <Link
            href="/#about"
            className="transition-colors hover:text-[var(--foreground)]"
            onClick={handleAboutClick}
          >
            About
          </Link>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            LinkedIn ↗
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            GitHub ↗
          </a>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-xl text-[var(--muted)] md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
        </button>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--border)] px-6 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col text-base text-[var(--muted)]">
            <Link
              href="/blog"
              className="py-3 transition-colors hover:text-[var(--foreground)]"
              onClick={closeMenu}
            >
              Writing
            </Link>

            <Link
              href="/projects"
              className="py-3 transition-colors hover:text-[var(--foreground)]"
              onClick={closeMenu}
            >
              Projects
            </Link>

            <Link
              href="/#about"
              className="py-3 transition-colors hover:text-[var(--foreground)]"
              onClick={handleAboutClick}
            >
              About
            </Link>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="py-3 transition-colors hover:text-[var(--foreground)]"
              onClick={closeMenu}
            >
              LinkedIn ↗
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="py-3 transition-colors hover:text-[var(--foreground)]"
              onClick={closeMenu}
            >
              GitHub ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# revatsaharan.com — Product & Design Specification

Read this whole section before any substantial task. Treat it as a constraint, not a suggestion. Inspect the existing implementation before changing anything, and do not reinterpret established design decisions unless the task explicitly asks for a redesign.

Exact type sizes, spacing and tracking currently live in the implementation and were chosen visually. Preserve those existing values; do not reconstruct them from this prose.

## 1. Purpose

`revatsaharan.com` is Revat Saharan's personal engineering website and technical publication. The primary goal is technical credibility, not simply having a portfolio.

Content strategy:

```
LinkedIn (distribution) → Technical Article (depth) → Project / GitHub (evidence)
```

The site positions Revat as an AI Software Engineer focused on production AI systems — not an "AI influencer", and without exaggerated claims. Expertise is demonstrated through technical writing, engineering decisions, real implementations, architecture, experiments, code, measured results, limitations and tradeoffs.

Avoid credibility-by-adjective: do not repeatedly call things "robust", "scalable", "enterprise-grade" or "production-grade" without evidence.

## 2. Routes

```
/
├── /blog
│   └── /blog/[slug]
├── /projects
│   └── /projects/[slug]
└── /about (eventually; currently the homepage #about section)
```

- `/` — personal landing page: establish identity, explain engineering focus, surface selected writing and work, direct visitors deeper.
- `/blog` — technical writing archive: discover articles, scan by year.
- `/blog/[slug]` — long-form article. One of the most important surfaces: LinkedIn visitors may land here without ever seeing the homepage.
- `/projects` — a small number of substantial projects. Not a wall of tiny portfolio cards.
- `/projects/[slug]` — engineering case study answering: what problem, why it is hard, what was built, which architecture and why, alternatives considered, key implementation decisions, what worked, what didn't, results, limitations, what's next, where the source is. Demonstrate engineering judgment; do not just repeat the README.

## 3. Content relationship

Substantial topics ideally form a triangle: Technical Article ↔ Engineering Project ↔ GitHub Repository. Example: LinkedIn post "A single RAG score can hide where your pipeline is actually failing" → article "Evaluating RAG Beyond a Single Score" → case study "RAG Evaluation System" → repository. Do not duplicate the same content across all three surfaces.

## 4. Visual direction

**Apple restraint × Medium readability × engineering publication.**

Must not look like: a generic developer portfolio, an AI startup landing page, a SaaS dashboard, a Tailwind template, a documentation site, or an "AI influencer" site.

Characteristics: generous whitespace, strong typography, restrained hierarchy, neutral colors, excellent readability, subtle borders, minimal animation, engineering visuals as visual interest, deliberate section rhythm.

- **From Apple:** whitespace, typographic hierarchy, confidence through simplicity, large visual moments, restrained navigation, section-based storytelling. Not: heavy product-page animation, Apple branding, hardware imagery.
- **From Medium:** article readability, comfortable line length, strong title hierarchy, generous vertical rhythm, simple metadata. Not: claps, comments, follow buttons, social-platform UI, engagement features.
- **Our own engineering language:** architecture diagrams, system flows, code, terminal output, evaluation charts, benchmarks, real screenshots. These are this site's "product imagery". No generic AI artwork, robots, glowing brains or neural-network stock graphics.

## 5. Color

Intentionally near-monochrome. No arbitrary "AI blue", purple gradients or neon. Tokens live in `src/app/globals.css`:

| Token | Light | Dark |
| --- | --- | --- |
| `--background` | `#ffffff` | `#000000` |
| `--foreground` | `#1d1d1f` | `#f5f5f7` |
| `--surface` | `#f5f5f7` | `#161617` |
| `--surface-hover` | `#eeeeef` | `#202021` |
| `--muted` | `#6e6e73` | `#a1a1a6` |
| `--subtle` | `#86868b` | `#86868b` |
| `--border` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.12)` |

Dark mode is driven by `prefers-color-scheme`. Do not add a second theme system unless asked. Restrained semantic color is fine where it carries information (syntax highlighting, charts).

## 6. Layout tokens & units

```
--content-width: 75rem;
--reading-width: 45rem;
--radius-sm: 0.75rem;
--radius-md: 1.25rem;
--radius-lg: 1.75rem;
```

- Do not change global width tokens to fix local layout problems. `ch` suits prose line length but must not replace global layout tokens; if prose needs a character-based width, constrain it locally or add a semantic prose token.
- Prefer rem typography and spacing, Tailwind's standard scale, percentages, flex/grid, semantic max-widths, and `ch` for prose.
- Avoid arbitrary values like `text-[88px]`, `max-w-[937px]`, `p-[23px]` in new code without a concrete reason. `px` is fine for 1px hairlines, exact graphics and diagram details. Don't be dogmatic about it.
- Responsive design is first-class. Check 320, 375, 430, 768, 1024 and large desktop. Mobile layouts reflow, not just shrink. Never introduce page-level horizontal scrolling (code and tables may scroll internally). Avoid fixed content heights.

## 7. Typography

Three roles only; do not add font families casually.

- **Geist Sans** — UI, navigation, homepage, page titles, article headings, labels, metadata. Modern, restrained, technical.
- **Source Serif 4** — long-form article prose. Entering an article should subtly shift the experience from "engineering/product" to "reading/publication". The homepage stays primarily sans-serif.
- **Geist Mono** — code, terminal content, filenames, technical labels where appropriate.

## 8. Homepage

```
Navbar → Hero → Selected Writing → Selected Work → About preview → Footer
```

- **Hero:** "Building AI / beyond the demo." Supporting idea: Revat is an AI Software Engineer focused on building AI systems and understanding the engineering decisions required to make them work reliably outside prototypes. No "Hi 👋 I'm Revat", giant headshot, skill bars, logo walls, "passionate developer" language or keyword spam.
- **Selected Writing:** editorial rows, not generic cards. Writing is the visual focus.
- **Selected Work:** large engineering showcases using real artifacts (architecture, evaluation results, diagrams, terminal output, screenshots). Current projects are development placeholders and MUST be replaced with real work before the site is marketed. Fake charts or results must never survive launch.
- **About:** concise. No autobiography wall, no skill percentages.

## 9. Navbar

Desktop/tablet: `Revat Saharan … Writing  Projects  About  GitHub ↗`. Mobile: name + `☰`, which toggles to `×` and reveals a simple stacked list below the bar.

- Fixed, restrained border, translucent background with blur.
- Accessible mobile button, ~44px minimum touch target. No side drawer, modal or full-screen overlay.
- About: on `/` it smooth-scrolls to `#about` and must keep working on repeated clicks after manual scrolling; on other routes it navigates to `/#about`.
- Mobile menu closes after selecting an item.
- GitHub: `https://github.com/Saharan-Revat/`

## 10. `/blog` archive

An editorial index, not a card grid.

```
WRITING
Notes on building AI systems
that have to work.
Supporting description…

2026                                      1 article
──────────────────────────────────────────────────
Article Title                               Sep 20
Article description…
PRODUCTION AI · 8 MIN READ                       ↗
──────────────────────────────────────────────────
```

- Narrower container than the homepage (roughly `max-w-5xl`).
- Grouped by year with a per-year count (correct singular/plural), newest first, metadata from MDX.
- Entire row clickable, subtle dividers, restrained hover.
- No card backgrounds, shadows, thumbnails, gradients, giant hover rectangles. No pagination, search or filters yet.

## 11. MDX publishing

- Articles live in `content/blog/*.mdx`; slug = filename (`rag-production.mdx` → `/blog/rag-production`).
- Frontmatter: `title`, `description`, `date` (YYYY-MM-DD), `category`, `featured` (boolean). Reading time is computed.
- `src/lib/blog.ts` discovers files, parses and validates frontmatter, sorts newest-first, fetches by slug, and skips invalid files safely.
- Stack: `gray-matter`, `next-mdx-remote` (v6+), `remark-gfm`, `rehype-pretty-code`, `shiki`, `unist-util-visit`.
- **Never downgrade `next-mdx-remote` below v6** — Vercel blocked deployment when v5 was flagged as vulnerable.

## 12. Article design

Centered header:

```
CATEGORY
Article Title
Article description
Revat Saharan · Sep 20, 2026 · 8 min read
```

- Title is prominent but smaller than the homepage hero.
- Prose: Source Serif 4, narrow reading width (~65–70 characters per line where practical), generous line height and paragraph rhythm.
- Headings: Geist; strong H2, subordinate H3, intentional space before sections.
- Links: monochrome, visibly interactive, restrained underline with offset.
- Blockquotes are an editorial treatment and must not look like Callouts.

## 13. Code blocks

First-class article feature. `rehype-pretty-code` + Shiki, highlighted server-side. Themes: `github-light` / `github-dark`.

- Geist Mono, internal horizontal scroll, never page-level overflow, restrained surface.
- Copy control top-right, ~44px touch target, states Copy → Copied / Copy failed. Client JS is isolated to the small Copy component.
- Untitled block: Copy floats top-right inside the block. Titled block: filename header row with Copy on the right, code below.
- Standard fenced Markdown must just work; optional title via `rehype-pretty-code` metadata.
- Not by default: line numbers, fake traffic-light chrome, neon themes, terminal decorations.

## 14. Figures & diagrams

`<Figure src="/blog/<slug>/architecture.svg" alt="…" caption="Optional." />`

- For architecture, system flows, evaluation charts, screenshots.
- Prose stays narrow; figures may break out wider than prose on desktop. Breakout must never cause page-level overflow, and must not be achieved by changing global reading-width tokens. On mobile, figures fit the available width.
- Assets live in `public/blog/<slug>/`, version-controlled with the article. Prefer SVG for diagrams and charts, WebP/AVIF for screenshots, PNG only when necessary. No S3/R2/Cloudinary/Vercel Blob until scale actually requires it.
- Diagram style should converge on one site language: same typography, node radius, line weight, arrows, spacing, label hierarchy; dark-mode support; restrained monochrome. Keep simple flows compact — no huge canvases with empty space. Diagrams explain, not decorate. Emphasize the component under discussion with contrast/weight, not arbitrary color.

## 15. Callouts & tables

- `<Callout type="note|warning|insight" title="Optional">…</Callout>`. Subtle neutral surface, subtle border, modest radius, comfortable padding, optional Geist title, monochrome. No bright yellow/red/green/blue alerts, giant icons, shadows or gradients. Use sparingly.
- Tables: intentionally boring — restrained borders, readable padding, subtle header, monochrome, internal horizontal scroll on mobile. Don't over-design.

## 16. Projects

- 3–5 substantial projects with real evidence, not a résumé grid. The homepage surfaces only the strongest.
- Case-study outline to adapt (not force): Problem · Approach · Architecture · Implementation · Engineering Decisions · Results · What Didn't Work · Limitations · What I'd Do Next · Source / Related Writing. Header: title, short description, GitHub ↗, live demo if appropriate.

## 17. Content integrity

Extremely important. Never invent completed projects, benchmark/latency/accuracy numbers, production usage, scale claims, users, companies, GitHub repositories, or diagrams presented as real systems. Development placeholders may exist while building but MUST be replaced before public promotion. Evidence over claims.

## 18. Do not build yet

Unless real content reveals a need: custom CMS, database, admin login, rich editor, newsletter, comments, claps, social sharing, reading progress bar, table of contents, related posts, search, filtering, pagination, analytics dashboards, image lightbox, animation libraries, elaborate page transitions.

Publishing stays: write MDX → commit → push → Vercel → live. Agents may help convert drafts to MDX.

No custom CMS: a few articles a month doesn't justify auth + editor + database + uploads + drafts + security. MDX is version-controlled, great for code and diagrams, supports components and migrates easily. If MDX becomes painful, consider an existing headless CMS before building one.

## 19. Infrastructure

Local → Git → GitHub → Vercel CI/CD → `https://revatsaharan.com` (canonical). `www` redirects permanently to the apex; the `.vercel.app` domain is not canonical.

Stack: Next.js 16, TypeScript, App Router, `src/` directory, Tailwind CSS v4, ESLint, MDX, Vercel. Node 24 LTS via nvm (`.nvmrc`).

- **LAN device testing:** `npm run dev -- --hostname 0.0.0.0`. `next.config.ts` `allowedDevOrigins` holds the Mac's current LAN IP — development-only, may change, not production config. Physical-device testing matters; responsive simulation alone does not prove mobile UX.
- **Smooth scrolling:** `globals.css` sets `html { scroll-behavior: smooth; }` and `layout.tsx` must keep `<html lang="en" data-scroll-behavior="smooth">`. Do not remove either.

## 20. Git & agent workflow

Implement → review in browser → test desktop/mobile → `npm run lint` → `npx tsc --noEmit` → `npm run build` when dependencies/build behavior change → `git diff --check` when useful → commit milestone → next task.

- Don't let agent work silently diverge from important uncommitted work.
- Agent worktree branches (`agents/...`) stay LOCAL. Never push them; only `main` is pushed.
- Finishing a feature: merge worktree into `main` → validate → push `main` → verify Vercel → remove worktree → delete local agent branch.
- Passing checks does not mean the design is approved. Always inspect changes visually; for responsive work, look at real layouts rather than asserting utilities were added.

## 21. Engineering principles

1. Inspect the relevant implementation and current patterns before editing.
2. Preserve approved design; don't redesign adjacent surfaces unless asked.
3. Make the smallest coherent change; avoid unrelated refactors.
4. Justify any new dependency.
5. Don't change global tokens to solve local problems.
6. Keep client components small; prefer server/static rendering.
7. Find the root cause before adding CSS workarounds. (Example: Shiki was emitting token variables correctly, but CSS targeted the wrong `rehype-pretty-code` attribute; the fix was the selector, not another highlighter.)

## 22. Design anti-patterns

Glowing purple gradients, floating blobs, neural-network backgrounds, generic AI illustrations, glassmorphism everywhere, heavy shadows, giant radii on everything, dashboard cards for editorial content, every section a three-column card grid, excessive animation, tech-logo walls, skill bars, "Welcome to my portfolio", "AI enthusiast 🚀", fake terminal decorations, unnecessary icons, oversized empty diagrams, huge text just because Apple uses huge text. Confidence comes from hierarchy and restraint, not decoration.

## 23. Current priority

Infrastructure and the Writing system are sufficient. Do not keep adding hypothetical blog features. The priority is publishing real content: the first real technical article, its LinkedIn post, real diagrams/code, and eventually a related real GitHub project. Real content drives future requirements.

## 24. Guiding principle

Ask: *does this make Revat's technical thinking or engineering work easier to understand?* If yes, it may belong. If it only makes the site look more impressive, it probably doesn't.

The site should say: this person builds things, understands the tradeoffs, and can explain how they work — not: this person spent three months on a flashy portfolio.

# revatsaharan.com

Personal engineering website and technical publication. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and MDX, deployed on Vercel.

Product, design and workflow rules live in [AGENTS.md](AGENTS.md).

## Development

Requires Node 24 (`nvm use`).

```bash
npm install
npm run dev
```

To test on a phone over LAN, run `npm run dev -- --hostname 0.0.0.0` and add the Mac's LAN IP to `allowedDevOrigins` in `next.config.ts`.

## Writing an article

1. Add `content/blog/<slug>.mdx` with frontmatter:

   ```yaml
   ---
   title: Article title
   description: One-sentence summary.
   date: 2026-09-20
   category: Production AI
   featured: false
   ---
   ```

2. Put images and diagrams in `public/blog/<slug>/` and reference them with `<Figure src="/blog/<slug>/diagram.svg" alt="…" caption="…" />`.
3. Optional: `<Callout type="note|warning|insight" title="…">…</Callout>`.
4. Commit and push `main`; Vercel deploys it.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

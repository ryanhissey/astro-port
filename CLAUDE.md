# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start dev server at localhost:4321
- `npm run build` — Production build to `./dist/`
- `npm run preview` — Preview production build locally

- `npm run check` — Type-check `.astro`/`.ts` files with `astro check`

No test runner or linter is configured.

## Architecture

This is an Astro 7 personal/portfolio site (hissey.dev) with MDX, sitemap, and Tailwind CSS v4. There is no blog.

**Content system:** Projects live in `src/content/projects/` as `.md` or `.mdx` files. The schema is in `src/content.config.ts` — `title`, `description`, optional `url`, `tags`, and `screenshot`. Only projects with a body get a detail page via `src/pages/projects/[slug].astro`; the rest link out from their card.

**Styling:** Tailwind CSS v4 is integrated as a Vite plugin (not an Astro integration), with `@tailwindcss/typography` for prose. Theme tokens (brand colours, easings) live in `@theme` in `src/styles/global.css`; fonts are the system stack. Site-wide constants (title, description, links, services, certifications) are in `src/consts.ts`.

**Layout chain:** Pages use `src/layouts/BaseLayout.astro`, which wraps `src/components/BaseHead.astro` (meta/SEO/JSON-LD), `Header.astro`, `Footer.astro`, and the `Starfield.astro` background.

**Dev-only:** `src/pages/dev/break-ui/[state].astro` with fixtures in `src/dev/fixtures.ts` is a worst-case UI harness; it returns no paths in production builds.

**Key config:** TypeScript strict mode with `strictNullChecks`. Node >=22.22.0 required. Site URL is `https://hissey.dev`. Deployed to GitHub Pages via `.github/workflows/deploy.yml` on push to `main`.

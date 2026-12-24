# Repository Instructions

Shahadat Himel's personal portfolio. The docs define the target product; the app is still the default create-next-app scaffold.

## Read first

- `PRODUCT.md` — identity, audience, and binding visual direction.
- `PORTFOLIO_BRIEF.md` — scope, FR-01–FR-16, acceptance criteria.
- `DESIGN.md` — canonical Engineering Folio design system, routes, layout, accessibility, and publication gates.
- `CONTENT.md` — verified content and status rules (`DRAFT`, `OWNER INPUT REQUIRED`, `RESUME-REPORTED`, `VERIFY BEFORE PUBLISHING`). Never upgrade a status without evidence or owner approval.

## Hard constraints

- **Content accuracy:** never invent personal/project facts, dates, metrics, links, screenshots, video, testimonials, or outcomes. Respect the publication gates in `CONTENT.md` and `DESIGN.md` §14: drafts need owner approval; `OWNER INPUT REQUIRED` blocks required fields; optional metadata is omitted cleanly; no placeholders, "coming soon" states, or public status labels. Content changes belong in `CONTENT.md` only.
- **Visual rules:** pure white `#FFFFFF` ground, strict monochrome tokens (`DESIGN.md` §3), zero border radius, no shadows/gradients/glass/dark mode. Only three typefaces: Anybody Variable (display), Public Sans Variable (body/UI), Geist Mono (metadata/code). Use design tokens/CSS variables from `src/app/globals.css`, not raw hex values.
- **Static scope:** no backend, CMS, auth, database, analytics, or unnecessary dependencies. Server Components by default; client JS only for header active-section tracking and the Index dialog. Target routes: `/`, `/work/[slug]`, `/writing`, `/writing/[slug]`; Writing and Video Résumé modules render only when real verified content/assets exist.

## Current state

- `src/app/layout.tsx`, `src/app/page.tsx`, and `src/app/globals.css` are still default create-next-app files (Geist fonts, dark-mode styles, starter demo). `public/` contains only starter SVGs. Docs are plans, not built features.
- `README.md` is generic create-next-app boilerplate: the App Router actually lives under `src/app`, not `app/`, and this repo uses `npm` (`package-lock.json`), not the README's other package managers.
- No test/typecheck npm script, CI workflow, or env files exist yet.

## Commands

- `npm run dev` — start the Next.js dev server at `http://localhost:3000`.
- `npm run build` — production build (also validates TypeScript).
- `npm run lint` — runs `eslint`; currently reports many warnings (0 errors) from copied Impeccable skill scripts under hidden agent directories (`.agents/`, `.claude/`, `.gemini/`, `.opencode/`, `.pi/`). Use `npx eslint src` to lint application code only.
- `npx tsc --noEmit --incremental false` — standalone typecheck without writing `tsconfig.tsbuildinfo` (tsconfig has `incremental: true`).
- `npm run start` — serve the production build.

## Toolchain gotchas

- Next.js 16.5.3 App Router, React 19.3.1, Tailwind CSS 4.3.3, TypeScript strict, alias `@/*` → `src/*`.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler` — non-default settings with real behavioral impact. With Cache Components, dynamic dates/fetch/crypto outside Suspense fail during prerendering; `partialPrefetching` requires `cacheComponents`; route segment `runtime` config is unsupported. Read the bundled docs before changing routing, data, or rendering behavior.
- Tailwind v4 is wired through the `@tailwindcss/turbopack` loader for `*.css` in `next.config.ts`; there is no `tailwind.config.*` or PostCSS config. Existing CSS uses `@import "tailwindcss"` plus `@theme inline` in `src/app/globals.css`; extend that pattern.

## Next.js-managed blocks

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Shahadat Himel — Portfolio

> **Engineering Folio** — an editorial portfolio built like an engineering publication: strict monochrome, strong typography, asymmetric grids, and evidence over decoration.

![Next.js](https://img.shields.io/badge/Next.js-16.5.3-111111?style=flat-square&labelColor=000000)
![React](https://img.shields.io/badge/React-19.3.1-111111?style=flat-square&labelColor=000000)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-111111?style=flat-square&labelColor=000000)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-111111?style=flat-square&labelColor=000000)
![ESLint](https://img.shields.io/badge/ESLint-10-111111?style=flat-square&labelColor=000000)
![License](https://img.shields.io/badge/License-MIT-111111?style=flat-square&labelColor=000000)

**Status:** Foundations documented. The application currently runs on the `create-next-app` scaffold while the portfolio UI is implemented against [`DESIGN.md`](./DESIGN.md).

---

## 01 / What this is

The personal portfolio of **Shahadat Himel, Full-Stack Software Engineer**.

It is designed for recruiters, hiring managers, engineering teams, and collaborators who want to understand the actual work: professional experience, technical capabilities, developer tools, open-source projects, and engineering approach. Every published claim is intended to trace back to verified owner-supplied material — no invented projects, metrics, testimonials, or placeholder copy.

The experience follows one editorial idea: a carefully set engineering folio, not a card-grid template.

## 02 / Design direction

| Aspect              | Direction                                                                         |
| ------------------- | --------------------------------------------------------------------------------- |
| **Ground**          | Pure white `#FFFFFF` with a strict monochrome ink system                          |
| **Display**         | Anybody Variable                                                                  |
| **Body & UI**       | Public Sans Variable                                                              |
| **Metadata & code** | Geist Mono                                                                        |
| **Grid**            | 12 columns desktop, 8 tablet, 4 mobile; asymmetric compositions and ruled ledgers |
| **Geometry**        | Zero border radius, hairline rules, no shadows, gradients, glass, or dark mode    |
| **Motion**          | Restrained 120–240ms ink-only feedback; reduced-motion respected                  |
| **Accessibility**   | WCAG 2.2 AA target, keyboard-first navigation, visible focus, semantic structure  |
| **Content rule**    | Verified material only; drafts and missing assets stay unpublished                |

The full visual, responsive, interaction, and accessibility specification lives in [`DESIGN.md`](./DESIGN.md).

## 03 / Planned surface

- `/` — long-form editorial homepage: Hero, About, Skills, Education, Experience, Selected Work, Engineering Philosophy, Writing, Video Résumé, Contact, Footer.
- `/work/[slug]` — project case files with verified overview, stack, functionality, challenges, and future possibilities.
- `/writing` — verified engineering writing index.
- `/writing/[slug]` — article pages with measured prose and monochrome code blocks.
- Styled editorial `404`.

Writing and Video Résumé remain gated until real verified content and assets exist. No fake states, "coming soon" panels, or placeholder screens.

## 04 / Stack

| Layer             | Choice                                                                 |
| ----------------- | ---------------------------------------------------------------------- |
| Framework         | [Next.js 16.5.3](https://nextjs.org) App Router (`src/app`)            |
| UI runtime        | React 19.3.1 with React Compiler enabled                               |
| Language          | TypeScript (strict)                                                    |
| Styling           | Tailwind CSS v4 via `@tailwindcss/turbopack` and CSS custom properties |
| Linting           | ESLint 10 with `eslint-config-next`                                    |
| Deployment target | [Vercel](https://vercel.com)                                           |

`next.config.ts` enables Cache Components, Partial Prefetching, and the React Compiler. Consult the bundled Next.js docs under `node_modules/next/dist/docs/` before changing routing, data, or rendering behavior.

## 05 / Local development

Requires **Node.js >= 20.9.0** and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command                                | Purpose                                                      |
| -------------------------------------- | ------------------------------------------------------------ |
| `npm run dev`                          | Start the development server                                 |
| `npm run build`                        | Create a production build                                    |
| `npm run start`                        | Serve the production build                                   |
| `npm run lint`                         | Lint the repository with ESLint                              |
| `npx tsc --noEmit --incremental false` | Run a standalone TypeScript check without writing build info |

## 06 / Repository map

| Path                                         | Role                                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------------- |
| `src/app/`                                   | App Router pages, layout, and global styles (currently the starter scaffold) |
| [`PRODUCT.md`](./PRODUCT.md)                 | Product identity, audience, visual commitments, and principles               |
| [`PORTFOLIO_BRIEF.md`](./PORTFOLIO_BRIEF.md) | Scope, functional requirements FR-01–FR-16, and acceptance criteria          |
| [`CONTENT.md`](./CONTENT.md)                 | Verified content source of truth, status labels, and publication gates       |
| [`DESIGN.md`](./DESIGN.md)                   | Canonical Engineering Folio design system and implementation guidance        |
| [`AGENTS.md`](./AGENTS.md)                   | Working instructions for coding agents                                       |

## 07 / Build status

| Folio | Workstream                          | Status                                                           |
| ----- | ----------------------------------- | ---------------------------------------------------------------- |
| `01`  | Product, scope, and content model   | Documented — owner inputs pending for verified content and media |
| `02`  | Engineering Folio design system     | Documented                                                       |
| `03`  | Repository tooling and housekeeping | Complete                                                         |
| `04`  | Portfolio interface and routes      | Scaffold — implementation next                                   |
| `05`  | Production build on Vercel          | Pending                                                          |

### Guardrails

- Never invent personal or project facts, metrics, links, screenshots, or media.
- Honor the status labels and publication gates in `CONTENT.md`; internal draft states never render publicly.
- Keep the palette monochrome, the type system limited to the three specified families, and changes consistent with `DESIGN.md`.
- Keep the site static-first: local content, Server Components by default, and no backend, CMS, auth, or unnecessary dependencies.

## 08 / License

[MIT](./LICENSE) © 2026 Shahadat Himel

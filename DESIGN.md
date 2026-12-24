# Design System — Shahadat Himel Portfolio

This document defines the visual, interaction, responsive, accessibility, and editorial design system for Shahadat Himel's portfolio. It records the canonical **Engineering Folio** direction from the second Impeccable design brief and provides implementation-ready decisions for the existing Next.js App Router, TypeScript, and Tailwind CSS v4 scaffold.

## Source Authority

| Document             | Authority                                                                           |
| -------------------- | ----------------------------------------------------------------------------------- |
| `PRODUCT.md`         | Product identity, audience, visual direction, and no-invention principles.          |
| `PORTFOLIO_BRIEF.md` | Scope, functional requirements, project/blog requirements, and acceptance criteria. |
| `CONTENT.md`         | Content source of truth, content status labels, and publication eligibility.        |
| `AGENTS.md`          | Framework-specific working instructions.                                            |
| `DESIGN.md`          | Visual, interaction, responsive, accessibility, and component conventions.          |

When documents appear to differ: content accuracy and required scope follow `PORTFOLIO_BRIEF.md` and `CONTENT.md`; approved task-specific values in this document govern design tokens. Open conflicts and content blockers are recorded in Section 14.

## At a Glance

| Aspect      | Canonical decision                                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Concept     | **Engineering Folio** — an art-directed engineering publication, not a card-grid portfolio.                                          |
| Ground      | Pure white `#FFFFFF` throughout; strict monochrome palette only.                                                                     |
| Type        | **Anybody Variable** display, **Public Sans Variable** body/UI, **Geist Mono** metadata, code, and folios.                           |
| Grid        | 12 columns desktop, 8 tablet, 4 mobile; asymmetric editorial compositions; 1440px content cap.                                       |
| Routes      | `/`, `/work/[slug]`, `/writing`, `/writing/[slug]`, styled 404.                                                                      |
| Homepage    | Hero → About → Skills → Education → Experience → Selected Work → Engineering Philosophy → Writing → Video Résumé → Contact → Footer. |
| Navigation  | Sticky white masthead + full-screen **Index** contents overlay on all screen sizes.                                                  |
| Motion      | 120–240ms ink-only transitions with natural ease-out; reduced-motion respected.                                                      |
| Media       | Grayscale portrait/screenshots/posters; natural-color video playback only; no fabricated media.                                      |
| Publication | Only verified content renders; drafts, placeholders, invented metrics, and unfinished required modules stay unpublished.             |
| Scope       | Design documentation only. This file creates no components, code, routes, or dependencies.                                           |

**Section folio map**

| Order | Folio                         | Homepage section       | Anchor        | Availability                                      |
| ----- | ----------------------------- | ---------------------- | ------------- | ------------------------------------------------- |
| 1     | `01 / Profile`                | Hero                   | `#top`        | Required                                          |
| 2     | `02 / About`                  | About                  | `#about`      | Required; approved copy needed                    |
| 3     | `03 / Technical Skills`       | Technical Skills       | `#skills`     | Required; verified categories only                |
| 4     | `04 / Education`              | Education              | `#education`  | Required; exact verified wording only             |
| 5     | `05 / Experience`             | Experience             | `#experience` | Required; verified experience only                |
| 6     | `06 / Selected Work`          | Selected Work          | `#work`       | Required; at least two complete projects          |
| 7     | `07 / Engineering Philosophy` | Engineering Philosophy | `#philosophy` | Required; approved copy needed                    |
| 8     | `08 / Writing`                | Writing                | `#writing`    | Conditional: only when two verified stories exist |
| 9     | `09 / Video Résumé`           | Video Résumé           | `#video`      | Conditional: only when the real video exists      |
| 10    | `10 / Contact`                | Contact                | `#contact`    | Required; verified channels only                  |
| —     | —                             | Footer                 | —             | Required                                          |

## 1. Design Identity

**Concept: Engineering Folio.** The portfolio resembles a carefully art-directed engineering publication: rigorous grid structure, editorial pacing, evidence-led metadata, and typographic presence. It should feel like a set document rather than a template or product landing page.

### Design principles

1. **Swiss grid discipline.** Every region aligns to an explicit 12/8/4-column grid with consistent gutters and a 1440px content cap. Asymmetry is deliberate and grid-anchored.
2. **Monumental display typography.** Anybody's variable width gives the name, section headings, and project titles an engineered editorial voice through scale, weight, and tight leading.
3. **Editorial composition.** Sections alternate loud typographic spreads with quiet ledger passages. Reading rhythm comes from hierarchy, density, and whitespace, not decoration.
4. **Folio numbering.** Each homepage section carries a numbered folio (`01 / Profile` through `10 / Contact`) in a left rail or heading row.
5. **Ledger-style information rows.** Experience, skills, project metadata, contact channels, and case-study sections use ruled rows with clear column alignment.
6. **Fine hairline rules.** A 1px ink rule opens each section; 1px neutral rules separate ledger rows. Rules establish structure and are never decorative clutter.
7. **Precise whitespace.** Spacing follows a fixed scale with generous section breathing room and deliberate relationships between labels, headings, and content.
8. **Asymmetric layouts.** Recurring 3/9 and 4/8 splits place labels in the left rail and content to the right, offset from the left margin rather than centered.
9. **Restrained technical details.** Mono labels, folios, captions, and data align precisely; motion and interactivity stay minimal and functional.

### Mandatory visual constraints

- **Pure white ground:** `#FFFFFF` is mandatory for the page, sections, cards, and footer. Do not introduce tinted backgrounds, dark sections, or dark mode.
- **Strict monochrome:** only white, black, charcoal, and neutral gray. No colored accents, colored states, gradients, glassmorphism, glowing effects, or decorative clutter.
- **No decorative illustration:** project imagery is either an actual grayscale screenshot or a typographic cover plate built from verified text. No stock imagery, generated faces, fake dashboards, or illustrated scenes.
- **Depth by type and rules:** zero border radius everywhere, no drop shadows, no translucency, no alpha tints, no blend modes.
- **No template patterns:** no centered "Hi, I'm…" hero, icon-card grids, rounded card walls, skill pills/logos/meters, fake statistics, typewriter effects, parallax, marquees, scroll-jacking, bouncing effects, or auto-carousels.
- **Editorial restraint:** one signature interactive device — the full-screen **Index** contents overlay. Everything else is native scrolling with immediate, quiet link and button feedback.

## 2. Typography

### Typefaces

| Role           | Family                   | Loading                                                                                       | Usage                                                                                                                                                                     |
| -------------- | ------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Display        | **Anybody Variable**     | `next/font/google`, variable, Latin subset, exposed as `--font-display`, self-hosted at build | Hero name, section headings, project/article/entry titles, philosophy statement, wordmark, education institution, experience role title, typographic plates, 404 numeral. |
| Reading and UI | **Public Sans Variable** | `next/font/google`, variable, Latin subset, exposed as `--font-sans`, self-hosted at build    | Body copy, article prose, introductions, decks, buttons, navigation, subheadings, form-free UI labels.                                                                    |
| Technical      | **Geist Mono**           | `next/font/google`, variable, Latin subset, exposed as `--font-mono`, self-hosted at build    | Folio labels, metadata, captions, read time, code and inline code, small technical indices.                                                                               |

- Use only these three families. Do not add webfonts, icon fonts, or display alternatives.
- Load variable fonts with `font-display: swap` and generated fallback metrics to limit layout shift. Do not use render-blocking external `<link>` font tags.
- Anybody's width axis (`wdth`) must be available for the display widths below. Use `tabular-nums` for mono numeric data.

### Typographic roles

| Role           | Family and variation | Weight  | Tracking             | Line height | Notes                                                                            |
| -------------- | -------------------- | ------- | -------------------- | ----------- | -------------------------------------------------------------------------------- |
| Display        | Anybody, width 78–90 | 500–800 | −0.035em to −0.025em | 0.86–1.18   | Tight leading; `text-wrap: balance`; short titles wrap cleanly.                  |
| Reading and UI | Public Sans          | 400–600 | −0.01em to 0         | 1.28–1.7    | Left-aligned; never justified; `text-wrap: pretty` on paragraphs.                |
| Technical      | Geist Mono           | 400–500 | 0–0.09em             | 1.3–1.65    | Uppercase only for short labels (12px, 0.09em); never for sentences or headings. |

- Uppercase is reserved for short mono labels and never applied to headings or body copy.
- Italics are reserved for article emphasis and quotations.
- No meaningful text may render below 12px.
- All text is left-aligned. Centered text is not part of the editorial system.

### Responsive type scale

| Token               | Family / variation        | Size                                        | Line height | Weight / tracking      | Application                                                                        |
| ------------------- | ------------------------- | ------------------------------------------- | ----------- | ---------------------- | ---------------------------------------------------------------------------------- |
| `--text-hero`       | Anybody, wdth 78          | `clamp(3.5rem, 11.5vw, 10.5rem)`            | 0.86        | 800, −0.035em          | Homepage name `Shahadat` / `Himel`.                                                |
| `--text-display`    | Anybody, wdth 84          | `clamp(2.5rem, 5.5vw, 5rem)`                | 0.94        | 750, −0.03em           | Homepage section headings, detail-page H1 titles, article H1, 404 numeral context. |
| `--text-statement`  | Anybody, wdth 86          | `clamp(2.125rem, 3.6vw, 3.5rem)`            | 1.18        | 500, −0.02em           | Approved Engineering Philosophy statement.                                         |
| `--text-title`      | Anybody, wdth 90          | `clamp(1.75rem, 3vw, 2.75rem)`              | 1.02        | 700, −0.025em          | Project card titles, article preview titles, major entry titles.                   |
| `--text-lead`       | Public Sans               | `clamp(1.35rem, 2.2vw, 2.125rem)`           | 1.28        | 500, −0.01em           | Section decks, project detail deck, article standfirst.                            |
| `--text-hero-intro` | Public Sans               | `clamp(1.25rem, 1.4vw, 1.375rem)`           | 1.5         | 400                    | Hero introduction copy; max 46ch.                                                  |
| `--text-subhead`    | Public Sans               | `clamp(1.25rem, 1vw + 0.8rem, 1.375rem)`    | 1.3         | 600                    | Subheadings and H3s outside article prose.                                         |
| `--text-body`       | Public Sans               | `clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)` | 1.6         | 400                    | Standard body copy, ledgers, descriptions.                                         |
| `--text-article`    | Public Sans               | `1.1875rem` (19px)                          | 1.7         | 400                    | Article prose.                                                                     |
| `--text-ui`         | Public Sans               | `0.875rem` (14px)                           | 1.3         | 500–600                | Navigation, button labels, functional UI.                                          |
| `--text-label`      | Geist Mono                | `0.75rem` (12px)                            | 1.3         | 500, uppercase, 0.09em | Folios, section labels, short technical labels.                                    |
| `--text-caption`    | Geist Mono or Public Sans | `0.8125rem` (13px)                          | 1.5         | 400                    | Captions, metadata, read time, figure labels.                                      |
| `--text-code`       | Geist Mono                | `0.875rem` (14px)                           | 1.65        | 400                    | Code blocks and inline code.                                                       |

### Measures and wrapping

- Hero intro and page introductions: **42–48ch** maximum.
- Standard body and project copy: **62–68ch** maximum.
- Article prose: **66–72ch** maximum, implemented capped at **68ch** alongside the article rail.
- Use `text-wrap: balance` on display headings and `text-wrap: pretty` on paragraphs.
- Project titles such as `OpenCode Efficient Agent` and `Web Dev Extension Pack` must wrap cleanly without clipping. Long skill entries such as `React Native (Expo)` and `transactional integrity` must not overflow their column.
- Use unitless line heights and `rem`/`clamp()` sizing so typography respects browser zoom.

## 3. Color System

### Semantic tokens

The Task 5.2 approved values are the foundation. Derived neutrals are limited to interaction/inverse aliases and remain strictly monochrome.

| Token                    | Value     | Role                                                                                   | Usage constraints                                                                                                                  |
| ------------------------ | --------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `--color-paper`          | `#FFFFFF` | Mandatory page, section, surface, and inverse-text ground.                             | The page ground from top to bottom.                                                                                                |
| `--color-ink`            | `#111111` | Primary text, display headings, body copy, primary buttons, section rules, focus ring. | 18.88:1 on `#FFFFFF`.                                                                                                              |
| `--color-ink-secondary`  | `#666666` | Secondary copy, essential labels, captions, metadata, inactive navigation.             | 5.74:1 on `#FFFFFF`; minimum for essential normal-size text.                                                                       |
| `--color-ink-muted`      | `#888888` | Muted display numerals or large non-essential text only.                               | 3.54:1 on `#FFFFFF`; fails AA for normal text. Never use for essential normal-size copy, labels, or metadata. 3.25:1 on `#F5F5F5`. |
| `--color-rule`           | `#E5E5E5` | Hairline borders, ledger row separators, quiet dividers.                               | 1.26:1 on `#FFFFFF`; decorative separation only. Never the sole boundary or state indicator of an interactive control.             |
| `--color-surface-subtle` | `#F5F5F5` | Subtle interaction background, code blocks, quiet panels, image-loading ground.        | 17.32:1 with `#111111` text and 5.27:1 with `#666666` text.                                                                        |
| `--color-ink-inverse`    | `#FFFFFF` | Text and icons on ink fields, primary buttons, and typographic plates.                 | Derived neutral alias of `--color-paper`. 18.88:1 on `#111111`.                                                                    |
| `--color-ink-hover`      | `#333333` | Hover ground for filled primary buttons.                                               | Derived neutral charcoal. 12.63:1 with white text.                                                                                 |
| `--color-focus`          | `#111111` | Default focus outline on light grounds.                                                | Alias of `--color-ink`; also white on ink surfaces.                                                                                |

### Contrast verification

| Pair                   | Ratio   | Permitted use                                                                  |
| ---------------------- | ------- | ------------------------------------------------------------------------------ |
| `#111111` on `#FFFFFF` | 18.88:1 | All primary text and UI; AA/AAA.                                               |
| `#666666` on `#FFFFFF` | 5.74:1  | Secondary and essential small text; AA.                                        |
| `#888888` on `#FFFFFF` | 3.54:1  | Large text only (≥24px regular or ≥18.66px bold); never essential normal text. |
| `#111111` on `#F5F5F5` | 17.32:1 | Primary text on subtle surfaces; AA/AAA.                                       |
| `#666666` on `#F5F5F5` | 5.27:1  | Secondary text on subtle surfaces; AA.                                         |
| `#FFFFFF` on `#111111` | 18.88:1 | Inverse text, primary buttons, plates; AA/AAA.                                 |
| `#FFFFFF` on `#333333` | 12.63:1 | Hovered primary button; AA/AAA.                                                |
| `#E5E5E5` on `#FFFFFF` | 1.26:1  | Hairline rules only; never meaningful text or control boundary.                |

### Color rules

- No colored tokens exist. Do not add hue-based success, warning, error, link, or focus colors. Errors and the 404 use monochrome copy, weight, and rules.
- State is never communicated by color alone. Active navigation uses underline, weight, and `aria-current`; links are underlined; focus uses a visible ring; disabled/invalid states use text and structure.
- Control boundaries and focus indicators use `#111111` (or white on ink) to meet the 3:1 non-text contrast requirement. `--color-rule` is for secondary hairlines only.
- Use only token values in implementation; no ad-hoc hex values in components.
- Browser integration: `color-scheme: light`; theme color `#FFFFFF`; text selection uses `#111111` background with `#FFFFFF` text.
- Portrait, project screenshots, and video posters receive neutral grayscale treatment. Only native video playback is natural color.
- Remove the scaffold's dark-mode media query; the portfolio has no dark theme.

## 4. Layout and Grid

### Container and editorial grid

| Property                 | Decision                                                                                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Maximum content width    | **1440px** including outer gutters; centered on wider screens.                                             |
| Horizontal page padding  | `clamp(20px, 4.2vw, 64px)` on both sides.                                                                  |
| Desktop grid (≥1024px)   | **12 columns**, `repeat(12, minmax(0, 1fr))`, **24px** gap.                                                |
| Tablet grid (768–1023px) | **8 columns**, **20px** gap, roughly 32px outer margin at 768px.                                           |
| Mobile grid (<768px)     | **4 columns**, **16px** gap, 20px page padding.                                                            |
| Reading measure          | Standard copy 62–68ch; intro 42–48ch; article prose 68ch maximum.                                          |
| Wide-screen rule         | Above 1440px, extra width becomes outer margin. Never enlarge type or stretch the grid to fill the screen. |

- The 12-column grid at 1440px yields roughly 1312px of live content width after outer padding and gutters.
- Use CSS Grid for editorial compositions. Full-bleed plates may span the container; text never exceeds readable measures just because the grid is wider.

### Spacing and vertical rhythm

**Spacing scale:** `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 128 · 160px`.

| Element                                   | Spacing decision                                                                            |
| ----------------------------------------- | ------------------------------------------------------------------------------------------- |
| Section vertical padding (heavy sections) | 128–160px desktop; 96–128px tablet; 80–96px small mobile.                                   |
| Quiet sections (Education)                | 72–96px desktop; 56–72px mobile.                                                            |
| Section top rule                          | 1px `#111111` at the start of every content section.                                        |
| Section header spacing                    | More space above the heading than below; 32–48px between heading row and content.           |
| Ledger row padding                        | 16px vertical desktop, 14px mobile; interactive rows at least 44px tall.                    |
| Paragraph spacing                         | 1em–1.25em within body copy.                                                                |
| Column gutters                            | Grid gap values above; vertical spacing between stacked blocks from the spacing scale only. |
| Hairlines                                 | 1px; never doubled or used decoratively.                                                    |

### Asymmetric composition patterns

- **Label/content split — 3/9:** folio label and optional margin facts in columns 1–3; main content in columns 4–12 (About, Engineering Philosophy).
- **Record split — 4/8:** label and summary metadata in columns 1–4; ledger content in columns 5–12 (Technical Skills, Experience). Project/record splits may also use columns 1–4 / 5–12.
- **Hero split:** name spans columns 1–8; portrait occupies columns 10–12 at `xl` and 9–12 at `lg`; introduction columns 1–6; actions columns 8–12.
- **Project spreads:** 7/5 lead, 5/7 reversed with offset, and 6/6 masthead variants, defined in Section 7.
- **Footer:** identity left, navigation center, contact/back-to-top right; stacks cleanly on small screens.
- Content is intentionally offset from the left margin rather than centered. Use vertical rules only to separate metadata rails from content, never as decoration.

### Geometry

- Border radius: **0** on surfaces, images, video, buttons, inputs, code blocks, and overlays.
- Shadows: none. Depth comes from scale, rules, and whitespace only.
- Borders: 1px. Strong structural rules use `#111111`; ledger/quiet rules use `#E5E5E5`.
- No glass, translucency, gradients, textures, or decorative grid backgrounds.

### Breakpoints and responsive grid

| Name                 | Minimum width | Range       | Grid                                     | Primary composition                                                    |
| -------------------- | ------------- | ----------- | ---------------------------------------- | ---------------------------------------------------------------------- |
| Small mobile         | 320px         | 320–479px   | 4 columns, 16px gap, 20px side padding   | Single-column editorial stack; compact masthead.                       |
| `sm` — Large mobile  | 480px         | 480–767px   | 4 columns, 16px gap                      | Same structure as small mobile with refined spacing and type.          |
| `md` — Tablet        | 768px         | 768–1023px  | 8 columns, 20px gap, ~32px side padding  | Condensed splits; Index-only navigation; stacked project spreads.      |
| `lg` — Laptop        | 1024px        | 1024–1279px | 12 columns, 24px gap, fluid page padding | Full inline desktop nav; full-width compositions with tighter offsets. |
| `xl` — Desktop       | 1280px        | 1280–1439px | 12 columns, 24px gap                     | Full asymmetric layouts and hero portrait.                             |
| `2xl` — Wide desktop | 1440px        | ≥1440px     | 12 columns within 1440px cap             | Extra viewport width becomes outer margin only.                        |

Proposed Tailwind v4 breakpoint tokens: `--breakpoint-sm: 30rem` (480px), `--breakpoint-md: 48rem` (768px), `--breakpoint-lg: 64rem` (1024px), `--breakpoint-xl: 80rem` (1280px), `--breakpoint-2xl: 90rem` (1440px). The `md`/`lg`/`xl` values match the canonical brief; `sm` and `2xl` are restrained proposals for the mobile and wide-desktop bands.

## 5. Navigation

### Sticky editorial masthead

| Property                            | Decision                                                                                                                                                                                                                                 |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Height                              | 64px desktop (≥1024px); 56px mobile/tablet.                                                                                                                                                                                              |
| Surface                             | Solid `#FFFFFF`, 1px bottom rule (`#E5E5E5`), sticky to top. No blur, translucency, or shadow.                                                                                                                                           |
| Left                                | Text wordmark `Shahadat Himel` linking to home / top (`/` or `#top`); Anybody 700, ~17px, tracking −0.02em, `#111111`.                                                                                                                   |
| Desktop inline navigation (≥1024px) | `About`, `Skills`, `Experience`, `Work`, `Writing`, `Contact` in that order. 14px Public Sans 500, `#666666` at rest, `#111111` on hover/active. Education, Engineering Philosophy, and Video Résumé are reached from the Index overlay. |
| Right cluster                       | `Index` button + `Résumé ↗` view action. Below 1024px, only the wordmark and `Index` remain.                                                                                                                                             |
| Résumé action                       | Appears only when the final verified résumé PDF exists in the repository; opens in a new tab. No disabled or placeholder action.                                                                                                         |
| Active state                        | Persistent 1px `#111111` underline, weight 600, and `aria-current="location"`. Active state is never color-only.                                                                                                                         |
| Section links from internal pages   | Resolve to `/#about`, `/#skills`, `/#work`, etc. Detail page back links use `← Selected Work` → `/#work` and `← Writing` → `/writing`.                                                                                                   |
| Current-section tracking            | Progressive enhancement via a small client component; content and links work without JavaScript.                                                                                                                                         |
| Touch targets                       | Every nav/header control is at least 44×44px.                                                                                                                                                                                            |

- The writing nav link appears only when Writing is live (two verified stories exist). Footer and Index links follow the same availability gate.
- On internal pages, Work or Writing receives the active treatment according to the route.
- The masthead never contains a conventional oversized hamburger drawer. Mobile navigation is the Index overlay described below.

### Full-screen Index overlay

The **Index** is the single navigation overlay on every screen size and the reachability layer for all homepage sections and internal pages. It behaves like a publication contents page, not a slide-out drawer.

**Visual composition**

- Full-surface `#FFFFFF` sheet covering the viewport. No sliding panel, no dim color, no staggered list animation.
- Opens with a restrained 180ms opacity fade; content is readable without relying on the fade.
- Inside the page container: an `Index` heading with a visible `Close` control, a folio-labelled contents list of homepage sections, an internal-pages group, and a utility/contact group. Desktop may arrange groups in asymmetric columns; mobile stacks in a single scrollable column with 44px targets.
- Typography: mono folio labels (`01`–`10`), Anybody or Public Sans titles for section names, Geist Mono metadata. Hairline rules separate groups. No icons beyond a simple inline close mark.
- Overlay content scrolls internally if it exceeds viewport height, including at 200% zoom and landscape mobile.

**Contents included**

- Every available homepage section with its folio and label: `01 / Profile` through `10 / Contact`, linking to `#top`, `#about`, `#skills`, `#education`, `#experience`, `#work`, `#philosophy`, `#writing` (when live), `#video` (when the real video exists), and `#contact`. From internal pages, links prefix `/`.
- Internal pages: published project case files (`/work/[slug]`), `/writing` index (when live), and verified article pages (when live). Omit unpublished routes cleanly.
- Utility group: `View Résumé ↗` and `Download PDF ↓` only when the final PDF exists (both use the same verified file); GitHub ↗; LinkedIn ↗; Email (`mailto:dev.himel.0@gmail.com`). Optional phone/WhatsApp are never included unless explicitly supplied and approved.

**Interaction and focus behavior**

- Trigger is a labeled `Index` button (not an unlabeled hamburger) with `aria-expanded` and `aria-controls` referencing the dialog.
- Dialog semantics: `role="dialog"`, `aria-modal="true"`, labeled by its visible heading. Move focus into the dialog on open (Close control or first content link).
- Trap Tab/Shift+Tab within the dialog; Escape closes it; the background is inert while open; page scroll is locked without layout shift.
- Activating any link closes the overlay before navigating or scrolling. On close, focus returns to the Index trigger. Selecting an in-page anchor respects reduced-motion preferences.
- Visible focus rings on every control; no hover-only affordances; keyboard-only operation must reach every item.
- No nested interactive elements and no dead links. Items whose content is not yet publishable are absent, not disabled placeholders.

## 6. Homepage Composition

The homepage is one long-form editorial issue on the 12-column grid. It moves from loud typographic identity to quiet ledgers, documentary work, reflective philosophy, journal writing, a screening moment, and direct contact. Each content section begins with a 1px `#111111` rule and its folio label. All ten section slots exist in the canonical order; Writing and Video Résumé render only when verified assets exist, and every required section remains gated by its content status.

### 6.1 Hero — `01 / Profile`

- **Purpose:** Establish Shahadat's identity, role, experience, and primary paths within the first minute.
- **Composition:** Top meta row with `01 / Profile` on the left. The name spans columns 1–8 on desktop in two lines, `Shahadat` / `Himel`; the second line is indented one column on desktop only. Designation `Full-Stack Software Engineer` sits below in Anybody 500 at ~18–22px, preceded by a short 40px `#111111` rule.
- **Portrait:** Columns 10–12 at `xl` (1280px+), columns 9–12 at `lg` (1024–1279px), 4:5 aspect ratio, 1px `#111111` frame, grayscale treatment. Caption beneath: `Fig. 01 — Shahadat Himel` in 13px mono. The approved owner portrait and factual alt text are required; no stock or generated face. Before the portrait exists, no placeholder frame is shown and FR-02 remains blocked.
- **Lower row:** Approved hero introduction in columns 1–6, 20–22px Public Sans, maximum 46ch. Action cluster in columns 8–12: primary filled `View Résumé ↗`, secondary outlined `Download PDF ↓` (both gated on the same verified PDF), followed by text links `GitHub ↗` and `LinkedIn ↗`. Without the PDF, résumé actions are absent; GitHub and LinkedIn remain once verified.
- **Viewport behavior:** No forced `100vh`. At 1440×900, name, portrait, designation, approved intro, and available actions fit in the first viewport. The hero name H1 is the page's only H1.
- **Mobile behavior:** Stacks name → designation → portrait (three-quarter width, right-aligned, 4:5) → intro → actions, with no name indent.

### 6.2 About — `02 / About`

- **Purpose:** Give an authentic, approved first-person account of background and engineering context.
- **Composition:** 3/9 split. Left rail: `02 / About` plus up to three verified margin facts (`Bangladesh`, `4+ years`, `Developer tools and open source`). Right: an approved opening statement at 28–40px Public Sans 500 (line-height ~1.2), followed by 2–3 body paragraphs.
- **Journey extension:** When the owner supplies verified programming-journey copy, it extends the essay under an H3 subhead. No hobbies, personal anecdotes, or journey claims appear before approval.
- **Publication:** The current About copy is `DRAFT`; only approved copy renders. Verified facts alone may support a restrained composition while awaiting approval, but FR-05 requires owner-approved narrative before final submission.
- **Mobile:** Label and margin facts move above the essay; measure stays within 62–68ch.

### 6.3 Technical Skills — `03 / Technical Skills`

- **Purpose:** Present a categorized, verified capability index without unsupported proficiency claims.
- **Composition:** `03 / Technical Skills` in columns 1–4; a five-row ledger in columns 5–12. Each row has a mono index (`01`–`05`), category name in Public Sans 600, and skills as wrapped comma-separated text at 18–20px. Hairline `#E5E5E5` rules separate rows.
- **Categories in order:** Frontend; Backend & APIs; Databases; Engineering; AI & Platform — with the exact verified entries from `CONTENT.md`.
- **Restrictions:** No pills, logos, meters, progress bars, proficiency levels, percentages, years-by-skill, skill counts, or decorative icons. Rows are non-interactive and receive no hover treatment.
- **Mobile:** Five stacked ledger rows with category label above the wrapped skill list; no horizontal overflow.

### 6.4 Education — `04 / Education`

- **Purpose:** A deliberate quiet band that pauses the skills and experience ledgers.
- **Composition:** `04 / Education` in the left rail; `University of Asia Pacific` in Anybody at 28–40px; the exact verified sentence `Undergraduate studies in Computer Science & Engineering.` below. Nothing else.
- **Restrictions:** No completion status, graduation date, degree title, GPA, coursework, or badges.
- **Rhythm:** 72–96px vertical padding on desktop; 56–72px on mobile.

### 6.5 Experience — `05 / Experience`

- **Purpose:** Document verified professional experience without inferred dates or outcomes.
- **Composition:** 4/8 split. Left rail: `05 / Experience` plus a mono ledger line `4+ years of professional experience` (verified as stated in the résumé). Right: role title `Software Engineer` in Anybody at 32–44px, company `TechnoNext`, and product `Cartup e-commerce platform` clearly connected.
- **Responsibilities:** The three verified responsibilities appear as three numbered ledger rows (`01`–`03`) with hairline `#E5E5E5` separators and readable line lengths.
- **Restrictions:** No timeline dots, date placeholders, "Present", inferred tenure, clients, or outcomes. The canonical pattern repeats only if additional verified roles are supplied later.
- **Mobile:** Label and summary ledger above the role block; responsibilities stack as ruled rows.

### 6.6 Selected Work — `06 / Selected Work`

- **Purpose:** Provide the primary evidence of project quality and engineering judgment.
- **Composition:** Section heading spans columns 1–7 in large display type; an optional deck in columns 9–12 appears only with approved copy. Two to four asymmetric project case spreads follow the exact order in `CONTENT.md`: OpenCode Efficient Agent, Remove Console Log, Web Dev Extension Pack, dev-xcg.
- **System:** Three alternating editorial layouts (7/5 lead, 5/7 reversed offset, 6/6 masthead) cycle across the four projects. Cases are separated by 96–128px and hairline rules, with large folio numerals in the outer margin. No card wall, equal grid, rounded frames, or empty slots.
- **Release floor:** At least two projects must have complete verified cards and detail pages; target is all four. With fewer than four published, remaining cases close the sequence cleanly in relative `CONTENT.md` order. Editorial order is not a ranking.
- **Media and data:** Actual grayscale screenshots where approved assets exist; typographic cover plates otherwise. See Section 7 for layouts, cards, cover plates, and detail pages.
- **Publication:** Project overviews, verified tech stacks, challenges, and future possibilities are incomplete in `CONTENT.md`; no project publishes until its required content is verified and approved.

### 6.7 Engineering Philosophy — `07 / Engineering Philosophy`

- **Purpose:** The most reflective typographic moment — how Shahadat engineers, not only what he shipped.
- **Composition:** `07 / Engineering Philosophy` in the left rail. The approved first-person statement occupies columns 3–11 at 34–56px Anybody 500, line-height 1.18, left-aligned, without decorative quotation marks.
- **Principles:** Beneath the statement, three to six approved principles may appear as a two-column ledger of numbered entries (`01`–`06`), each with a short title and 1–2 sentences, separated by hairlines. No icons, cards, or decorative quote marks.
- **Publication:** The current statement and themes are `DRAFT`. If only the statement is approved, omit the principle rows; never fill them with generic or draft themes. FR-15 requires approved copy before final submission.
- **Mobile:** Statement and ledger stack, keeping the statement at the upper end of readable display scale.

### 6.8 Writing — `08 / Writing`

- **Purpose:** Present verified engineering writing as an editorial index, not a blog card grid.
- **Composition:** Full-width editorial index rows. Each row contains a mono folio (`01`, `02`), an Anybody title at 28–44px, a 1–2 line owner-approved excerpt, computed reading time, a publish date only if a real date is supplied, and `Read story →`. Hairline rules separate rows. No thumbnails, stock art, cards, author avatars, or tag chips.
- **Index relationship:** With two verified stories, homepage rows may show both and link to `/writing/[slug]`; the Writing section also links to the `/writing` index. The `/writing` page lists all verified stories in the same row convention.
- **Availability:** The homepage Writing section, nav link, `/writing`, and article routes stay hidden until at least two owner-verified stories exist (FR-11). Draft story concepts are never published.
- **Mobile:** Rows stack: folio/meta, title, excerpt, read action; tap target ≥44px.

### 6.9 Video Résumé — `09 / Video Résumé`

- **Purpose:** A single screening moment for a direct, owner-recorded professional introduction.
- **Composition:** 8/4 split. The video occupies columns 1–8 in a 16:9 frame with a 1px `#111111` border and zero radius. The right rail holds `09 / Video Résumé`, a short owner-approved description, and the actual runtime only once the file exists.
- **Playback treatment:** Grayscale poster; natural-color playback. Native `<video controls playsinline>` with no autoplay, no loop, no muted autoplay, and no custom control chrome. Captions/subtitles use WebVTT when available; a transcript is recommended. Runtime comes from the actual file and must be under two minutes.
- **Availability:** No fabricated video, stock presenter, empty player, or "coming soon" state. The section renders only once the final verified video file is present; until then it is absent and FR-14 blocks final submission.
- **Mobile:** Video becomes full-width 16:9; the label, approved description, and runtime stack below.

### 6.10 Contact — `10 / Contact`

- **Purpose:** Make professional contact direct and frictionless on the white ground.
- **Composition:** `10 / Contact` in the left rail. The main area opens with a direct display heading from owner-approved copy (the design brief's `Let's talk.` is a proposed placeholder and requires approval). The verified email `dev.himel.0@gmail.com` is the primary action as a large `mailto:` link with a solid underline that thickens on hover/focus.
- **Channel ledger:** Three ruled rows beneath: Email, GitHub ↗, LinkedIn ↗. External links use verified URLs and show the external indicator.
- **Restrictions:** No contact form, phone number, WhatsApp, copy-to-clipboard widget, newsletter signup, or response-time promise. Generous whitespace closes the page.
- **Mobile:** Heading, email link, and channel ledger stack; link targets ≥44px; email wraps cleanly without overflow.

### 6.11 Footer

- **Composition:** Top 1px `#111111` rule. Left: `Shahadat Himel` and designation `Full-Stack Software Engineer`. Center: primary navigation plus `Index`. Right: GitHub ↗, LinkedIn ↗, Email, and `Back to top ↑`. Bottom mono line: `© {current year} Shahadat Himel` and colophon `Set in Anybody, Public Sans and Geist Mono.`
- **Restrictions:** No newsletter form, social icon badge wall, oversized logo, gradient, or decorative divider. Copyright year is computed dynamically.
- **Mobile:** Groups stack in reading order; every link has a 44px minimum target; no horizontal overflow.

## 7. Project Presentation

Projects form an asymmetric engineering case-study system. The homepage Selected Work section is the editorial listing; `/work/[slug]` pages are the case files. No separate `/work` archive is needed.

### Canonical order and layout rotation

| Folio | Project                  | Homepage layout variant             | Route                            |
| ----- | ------------------------ | ----------------------------------- | -------------------------------- |
| `01`  | OpenCode Efficient Agent | Layout A — Lead 7/5                 | `/work/opencode-efficient-agent` |
| `02`  | Remove Console Log       | Layout B — Reversed 5/7 with offset | `/work/remove-console-log`       |
| `03`  | Web Dev Extension Pack   | Layout C — Masthead 6/6             | `/work/web-dev-extension-pack`   |
| `04`  | dev-xcg                  | Layout A — Lead 7/5                 | `/work/dev-xcg`                  |

- Order follows `CONTENT.md` exactly and is editorial, not a ranking. If fewer than four projects are published, preserve relative order and close the sequence without empty placeholders. Slugs are illustrative canonical slugs; implementation may derive them from project titles while keeping them stable and readable.
- Only projects with complete verified required content are published. Unpublished projects do not appear in Selected Work, Index, Next-project links, or static params.

### Three alternating editorial case layouts

**Layout A — Lead spread (7/5)**

- Cover plate occupies columns 1–7; project content occupies columns 8–12.
- Content order: folio/`Work / 01` label, H3 project title, verified short description, verified stack line, actions (`Repository ↗`, `Read case study →`).
- Cover aligns with the top of the content block; generous whitespace and 24px gutter separate columns.

**Layout B — Reversed offset spread (5/7)**

- Project content occupies columns 1–5; cover plate occupies columns 6–12.
- The cover receives a vertical offset of ~48–64px on desktop to create editorial rhythm without breaking alignment to the grid.
- Folio sits in the outer margin/top of the content block; content order remains identical.

**Layout C — Masthead spread (6/6)**

- Title and short description cross columns 1–10 above the spread; metadata/actions sit alongside the cover below.
- Cover occupies columns 1–6; content stack occupies columns 7–12.
- The oversized title above creates a distinct typographic moment without becoming a centered hero.

**Shared rules**

- Cases are separated by 96–128px and hairline rules. Large folio numerals (`01`–`04`, Anybody 700, ~72–120px) sit in the outer margin as editorial orientation and may be decorative (`aria-hidden`) where the adjacent label repeats the number.
- DOM order is always **title → description → cover → stack → actions**, regardless of visual left/right placement. CSS Grid positions covers without changing reading order.
- Below `lg` (1023px and under), all variants collapse to a single stacked column in DOM order: title block, description, cover, verified stack, actions. No staggered offsets on tablet/mobile.

### Cover plates and screenshots

- **Frame:** 16:10 aspect ratio, zero radius, 1px `#111111` border, consistent crop.
- **Actual screenshots:** Use only owner-supplied, approved, verifiable project screenshots, shown in neutral grayscale with slightly deepened contrast. Provide owner-supplied meaningful alt text. Grayscale does not change on hover.
- **Typographic cover plates (when no approved screenshot exists):** An authored black `#111111` field with white typography: oversized white folio numeral, verified project title, and thin white rule lines. Use only verified project text. It is an explicit schematic illustration, never a fake screenshot.
- **Prohibited:** fabricated browser chrome, invented application screens or dashboards, terminal mockups, code editors, stock imagery, generated illustrations, fake metrics, or labels that imply a real interface exists.
- Treat purely decorative typographic plates as `aria-hidden="true"` when the adjacent title/link already supplies the accessible name.

### Homepage project card content

- Mono folio (`Work / 01`) and large outer-margin numeral.
- Project title as H3 using `--text-title`.
- Verified short description from `CONTENT.md`; never expanded with inferred functionality.
- **Technology stack:** Display a plain-text stack line only from verified stack entries — no pills, logos, bars, or proficiency levels. `PORTFOLIO_BRIEF.md` requires a verified tech stack on published project cards and detail pages; if verified stack is missing, the project is not publishable (do not fake or placeholder it).
- Actions: `Repository ↗` (verified GitHub URL) and `Read case study →` (internal `/work/[slug]`). Optional official distribution/live-demo links appear only after verification.
- Missing optional metadata (approved screenshot, live demo, extra links) is omitted cleanly; never render "TBD", "coming soon", or internal status labels.

### Card link and interaction behavior

- The project title and `Read case study →` share one stretched link over the case spread; the `Repository ↗` link stays separate and layered above it. Never nest anchors.
- Hover/focus: title underline draws in, arrow shifts 3px, cover scales to 1.015 inside its crop over 240ms. No card lift, tilt, rotation, shadow, border color change, or grayscale-to-color effect. Focus-visible ring remains clearly visible against the grid.
- Entire clickable area meets 44px minimum targets. No hover-only information.

### Project detail page — `/work/[slug]`

**Hierarchy and reading order**

1. **Shared sticky masthead** with route-aware navigation and Index overlay.
2. **Back link:** `← Selected Work` linking to `/#work`.
3. **Title block:** Mono label `Work / 01` (case-file folio), H1 project title at display scale (`--text-display`), and the verified short description as a deck (`--text-lead`). A right-side metadata ledger (4-column rail on desktop) lists: `Repository ↗`; `Live demo ↗` only when a verified live demo exists; official package/Marketplace link only after URL and identifier verification; verified technology stack as a plain-text list. Do not show unavailable actions.
4. **Cover:** Full-width 16:10 plate or approved grayscale screenshot with a mono caption beneath (`Fig. 01 — …`). Typographic cover plate fallback follows the same rules as homepage covers.
5. **Case-file body:** On desktop, a sticky three-column section rail (columns 1–3) lists the page's H2 sections with anchor links and current-section state. The reading column spans columns 4–11, capped at **68ch**. Required H2 sections in order:
   - `Overview`
   - `Technology stack`
   - `Functionality` (or `Confirmed functionality`)
   - `Development challenges`
   - `Engineering decisions` — additional conditional section only when owner-verified content exists
   - `Outcomes` — additional conditional section only when owner-verified content exists; reverified usage figures appear at most as one mono ledger line, never counters/badges
   - `Improvements and future possibilities`

   `PORTFOLIO_BRIEF.md` requires Overview, Technology stack, Functionality, Development challenges, and Improvements/future possibilities (plus GitHub repository link, with live demo only where verified). Engineering decisions and Outcomes are tracked in `CONTENT.md`; render them only when verified, never inferred. Lists use ruled ledger rows (1px `#E5E5E5` separators), not cards. Future possibilities are framed as possibilities, never commitments.

6. **Closing block:** Repository action, optional verified live-demo action, a `Next project` spread with folio and verified title, and a return link to Selected Work (`← Selected Work` / `/#work`).
7. **Shared footer.**

**Section-rail behavior**

- Desktop: sticky rail stays aligned below the masthead, with anchor links, 44px targets, visible current state via weight/rule/`aria-current`, and accessible labels. Anchor scrolling respects `scroll-margin-top` and reduced motion.
- Tablet/mobile: rail becomes a compact metadata/section list above the body, not sticky; reading column becomes full width within the 62–68ch measure; no horizontal scrolling.

**Stack presentation**

- Present verified stack entries as a plain text list or ruled inline ledger at 18–20px Public Sans. No pills, logo chips, proficiency ratings, or decorative brackets. The same verified entries may appear in the title meta ledger and the Technology stack section.

**Publication behavior**

- A `/work/[slug]` page is generated only for publishable projects whose required fields are verified and complete. Unknown or unpublished slugs return the styled 404 via `notFound()`. Never render an incomplete skeleton, "case study coming soon", or internal content statuses publicly.

## 8. Writing Pages

Blog routes are `/writing` (index) and `/writing/[slug]` (article). They exist only when at least two genuine engineering stories are supplied and verified by the owner, satisfying FR-11 and the publication rules. Story ideas, outlines, titles, dates, excerpts, and personal experiences from `CONTENT.md` are not publishable until the owner supplies and approves the actual verified narratives.

### Writing index — `/writing`

- **Header and masthead:** Shared sticky masthead. Page opens with `08 / Writing`, an H1 `Writing` (the page's only H1), and an optional owner-approved short introduction. No generic blog tagline or fabricated story count.
- **Listing:** Full-width editorial index rows, one per verified story. Each row has:
  - Mono folio (`01`, `02`, …) and optional real publish date only if supplied.
  - Story title as H2 using `--text-title`, linked to `/writing/[slug]`.
  - A 1–2 line owner-approved excerpt (62–68ch maximum where practical).
  - Computed reading time (`{n} min read`) from the verified article text.
  - `Read story →` action with hover underline/arrow shift.
- **Row styling:** Hairline `#E5E5E5` separators, generous vertical padding (24–32px), no thumbnails, no stock art, no author avatars, no tag pills, no cards, no excerpt grids. A stretched row link or clearly linked title makes the full row accessible; the action text is part of the link name.
- **Navigation:** Links back to homepage via wordmark and to `/#writing` via the Writing nav/Index. Shared footer.

### Article page — `/writing/[slug]`

**Structure and hierarchy**

1. Shared sticky masthead.
2. Back link `← Writing` linking to `/writing`.
3. **Article header:** On desktop, a left meta rail (columns 1–3) shows `Writing / 01`, computed reading time, and publish date only if the owner supplies a real date. The right area contains the H1 article title at display scale (`--text-display`), followed by the owner-approved standfirst using `--text-lead`. Omit metadata that is not verified; never invent dates or reading stats.
4. **Body composition:** Meta rail (columns 1–3) may include a table of contents only when the article has three or more H2 sections. Prose sits in columns 4–10/11 with a maximum width of **68ch**, set at 19px / 1.7 line-height in Public Sans. Left-aligned, never justified.
5. **Article footer:** `Next story →` link when another verified story exists, plus a return link to `/writing`. No related-post cards.
6. Shared footer.

**Article typography and elements**

| Element            | Treatment                                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H2 section heading | Anybody 600, width 90, `clamp(1.875rem, 2.4vw, 2.25rem)` (30–36px), line-height 1.1, tracking −0.02em.                                                                                                        |
| H3 subsection      | Public Sans 600, 20–22px, line-height 1.3.                                                                                                                                                                    |
| Body paragraph     | Public Sans 400, 19px, line-height 1.7, max 68ch, spacing 1em–1.25em.                                                                                                                                         |
| Body links         | Inherit text with 1px underline; hover thickens to 2px; external links add ↗ and accessible "opens in a new tab" text.                                                                                        |
| Lists              | Native list semantics with comfortable spacing; no decorative icons.                                                                                                                                          |
| Inline code        | Geist Mono 400 at ~0.875em on `#F5F5F5` ground, zero radius.                                                                                                                                                  |
| Code blocks        | `#F5F5F5` ground, 1px `#E5E5E5` border, Geist Mono 14px / 1.65 line-height, zero radius, internal horizontal scrolling, no colored syntax theme; keyboard-focusable when scrollable with an accessible label. |
| Figures/diagrams   | May extend from columns 4–11; mono caption beneath; approved assets only; no decorative charts or invented data.                                                                                              |
| Blockquotes        | 2px `#111111` left rule, larger Public Sans text, no decorative quotation marks.                                                                                                                              |
| Tables             | Semantic table markup, hairline rules, mono tabular numerals; local horizontal scroll if needed on mobile.                                                                                                    |

**Restrictions**

- No drop caps, share buttons, comments, newsletter forms, reaction counters, reading progress bars, related-post card grids, colored callout boxes, or colored syntax highlighting. Monochrome only.
- No unverified personal narrative, invented dates, placeholder reading times, or fabricated technical claims. Reading time is computed from final verified text.
- Mobile: meta rail becomes a horizontal metadata line above the title or body; TOC collapses or sits above prose only if useful; code blocks scroll internally; prose remains readable at 320px and 200% zoom.

## 9. Video Resume

The Video Résumé is the single screening moment on the homepage, placed after Writing and before Contact. It presents a real, owner-recorded professional introduction under two minutes; it is never simulated.

### Presentation

- **Homepage section:** `09 / Video Résumé`; 8/4 split on desktop — player columns 1–8, right rail columns 9–12. Right rail contains the section label, a short owner-approved description, and the actual runtime (e.g., `1:42`) only after the file exists.
- **Frame:** 16:9 aspect ratio, 1px `#111111` border, zero radius, no shadow, no decorative overlay, no custom play button or fake chrome. Native `<video controls playsinline preload="metadata">` with no autoplay, no loop, and no muted autoplay.
- **Poster and playback:** Grayscale poster treatment (extract/poster from the actual video, neutral monochrome). Playback itself is natural color; do not apply a grayscale filter to the playing video. If no poster frame is prepared, rely on the native first frame without fabricating imagery.
- **Captions and transcript:** Include a WebVTT caption/subtitle track when available (and whenever speech is present for accessibility). A transcript is recommended and rendered as accessible prose if supplied. No fabricated captions.
- **Runtime and content:** Actual runtime displayed only from the verified file; must run under two minutes for FR-14. Description and any transcript copy require owner approval.

### Availability and responsive behavior

- **No placeholder state:** Before the final verified video exists, do not render an empty player, stock video, animated mockup, disabled button, or "coming soon" panel. Omit the section and keep FR-14 as a release blocker. Keep the section slot in the canonical order for when the asset arrives.
- **Mobile/tablet:** Player becomes full-width 16:9 above the stacked right-rail content. Native controls remain touch-friendly; no horizontal overflow; ensure the section remains readable in portrait and landscape.
- **Accessibility:** Give the video an accessible name derived from approved context; native controls are keyboard-operable; captions/transcript are associated correctly; no flashing content; playback is fully user-controlled.

## 10. Interaction and Motion

Motion is restrained, ink-only, and purposeful. The portfolio behaves like a well-set document: immediate feedback, quiet transitions, no theatrical motion.

### Motion tokens

| Token              | Value                        | Application                                                                                   |
| ------------------ | ---------------------------- | --------------------------------------------------------------------------------------------- |
| `--duration-press` | `120ms`                      | Button/press feedback; active shifts 1px down.                                                |
| `--duration-ui`    | `180ms`                      | Link underline draw/thicken, arrow shifts, nav state, Index overlay fade.                     |
| `--duration-media` | `240ms`                      | Project cover image scale inside crop.                                                        |
| `--duration-page`  | `140ms`                      | Optional CSS-only page-content opacity fade; content is visible by default and never blocked. |
| `--ease-editorial` | `cubic-bezier(0.2, 0, 0, 1)` | Natural ease-out across all motion; no overshoot, spring, or bounce.                          |

### Interaction conventions

- **Text links:** Always underlined (underline offset ~4px, 1px thickness); hover/focus thickens or draws to 2px; arrow shifts up to 3px. Internal continuation uses `→`; external links use `↗` plus accessible "opens in a new tab" text. Visited links remain monochrome and keep underline treatment.
- **Primary button:** Filled `#111111` with white label; hover ground `#333333`; active shifts 1px down over 120ms; visible focus ring; zero radius. No gradient, shadow, or glow.
- **Secondary button:** White ground with 1px `#111111` border and ink label; hover fills with `#F5F5F5`; active shifts 1px down; visible focus ring.
- **Navigation:** Active section marked by underline, weight 600, and `aria-current`, never color alone. The Index overlay fades over 180ms while locking scroll and managing focus. No sliding panel or staggered items.
- **Project/image hover:** Cover scales to 1.015 inside its crop over 240ms; title underline draws and arrow shifts. No lift, tilt, shadow, zoom-to-color, or parallax.
- **Disclosure/section anchors:** Native CSS smooth scrolling only under `prefers-reduced-motion: no-preference`; scroll-margin-top matches masthead height plus breathing room. JavaScript does not animate scroll.
- **Current-section tracking:** Updates active nav state without causing layout shift or moving focus.

### Prohibited motion

- Spring, bounce, elastic, or overshoot easing.
- Parallax, scroll-triggered reveal animations, scroll-jacking, pinned scroll sequences, or scroll progress counters.
- Animated counters/numbers, typewriter/text-cycling effects, marquees, auto-carousels, rotating text, or pulsing elements.
- Hover lift/tilt, magnetic buttons, custom cursors, flash transitions, or decorative loading shimmer.
- Animation libraries or icon/animation dependencies.

### Reduced motion

Under `prefers-reduced-motion: reduce`, remove all transforms, fades, smooth scrolling, and animated transitions; state changes become immediate and complete. No content may depend on motion to become visible or understandable. Hover-only information must never exist. Native video does not autoplay regardless of preference.

## 11. Responsive Design

The system is composed for six viewport bands, not merely scaled down from desktop. Reference widths for verification: 320, 360–430, 768, 834, 1024, 1280, 1440, and 1920px.

| Band                 | Width       | Grid and masthead                                                                    | Composition behavior                                                                                                                                                                                                                                                                                                                                                              |
| -------------------- | ----------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Small mobile         | 320–479px   | 4 columns, 16px gutter, 20px side padding; masthead 56px with wordmark + Index only. | Single-column stack. Hero: name (no indent), designation, portrait at three-quarter width aligned right (4:5), intro, actions. Section labels move above content. Skills become five stacked ledger rows. Education quiet band compresses. Experience ledger stacks. Project covers follow title/description. Article meta becomes a compact line; code blocks scroll internally. |
| Large mobile (`sm`)  | 480–767px   | Same 4-column rhythm; refined spacing/type scaling.                                  | Same structure as small mobile with more generous line lengths within measures. Hero portrait stays three-quarter width; action cluster wraps cleanly. Full-width 16:10 project covers.                                                                                                                                                                                           |
| Tablet (`md`)        | 768–1023px  | 8 columns, 20px gap, ~32px outer margin; masthead still wordmark + Index only.       | Hero name columns 1–5, portrait columns 6–8; intro/actions below with comfortable measure. Section splits compress to 3/5 or stack. Project spreads become full-width plates with text below or a 5/3 split where type remains comfortable. Detail page section rail moves above the body as a compact list.                                                                      |
| Laptop (`lg`)        | 1024–1279px | 12 columns, compact gutters/margins; full inline desktop nav appears.                | Hero portrait widens to four columns (9–12), name spans eight. Section splits use full asymmetric grid. Project spreads use Layout A/B/C with tighter offsets and reduced display scale. Detail-page sticky rail is active.                                                                                                                                                       |
| Desktop (`xl`)       | 1280–1439px | 12 columns, 24px gap, max 1440px container.                                          | Full asymmetric compositions: hero portrait columns 10–12, intro 1–6, actions 8–12; project spreads at full 7/5, 5/7 offset, and 6/6 scale.                                                                                                                                                                                                                                       |
| Wide desktop (`2xl`) | ≥1440px     | Container caps at 1440px including padding.                                          | Extra width becomes outer margin only. Never enlarge type, stretch grids, or add empty side columns.                                                                                                                                                                                                                                                                              |

### Cross-band requirements

- **200% browser zoom:** All content remains readable and operable at 200% zoom (equivalent to a ~320–400px CSS viewport depending on window size). No loss of content or function; no unintended horizontal page scrolling; code blocks/tables scroll only within their own containers; Index overlay scrolls internally; focus remains visible; touch targets stay ≥44px. Avoid fixed-height text containers and clipped overflow.
- **Touch targets:** Every interactive control — nav links, Index/Close, buttons, text links, footer links, project row actions, video controls — has a minimum 44×44px hit area, with adequate spacing to prevent accidental activation. Touch layouts never depend on hover.
- **No unintended horizontal overflow:** Display type must wrap or clamp within its grid columns. Verify long project titles, `React Native (Expo)`, `transactional integrity`, email addresses, and code blocks at 320px.
- **Readable content widths:** Intro ≤46ch, body 62–68ch, article ≤68ch. Never let prose stretch across the full 1440px grid.
- **Responsive images and media:** Use `next/image` with local optimized assets, explicit dimensions or fixed aspect-ratio frames, and `sizes` aligned to grid spans. Portrait 4:5; project covers 16:10; video 16:9. Reserve layout space to avoid CLS. Loading ground `#F5F5F5` with no shimmer. A failed project screenshot falls back to the typographic cover plate; the portrait has no substitute/placeholder.
- **Accessible mobile navigation:** The Index overlay serves as the mobile menu on all bands. It is keyboard-operable, Escape-closable, focus-trapped, scroll-locking, and returns focus to its labeled `Index` trigger. No conventional oversized hamburger drawer.
- **Orientation and short viewports:** Index overlay and long pages scroll within the viewport; video remains 16:9; nothing critical is clipped in landscape mobile.
- **Typography scaling:** Hero and section clamps must not cause overlap at intermediate widths. Use responsive wrapping and verified checks at 320, 390, 768, 1024, 1440, and 1920px.

## 12. Accessibility

Accessibility is a release requirement, not a polish pass. Target WCAG 2.2 AA across content, navigation, media, and responsive behavior.

### Semantic structure and headings

- Use real landmarks: `header`, `nav`, `main` (`id="main"`), `section` with `aria-labelledby`, `article` for projects and stories, `footer`.
- Exactly one H1 per page:
  - Homepage: hero name `Shahadat Himel` is H1; homepage section titles are H2; project and article preview titles are H3.
  - Project detail: project title is H1; body sections are H2; subsections H3.
  - Writing index: `Writing` is H1; story titles are H2.
  - Article: article title is H1; article sections are H2; subsections H3.
  - 404: clear H1 such as `404` context with plain explanation.
- DOM order matches reading order regardless of CSS grid placement (cards, hero, footer). Never reorder content visually in a way that breaks tab/reading sequence.
- Provide a skip link to `#main` as the first focusable element; visible on focus as white text on `#111111` ground, zero radius.
- Page language is `en`; headings are descriptive and not skipped for visual effect.

### Keyboard navigation and focus

- Every interactive element is a native link or button (or properly expressed control), operable by keyboard with a visible focus indicator. No keyboard traps.
- Global focus-visible style: `outline: 2px solid #111111; outline-offset: 3px` (≈18.9:1 against white). On ink fields/plates, use a 2px `#FFFFFF` focus ring with sufficient offset/contrast inside the dark surface. Never remove outlines without an equivalent, higher-contrast replacement.
- Focus states are never color-only and meet at least 3:1 non-text contrast. Focus rings remain visible on primary/secondary buttons, project cards, links, nav items, and Index controls.
- **Index overlay focus management:** On open, move focus into the dialog (Close control or first link); trap Tab/Shift+Tab within it; set background inert; lock body scroll without layout shift; Escape closes; activating a link closes the overlay before navigation; closing returns focus to the `Index` trigger; trigger exposes `aria-expanded` and `aria-controls`.
- Anchor navigation uses `scroll-padding-top`/`scroll-margin-top` so focused headings are not hidden under the sticky masthead. Smooth scrolling is disabled under reduced motion.
- Skip link and native video controls are reachable and visible on focus; no hover-only actions or hidden focus indicators.

### Accessible names and state

- Links use descriptive accessible names, not "click here". Repeated card actions include context, e.g. `Read case study: OpenCode Efficient Agent`.
- External links show a visible `↗` and include accessible "opens in a new tab" text. Internal forward links use `→`. Icon-only controls (such as the Index close mark) have an accessible label and 44px target.
- Current navigation/section state uses `aria-current` plus visual underline/weight, not color alone.
- Decorative folio numerals, hairlines, and typographic cover plates are `aria-hidden="true"` when equivalent text is present. No redundant or empty alt text.

### Image alt text and media

- **Portrait:** Alt text comes from the owner's factual description of the approved monochrome portrait (e.g., name and context, not "professional photo"). No stock/generated face; no placeholder frame.
- **Project screenshots:** Provide owner-supplied meaningful alt text describing what the verified screenshot shows. Decorative typographic cover plates are `aria-hidden`; the linked title supplies the accessible name.
- **Video:** Native `<video controls playsinline>` with no autoplay and no loop; accessible name tied to approved context; WebVTT captions/subtitles when available (required when speech needs them for accessibility); transcript recommended; grayscale poster only, natural-color playback; runtime text from the actual verified file. No fabricated video, fake poster, or pretend-ready state.
- **Icons/arrows:** Inline SVG arrows/close mark are `aria-hidden="true"` when adjacent text provides the name; stroke ~1.5px. No icon library or icon font.

### Contrast and color independence

- Use verified contrast pairs from Section 3: `#111111` 18.88:1, `#666666` 5.74:1 on white; `#111111` on `#F5F5F5` 17.32:1. `#888888` is restricted to large text (≥24px regular / ≥18.66px bold) or purely decorative marks — never essential normal-size text. `#E5E5E5` is for hairlines only; interactive boundaries and focus use `#111111` (or white on ink) to meet 3:1 non-text contrast.
- Never use color alone to indicate links, active state, errors, 404, or focus. Links are underlined; active items carry weight/rule/`aria-current`; errors use monochrome copy and rules, not red.
- Body text is `#111111`; secondary copy and essential labels use `#666666` or darker. No text over imagery except where contrast is verified and necessary; prefer text outside images.
- Selection uses white text on `#111111`; `color-scheme: light`; no dark-mode inversion.

### Reduced motion and other accessibility rules

- Respect `prefers-reduced-motion: reduce`: disable transforms, fades, smooth scroll, and animated transitions; content remains visible and functional without motion.
- Text remains readable at 200% zoom and at 320px CSS width; no loss of content/functionality and no horizontal page scroll (local code/table scroll allowed with focusable, labeled containers).
- Minimum meaningful text size is 12px; body copy is 17–19px depending on context; all touch targets ≥44px.
- Media never flashes or strobes; no auto-playing video or audio; playback is user-controlled.
- Forms are not present; if ever added, every control needs a persistent visible label, accessible name, error text, and focus handling — not part of current scope.

## 13. Responsive and Component Consistency

These are visual conventions for implementation, not a prescribed component library. Keep the component surface small and semantic; reuse only patterns that genuinely repeat (section headers, ledger rows, media frames, buttons/links, previews, navigation, footer).

### Section headers and editorial labels

| Element         | Convention                                                                                                                                           |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Section opening | Full-width 1px `#111111` rule at the top of each content section; heavy sections 128–160px vertical padding, quiet Education band 72–96px.           |
| Folio label     | `01 / Profile` through `10 / Contact` in Geist Mono 12px uppercase, 0.09em tracking, `#666666`; placed in the left rail or heading row consistently. |
| Section heading | H2 using `--text-display` (Anybody 750, wdth 84); left-aligned; `text-wrap: balance`; never uppercase or italic.                                     |
| Optional deck   | Public Sans lead or body-size copy in columns 9–12 or below heading; only approved copy; omit when absent.                                           |
| Label rails     | Asymmetric 3/9 or 4/8 splits; labels never centered; consistent top alignment with content.                                                          |

### Ledger rows

- 1px `#E5E5E5` separators; no outer boxes, rounded corners, or shadows.
- Desktop columns align consistently: mono index / category label / values. Mobile stacks label above value; lists wrap within their column.
- Numeric data and indices use Geist Mono with tabular numerals. Non-interactive rows have no hover styles. Interactive ledger rows are ≥44px tall and receive underline/focus feedback.
- Skills use wrapped comma-separated text at 18–20px; no pills, logos, meters, or proficiency labels.
- Experience responsibilities use numbered rows (`01`, `02`, `03`) with consistent vertical padding.

### Buttons and links

| Variant          | Default                                                                                                       | Hover                                                     | Active                            | Focus                                                                           | Constraints                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Primary button   | `#111111` ground, `#FFFFFF` label, Public Sans 600 14px, 44–48px tall, ~20px horizontal padding, zero radius. | Ground `#333333`.                                         | Shift 1px down; 120ms.            | 2px `#111111` outline with 3px offset on white; white ring inside ink surfaces. | Solid `#111111` ground, no gradients/shadows; used for `View Résumé ↗`.                                 |
| Secondary button | White ground, 1px `#111111` border, ink label, same sizing.                                                   | Ground `#F5F5F5`.                                         | Shift 1px down; 120ms.            | Same visible focus ring.                                                        | Used for `Download PDF ↓`; no fill color beyond monochrome.                                             |
| Text/arrow link  | Inline underlined text, 1px underline at ~4px offset; arrow `→` internal or `↗` external.                     | Underline thickens/draws to 2px; arrow shifts 3px; 180ms. | Immediate press state; no bounce. | Visible focus ring with offset.                                                 | Body links inherited ink; secondary nav links may use `#666666` at rest, `#111111` on hover/focus.      |
| Disabled         | `#888888` label and `#E5E5E5` border or subtle ground, no pointer.                                            | None.                                                     | None.                             | Not focusable.                                                                  | Use only for genuine disabled controls; hidden/gated actions are preferred when content is unpublished. |

- Minimum 44×44px target area for all links and buttons, including text links in dense metadata.
- No pill buttons, rounded rectangles, icon-only filled tiles, or color-only states.
- Inline arrows are 1.5px-stroke SVGs; use `↗` for external/new-tab links with accessible "opens in a new tab" wording and `→` for internal continuation.
- Link hover/focus behavior is always paired with the visible underline so hover-only information never exists.

### Project previews

- Use the three case-spread layouts in Section 7; no card shell, equal card grid, or stacked rounded boxes.
- Consistent content: folio (`Work / 01`), H3 title, verified short description, verified plain-text stack line, `Repository ↗`, `Read case study →`, cover plate/screenshot with caption rule.
- Stretched title/`Read case study` link plus a separate layered repository link; DOM order title → description → cover → stack → actions.
- Hover/focus: underline draw, 3px arrow shift, 1.015 cover scale within crop (240ms). No lift, tilt, shadow, or grayscale-to-color transition.
- Media frames: 16:10, zero radius, 1px `#111111` border. Missing screenshot falls back to typographic plate; never fabricate app UI.

### Article previews

- Full-width editorial rows with mono folio, title (H3 on homepage, H2 on `/writing`), approved excerpt, computed read time, real publish date only if supplied, and `Read story →`.
- 1px `#E5E5E5` row separators, generous vertical padding, no thumbnails, no cards, no tag pills, no author avatars.
- Whole-row/title link has clear accessible name; action text part of the link; ≥44px targets.

### Dividers, metadata, and media frames

- **Strong rule:** 1px `#111111` at section starts and footer top. **Quiet rule:** 1px `#E5E5E5` for ledger rows, article rows, group separators. No double rules, no decorative vertical rules except metadata/content separation.
- **Metadata:** Geist Mono 13px 400, `#666666` for essential metadata; tabular numerals; label/value pairs align in ledger columns; dates only when verified; reading time computed; captions 13px mono.
- **Muted usage:** `#888888` only for large display numerals or decorative marks, never small metadata.
- **Media frames:** portrait 4:5 with 1px `#111111` frame and mono caption `Fig. 01 — Shahadat Himel`; project covers 16:10 with 1px `#111111` border; video 16:9 with 1px `#111111` border. Zero radius, no shadows, grayscale imagery (natural-color video playback only), loading ground `#F5F5F5` with no shimmer.
- **Missing media:** project screenshot → typographic plate; portrait → no placeholder (release blocked); video → section absent; résumé → actions absent; project data required by brief → project unpublished.

### Navigation and footer consistency

- Header and footer appear on every page. Desktop masthead links and mobile Index follow Section 5 exactly; active route/section uses underline + weight + `aria-current`.
- Back links on internal pages: `← Selected Work` → `/#work` on project pages; `← Writing` → `/writing` on article pages; writing index links to `/#writing`.
- Footer structure stays identical across pages: identity left, primary nav + Index center, contact/back-to-top right, copyright/colophon bottom. No page-specific footer variants.
- All components use tokens from Sections 2–4 and 10; no new palette colors, font families, radii, or shadows.

## 14. Publication Rules

Content eligibility follows `CONTENT.md` status labels and `PORTFOLIO_BRIEF.md` accuracy rules. Status labels are internal editorial markers and never render in the public UI.

| `CONTENT.md` label         | Implementation and rendering rule                                                                                                                                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `VERIFIED`                 | Publishable as fact after required live link/asset checks. Use only exact verified wording.                                                                                                                              |
| `DRAFT`                    | Never publish unless the owner approves it and `CONTENT.md` records that approval. Do not fill layout with unapproved draft copy.                                                                                        |
| `OWNER INPUT REQUIRED`     | Never infer, guess, or replace with generic filler. If the field is required, it blocks publication; if optional, omit it cleanly.                                                                                       |
| `RESUME-REPORTED`          | Not publishable as a current fact until independently reverified. Always paired with `VERIFY BEFORE PUBLISHING`.                                                                                                         |
| `VERIFY BEFORE PUBLISHING` | Must be checked before release: external URLs, Marketplace identifiers, usage figures, package links, Node.js support claim, and other volatile facts. Record verification source/date in `CONTENT.md` before upgrading. |

### Mandatory publication gates

- **Verified content only:** Every published claim traces to verified owner-supplied material. Do not invent metrics, project functionality, technical choices, challenges, outcomes, dates, clients, beliefs, personal stories, or testimonials.
- **No fabricated metrics:** Resume-reported usage figures (`159,000+` combined installs, `69,000+`, `89,000+`, `993` downloads) are `RESUME-REPORTED` + `VERIFY BEFORE PUBLISHING`. Default: omit them. If independently reverified and the owner approves inclusion, the only permitted treatment is at most one mono ledger line on the relevant project detail page. Never use them in the hero, homepage statistics, counters, badges, or charts.
- **No draft personal copy without approval:** Hero intro, professional summary, About copy, Engineering Philosophy statement/themes, project detailed overviews, and story ideas require owner approval before publication. If only verified facts are available, render only those facts; never present draft copy as approved.
- **No fabricated project screenshots:** Use only approved actual grayscale screenshots with owner-supplied alt text. Otherwise render the verified-text typographic cover plate. Never fake application UI, browser chrome, dashboards, or terminals.
- **No fabricated or premature media:** Portrait, résumé PDF, video résumé, and project screenshots must exist at recorded paths in the repository before any reference is built. No stock/generated portrait, fake video, placeholder PDF, or disabled controls. Résumé view and download actions expose the same verified file once available; video section renders only with the real under-two-minute file; portrait has no placeholder and blocks FR-02 until supplied.
- **Writing gate:** Homepage Writing section, Writing nav link, `/writing`, and `/writing/[slug]` routes remain absent until at least two genuine owner-verified stories exist (FR-11). Draft story ideas and unverified narratives are never published. No placeholder dates; dates render only when the owner supplies real publication dates. Reading time is computed from verified text.
- **Project publication gate:** Per `PORTFOLIO_BRIEF.md` §5, a published project requires verified name, concise summary, verified technology stack, repository link, archive/detail card, and `/work/[slug]` containing overview, technology stack, functionality, development challenges, and improvements/future possibilities (plus repository link; live demo only where verified). Engineering decisions and outcomes are additional `CONTENT.md` fields rendered only when verified. All current projects lack approved overviews and verified stacks/challenges/future fields in `CONTENT.md`; they remain unpublished until owner supplies/approves required content. Release floor is at least two complete projects; target is all four in `CONTENT.md` order.
- **Optional metadata omission:** Optional project metadata (verified live demo, approved screenshot, extra distribution link after verification, conditional engineering decisions/outcomes) may be omitted when missing. Never render empty sections, "TBD", "coming soon", disabled controls, placeholder cards, or internal status labels. **Required assignment content must be completed before final submission** — a required field cannot be omitted to appear complete.
- **Contacts:** Publish only verified email `dev.himel.0@gmail.com`, GitHub, and LinkedIn (after live link checks). No contact form, phone number, or WhatsApp unless explicitly supplied and approved. All external links verified before release.
- **Marketplace identifiers:** Official VS Code Marketplace identifiers and URLs for Remove Console Log and Web Dev Extension Pack must be verified from package manifests before any Marketplace link is published. Never guess identifiers.
- **Employment and education:** Never infer employment dates, tenure, current status, education completion, graduation date, degree, GPA, or coursework. Education uses the exact verified wording. Experience uses only the three verified responsibility statements.
- **404 and error states:** Editorial monochrome 404 with oversized `404`, plain explanation, and links home + Index; no red/alert color. Invalid/unpublished slugs return 404.
- **Loading/empty states:** Static site, no public skeletons, spinners, placeholder cards, or "coming soon" modules. Missing required content blocks release; missing optional content is omitted. Image loading ground `#F5F5F5` with no shimmer; failed project screenshot falls back to typographic plate; portrait has no fallback.

### Current content gaps (from `CONTENT.md`)

- Hero introduction, Professional Summary, About Me, Engineering Philosophy, and all project detailed overviews are `DRAFT`.
- Portrait, résumé PDF, video résumé, and project screenshots are not yet copied into the repository; phone/WhatsApp are not supplied and must not be published.
- All four projects have `OWNER INPUT REQUIRED` for actual development challenges, engineering decisions, outcomes (except reported metrics), future improvements, and screenshot availability; technology stacks are missing for OpenCode Efficient Agent and Remove Console Log; dev-xcg's Node.js 20+ claim is `RESUME-REPORTED`; official Marketplace IDs are unrecorded; all external links need publishing checks.
- No genuine verified blog stories exist yet; only `DRAFT` story ideas.
- Current `PORTFOLIO_BRIEF.md` release floor of two complete verified projects is blocked until required project fields are supplied and approved. Usage figures are default-omitted pending reverification and an owner inclusion decision. Engineering decisions and Outcomes remain `OWNER INPUT REQUIRED`; they render as additional sections only when verified and must be completed before final submission wherever the assignment's project-content checklist requires them. Never publish them without verified content.

## 15. Implementation Guidance

This is design-system direction for the existing scaffold, not an implementation. It uses **Next.js App Router (Next.js 16), React 19, TypeScript, and Tailwind CSS v4**, following `AGENTS.md` and consulting the installed guides in `node_modules/next/dist/docs/` before framework code is written. Do not add dependencies, UI kits, animation libraries, icon packages, backends, CMS, authentication, databases, analytics, or dark mode.

### Route plan

| Route             | Role                                                        | Implementation guidance                                                                                    |
| ----------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `/`               | Homepage edition with the ten numbered sections and footer. | Static Server Component; content rendered from verified local records.                                     |
| `/work/[slug]`    | Project case file for published projects.                   | Static params only from projects that pass publication gates; unknown/unpublished slugs call `notFound()`. |
| `/writing`        | Writing index for verified stories.                         | Only generated/linked when at least two verified stories exist; otherwise absent.                          |
| `/writing/[slug]` | Verified story article.                                     | Static params from verified stories; unknown/unpublished slugs return 404.                                 |
| Styled 404        | Editorial monochrome not-found page.                        | Oversized `404`, plain copy, links home and Index.                                                         |

- Add only the routes required by scope. No separate `/work` archive (homepage Selected Work is the listing), no contact form endpoint, no API routes, no CMS routes.
- Generate page metadata per route from verified content only. `sitemap` and `robots` include only published routes; do not advertise gated or unpublished pages.

### Token setup in the existing scaffold

Define tokens once as CSS custom properties in `src/app/globals.css` and map them into Tailwind v4 through `@theme inline` (the scaffold already uses this pattern). Replace the scaffold's default Geist/Arial theme, dark-mode media query, and `--background`/`--foreground` values.

- **Color:** map tokens `--color-paper`, `--color-ink`, `--color-ink-secondary`, `--color-ink-muted`, `--color-rule`, `--color-surface-subtle`, `--color-ink-inverse`, `--color-ink-hover`, `--color-focus` into Tailwind color utilities. Do not use raw hex values in components.
- **Fonts:** expose `--font-display` (Anybody), `--font-sans` (Public Sans), `--font-mono` (Geist Mono) and map them to Tailwind `font-display`, `font-sans`, `font-mono`. Load via `next/font/google` variable fonts in `app/layout.tsx` with Latin subset, `display: swap`, and Anybody's width axis available. Remove the old Geist Sans font; Geist Mono remains.
- **Type scale:** define the Section 2 scale as theme variables/utilities (including line heights, weights, tracking, and measures) so components never hand-roll sizes. Use unitless line heights and `rem`/`clamp()`.
- **Breakpoints:** define `--breakpoint-sm` 480px, `--breakpoint-md` 768px, `--breakpoint-lg` 1024px, `--breakpoint-xl` 1280px, `--breakpoint-2xl` 1440px in `@theme`. Use `md`/`lg`/`xl` canonical behavior.
- **Layout tokens:** `--container-max: 1440px`; `--page-padding: clamp(20px, 4.2vw, 64px)`; grid gaps 24/20/16px; spacing scale `4–160px`.
- **Motion tokens:** `--duration-press: 120ms`; `--duration-ui: 180ms`; `--duration-media: 240ms`; `--ease-editorial: cubic-bezier(0.2, 0, 0, 1)`. Add a global `prefers-reduced-motion: reduce` rule that removes transforms/fades/smooth scrolling.
- **Base styles:** `html { color-scheme: light; scroll-behavior: smooth; scroll-padding-top: ... }` only under `prefers-reduced-motion: no-preference`; body background `var(--color-paper)`, color `var(--color-ink)`, font Public Sans; `::selection` uses ink ground and white text; `:focus-visible` uses the global ring; zero border radius baseline where appropriate. Remove `.dark`/`prefers-color-scheme: dark` behavior.
- **CSS-only where possible:** use CSS Grid utilities and token classes; avoid a design-system package or large component abstraction. Inline 1.5px SVG arrows/close mark; no icon dependency.

### Content architecture and publication gating

- Create a **single typed local content module** (e.g., under `src/content/`) that mirrors verified and approved entries from `CONTENT.md`. Do not duplicate copy across JSX, metadata, and navigation. `CONTENT.md` remains the editorial source of truth; update the typed record only when content is verified/approved and links/assets exist.
- Model records with explicit types and publishability guards: project records include required verified fields plus optional verified fields; story records include verified narrative + optional real date; media/contact records reflect actual assets. Render only records that pass gates.
- Keep required-field enforcement close to data, not layout. If a required field is missing, the project/story/section is excluded from listings, navigation/Index, static params, and sitemap rather than rendered as a placeholder. Optional fields (verified demo, screenshot, conditional sections) are omitted cleanly when missing.
- Do not encode claims from project names, repository URLs, or assumptions. Do not hardcode status labels, "coming soon", "draft", or "TBD" in public markup. Status labels belong in `CONTENT.md`, not UI.
- Keep route generation deterministic: `generateStaticParams` uses only publishable projects/stories; detail pages call `notFound()` for anything else. Metadata comes from verified title/summary only.

### Rendering and client boundaries

- **Server Components by default.** Only interactive islands needed: sticky header's current-section tracking and the Index dialog (focus trap, Escape, scroll lock, `aria-expanded`). Everything else — hero, ledgers, projects, article prose, footer, video markup — is server-rendered.
- No client-side data fetching, no state library, no animation library. Native `<video>` provides controls; CSS provides hover/focus/transition behavior; optional current-section anchor state is an enhancement.
- Use semantic HTML elements first; add ARIA only where native semantics do not express dialog/current state (`role="dialog"`, `aria-modal`, `aria-labelledby`, `aria-expanded`, `aria-controls`, `aria-current`).
- Ensure page content is readable and navigable without client JavaScript; avoid rendering critical content only after hydration.

### Images, fonts, and media

- Use `next/image` for the local portrait, project screenshots, and any approved article figures. Prefer local imported assets in `public/` or `src/` with recorded paths; provide explicit dimensions or aspect-ratio frames (`4:5`, `16:10`, `16:9`), descriptive alt text, and `sizes` matching grid spans. Priority only for the hero portrait when it exists; lazy-load below-fold media.
- Preserve aspect ratios and reserved space to prevent CLS. Loading ground `#F5F5F5`, no shimmer. Do not use remote image hosts or unapproved stock assets.
- Video uses a local optimized file with poster from the actual recording, `controls`, `playsinline`, `preload="metadata"`, no autoplay/loop; WebVTT track when available; runtime text from the verified file.
- `next/font` self-hosts fonts at build; verify font variables are applied to `html`/`body` and that fallback metrics limit layout shift. Avoid external font requests.

### Editorial layout implementation notes

- Use CSS Grid (Tailwind `grid` + `col-span-*`) for 12/8/4-column compositions; express asymmetric splits (3/9, 4/8, hero 8/3, project 7/5, 5/7, 6/6) directly and collapse to a single column below `lg` for project spreads and below `md` where appropriate.
- Keep DOM order semantic (title → description → cover → stack → actions; footer groups; article rail before prose) and use grid placement only for visual position.
- Use `aspect-[16/10]`, `aspect-[4/5]`, and `aspect-video`-style frames (or equivalent tokenized values), zero radius, 1px borders, overflow clipping for cover scale only.
- Sticky masthead and sticky detail-page rail need scroll offsets matching header height plus spacing; ensure focused anchors aren't obscured.
- Use CSS `text-wrap: balance` for headings and `text-wrap: pretty` for paragraphs where supported; keep fallback wrapping clean.
- Avoid arbitrary spacing/colors outside tokens; prefer a small set of reusable primitives for SectionHeader, Ledger, MediaFrame, Button/Link, and Preview rows only where repetition justifies it.

### Verification checklist

Before considering implementation complete:

- **Content:** audit every rendered claim against `CONTENT.md` statuses; no draft copy, placeholder, invented metric, unverified link, guessed Marketplace ID, or internal status label appears.
- **Build quality:** production build, lint, and type checks pass without errors; no unused dependencies or new packages.
- **Responsive:** verify 320, 390, 768, 1024, 1280, 1440, 1920px and 200% zoom; no unintended horizontal overflow; no clipped display type; touch targets ≥44px; Reading measures respected.
- **Accessibility:** keyboard-only path through header, Index (open, trap, Escape, link close, focus return), anchor navigation, project/article links, video controls, footer; visible focus everywhere; headings/landmarks/alt text/contrast pass; reduced-motion mode removes motion; captions/transcript available when real video exists.
- **Navigation and routes:** all available homepage sections and internal pages reachable from masthead/Index/footer/back links; unavailable gated modules absent rather than broken; 404 works; active states and `aria-current` correct.
- **Media and external links:** portrait, résumé view/download (same file), project screenshots/plates, video playback (<2 minutes), GitHub/LinkedIn/email links, npm/package links, and Marketplace links verified on the live deployment.
- **Deployment:** production build deployed to Vercel with verified public URL; re-check all routes, assets, downloads, and video on the live site.

## Governing Note

Where this document and a future implementation differ, update the implementation to this design system or update this document first with explicit rationale. Never relax monochrome, typography, accessibility, responsive, or publication gates silently. Never use design pressure to justify inventing content.

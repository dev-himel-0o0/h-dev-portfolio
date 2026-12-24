# Content Source of Truth — Shahadat Himel

This document is the central record for personal, professional, project, blog, and media content displayed on the portfolio. It works within the scope defined in `PORTFOLIO_BRIEF.md` and follows the identity and visual direction in `PRODUCT.md`.

- `PRODUCT.md` — authoritative for product identity and visual direction.
- `PORTFOLIO_BRIEF.md` — authoritative for scope, functional requirements, and acceptance criteria.
- `AGENTS.md` — authoritative for framework working instructions.
- `CONTENT.md` — authoritative for content records and copy status. Never upgrade a status without verification or owner approval.

**At a glance**

- **Ready as verified facts:** identity, contact values, skills, experience, education, Engineering Focus, and specifically marked project facts.
- **Proposed copy (`DRAFT`):** hero introduction, professional summary, project overviews, About Me copy, Engineering Philosophy, and blog story concepts.
- **Needs verification:** usage figures, external links, and Marketplace identifiers.
- **Missing owner content:** personal history, project challenges/decisions/outcomes/future plans, screenshots, video résumé, and other unsupplied details.

## 1. Professional Identity

| Field                   | Value                                      | Status                                             |
| ----------------------- | ------------------------------------------ | -------------------------------------------------- |
| Name                    | Shahadat Himel                             | `VERIFIED`                                         |
| Designation             | Full-Stack Software Engineer               | `VERIFIED`                                         |
| Location                | Bangladesh                                 | `VERIFIED`                                         |
| Email                   | dev.himel.0@gmail.com                      | `VERIFIED`                                         |
| GitHub                  | https://github.com/dev-himel-0o0           | `VERIFIED`; link check: `VERIFY BEFORE PUBLISHING` |
| LinkedIn                | https://www.linkedin.com/in/dev-himel      | `VERIFIED`; link check: `VERIFY BEFORE PUBLISHING` |
| Professional experience | 4+ years, as stated in the supplied résumé | `VERIFIED`                                         |

### Proposed hero introduction — `DRAFT`

Owner approval required before publication.

> I'm Shahadat Himel, a Full-Stack Software Engineer based in Bangladesh with 4+ years of professional experience. I have built and maintained customer-facing web products and internal enterprise platforms, including work on the Cartup e-commerce platform at TechnoNext. I also build developer tools and open-source projects.

## 2. Professional Summary

**Status:** `DRAFT` — synthesized from the résumé summary points supplied for this task; not asserted as a verbatim quotation. Owner approval required.

> Full-Stack Software Engineer with 4+ years of professional experience building customer-facing web products and internal enterprise platforms. Has contributed to Cartup at TechnoNext and builds developer tools and open-source projects. The supplied résumé reports 159,000+ combined VS Code Marketplace installs and 993 npm downloads for the TypeScript CLI.

| Metric                                         | Status                                        |
| ---------------------------------------------- | --------------------------------------------- |
| 4+ years of professional experience            | `VERIFIED` — stated in the supplied résumé    |
| 159,000+ combined VS Code Marketplace installs | `RESUME-REPORTED`; `VERIFY BEFORE PUBLISHING` |
| 993 npm downloads for the TypeScript CLI       | `RESUME-REPORTED`; `VERIFY BEFORE PUBLISHING` |

- Do not present either usage figure as a current live count until reverified.
- Record the verification source and date when confirmed; only then may the figures be treated as `VERIFIED`.

## 3. Technical Skills

**Status:** `VERIFIED` for the categories and entries below. No proficiency levels, percentages, or years-by-skill may be added.

| Category       | Skills                                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Frontend       | TypeScript, JavaScript, React, Next.js, Angular, Redux Toolkit, Tailwind CSS, React Native (Expo)                                                |
| Backend & APIs | Node.js, Express.js, NestJS, REST APIs, GraphQL, OpenAPI                                                                                         |
| Databases      | PostgreSQL, Neon, Prisma ORM, MongoDB, Mongoose, Redis                                                                                           |
| Engineering    | Zod, runtime validation, modular architecture, state management, transactional integrity, database indexing, query optimization, Core Web Vitals |
| AI & Platform  | LLM workflows, agent orchestration, RAG, tool calling, MCP, Docker, GitHub Actions, AWS, Linux                                                   |

## 4. Professional Experience

**TechnoNext | Software Engineer** — `VERIFIED`

**Product:** Cartup e-commerce platform.

**Responsibilities — `VERIFIED`:**

- Built and maintained customer-facing features for the Cartup e-commerce platform.
- Developed and maintained operational dashboards for Admin, Sellers, Logistics, and Accounting teams.
- Contributed to frontend architecture and production application development, with an emphasis on maintainability and scalable product delivery.

**Gaps and constraints:**

- Employment dates: `OWNER INPUT REQUIRED`. Do not infer, estimate, or imply dates or current employment status.
- Overall professional experience is 4+ years as stated in the résumé; this does not establish tenure at TechnoNext.
- Do not add responsibilities, titles, clients, or outcomes beyond the supplied text.

## 5. Education

`VERIFIED`

**University of Asia Pacific**

> Undergraduate studies in Computer Science & Engineering.

Use this wording exactly. Do not add completion status, graduation date, degree title, GPA, or coursework.

## 6. Engineering Focus

`VERIFIED` — use verbatim:

> Focused on modular service boundaries, runtime validation with Zod, API contracts and OpenAPI, predictable state management, transactional integrity, database performance, and Core Web Vitals. Currently exploring practical AI product workflows with structured LLM outputs, RAG, tool calling, MCP, and streaming interfaces.

## 7. Featured Projects

All four projects are in scope. Minimum release floor is two complete projects; target is all four, each with a card and a dedicated detail page. Project facts below are `VERIFIED` unless marked otherwise. Detailed overviews are `DRAFT` and use only confirmed facts. Missing detail fields are tracked in Section 8.

### 7.1 OpenCode Efficient Agent

- **Title:** OpenCode Efficient Agent — `VERIFIED`
- **GitHub:** https://github.com/dev-himel-0o0/opencode-efficient-agent — link check: `VERIFY BEFORE PUBLISHING`
- **Package:** https://www.npmjs.com/package/opencode-efficient-agent — link check: `VERIFY BEFORE PUBLISHING`

**Short description — `VERIFIED`:**

> An OpenCode plugin that analyzes prompts and selects an appropriate verified free model and reasoning variant based on task requirements.

**Detailed overview — `DRAFT`:**

> OpenCode Efficient Agent is an OpenCode plugin that analyzes prompts to select an appropriate verified free model and reasoning variant for the task. It adds an Efficient primary agent, profiles task type and complexity, filters eligible models using verified zero-cost pricing, considers tool and vision capabilities, and avoids silently falling back to paid models.

**Confirmed functionality — `VERIFIED`:**

- Adds an Efficient primary agent.
- Profiles task type and complexity.
- Filters eligible models using verified zero-cost pricing.
- Considers tool and vision capabilities.
- Avoids silently falling back to paid models.

**Outcome metrics:** none supplied — `OWNER INPUT REQUIRED`.

### 7.2 Remove Console Log

- **Title:** Remove Console Log — `VERIFIED`
- **GitHub:** https://github.com/dev-himel-0o0/remove-console-log — link check: `VERIFY BEFORE PUBLISHING`
- **Official Marketplace identifier/page:** not yet recorded — `VERIFY BEFORE PUBLISHING`. Verify the official extension identifier from its package manifest before using any Marketplace link.

**Short description — `VERIFIED`:**

> A syntax-aware VS Code extension for removing console.log calls from the active file.

**Detailed overview — `DRAFT`:**

> Remove Console Log is a syntax-aware VS Code extension for removing `console.log` calls from the active file. It supports JavaScript, TypeScript, JSX, and TSX; handles nested and multiline calls; applies edits through VS Code's `WorkspaceEdit` API; supports undo; and preserves non-code text.

**Confirmed functionality — `VERIFIED`:**

- JavaScript, TypeScript, JSX, and TSX support.
- Handles nested and multiline calls.
- Uses VS Code `WorkspaceEdit`.
- Supports undo.
- Preserves non-code text.

**Résumé-reported installs:** 69,000+ — `RESUME-REPORTED`; `VERIFY BEFORE PUBLISHING`.

### 7.3 Web Dev Extension Pack

- **Title:** Web Dev Extension Pack — `VERIFIED`
- **GitHub:** https://github.com/dev-himel-0o0/vscode-web-dev-extension-pack — link check: `VERIFY BEFORE PUBLISHING`
- **Official Marketplace identifier/page:** not yet recorded — `VERIFY BEFORE PUBLISHING`. Verify the official extension identifier from its extension manifest before using any Marketplace link.

**Short description — `VERIFIED`:**

> A curated VS Code extension pack containing 23 extensions for modern web development.

**Detailed overview — `DRAFT`:**

> Web Dev Extension Pack is a curated VS Code extension pack containing 23 extensions for modern web development. It provides a one-install setup for HTML, CSS, JavaScript, TypeScript, React, and Tailwind tooling, alongside Git, linting, formatting, and developer productivity tools. The pack itself contains no runtime implementation code or npm dependencies.

**Confirmed functionality — `VERIFIED`:**

- One-install extension pack.
- HTML, CSS, JavaScript, TypeScript, React, and Tailwind tooling.
- Git, linting, formatting, and developer productivity tools.
- No runtime implementation code or npm dependencies in the pack itself.

**Résumé-reported installs:** 89,000+ — `RESUME-REPORTED`; `VERIFY BEFORE PUBLISHING`.

**Extension list:** not supplied — `OWNER INPUT REQUIRED` if the 23 extensions are to be named.

### 7.4 dev-xcg

- **Title:** dev-xcg — `VERIFIED`
- **GitHub:** https://github.com/dev-himel-0o0/dev-xcg — link check: `VERIFY BEFORE PUBLISHING`
- **Package:** https://www.npmjs.com/package/dev-xcg — link check: `VERIFY BEFORE PUBLISHING`

**Short description — `VERIFIED`:**

> A lightweight TypeScript CLI for scaffolding Express.js CRUD modules.

**Detailed overview — `DRAFT`:**

> dev-xcg is a lightweight TypeScript CLI for scaffolding Express.js CRUD modules. It generates interface, controller, service, repository, and route files; validates resource names; avoids overwriting existing files; supports Node.js 20+ according to the supplied résumé; and is MIT licensed.

**Confirmed functionality — `VERIFIED` unless marked otherwise:**

- Generates interface, controller, service, repository, and route files.
- Validates resource names.
- Avoids overwriting existing files.
- Supports Node.js 20+ according to the supplied résumé — `RESUME-REPORTED`; `VERIFY BEFORE PUBLISHING`.
- MIT licensed.

**Résumé-reported downloads:** 993 — `RESUME-REPORTED`; `VERIFY BEFORE PUBLISHING`.

## 8. Project Detail Content Fields

The matrix records what exists for each project. Missing fields must not be filled by inference.

| Field                                  | OpenCode Efficient Agent                                                                                      | Remove Console Log                                                                                                                                                                                          | Web Dev Extension Pack                                                                                                                                                                                        | dev-xcg                                                                                                                                            |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Title**                              | `VERIFIED` (§7.1)                                                                                             | `VERIFIED` (§7.2)                                                                                                                                                                                           | `VERIFIED` (§7.3)                                                                                                                                                                                             | `VERIFIED` (§7.4)                                                                                                                                  |
| **Short description**                  | `VERIFIED` (§7.1)                                                                                             | `VERIFIED` (§7.2)                                                                                                                                                                                           | `VERIFIED` (§7.3)                                                                                                                                                                                             | `VERIFIED` (§7.4)                                                                                                                                  |
| **Detailed overview**                  | `DRAFT` (§7.1)                                                                                                | `DRAFT` (§7.2)                                                                                                                                                                                              | `DRAFT` (§7.3)                                                                                                                                                                                                | `DRAFT` (§7.4)                                                                                                                                     |
| **Technology stack**                   | `OWNER INPUT REQUIRED`                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                                                                                      | Pack format and no runtime code or npm dependencies in the pack itself: `VERIFIED`. Extension list: `OWNER INPUT REQUIRED` if displayed.                                                                      | TypeScript CLI and Express.js: `VERIFIED`. Node.js 20+: `RESUME-REPORTED`, `VERIFY BEFORE PUBLISHING`. Other dependencies: `OWNER INPUT REQUIRED`. |
| **Confirmed functionality**            | `VERIFIED` (§7.1)                                                                                             | `VERIFIED` (§7.2)                                                                                                                                                                                           | `VERIFIED` (§7.3)                                                                                                                                                                                             | `VERIFIED` (§7.4), except the Node.js claim flagged in §7.4                                                                                        |
| **Actual development challenges**      | `OWNER INPUT REQUIRED`                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                                                                                      | `OWNER INPUT REQUIRED`                                                                                                                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                             |
| **Engineering decisions**              | `OWNER INPUT REQUIRED`                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                                                                                      | `OWNER INPUT REQUIRED`                                                                                                                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                             |
| **Outcomes**                           | `OWNER INPUT REQUIRED` — none supplied                                                                        | 69,000+ installs: `RESUME-REPORTED`, `VERIFY BEFORE PUBLISHING`. Other outcomes: `OWNER INPUT REQUIRED`.                                                                                                    | 89,000+ installs: `RESUME-REPORTED`, `VERIFY BEFORE PUBLISHING`. Other outcomes: `OWNER INPUT REQUIRED`.                                                                                                      | 993 downloads: `RESUME-REPORTED`, `VERIFY BEFORE PUBLISHING`. Other outcomes: `OWNER INPUT REQUIRED`.                                              |
| **Potential future improvements**      | `OWNER INPUT REQUIRED`                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                                                                                      | `OWNER INPUT REQUIRED`                                                                                                                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                             |
| **GitHub link**                        | Supplied — `VERIFY BEFORE PUBLISHING`                                                                         | Supplied — `VERIFY BEFORE PUBLISHING`                                                                                                                                                                       | Supplied — `VERIFY BEFORE PUBLISHING`                                                                                                                                                                         | Supplied — `VERIFY BEFORE PUBLISHING`                                                                                                              |
| **Live demo or official distribution** | GitHub and npm package supplied (`VERIFY BEFORE PUBLISHING`). Live demo availability: `OWNER INPUT REQUIRED`. | Official VS Code Marketplace listing not yet recorded: `VERIFY BEFORE PUBLISHING`; verify the extension identifier from the package manifest first. Live demo status: `OWNER INPUT REQUIRED` if applicable. | Official VS Code Marketplace listing not yet recorded: `VERIFY BEFORE PUBLISHING`; verify the extension identifier from the extension manifest first. Live demo status: `OWNER INPUT REQUIRED` if applicable. | GitHub and npm package supplied (`VERIFY BEFORE PUBLISHING`). Live demo availability: `OWNER INPUT REQUIRED`.                                      |
| **Screenshot / asset availability**    | `OWNER INPUT REQUIRED`                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                                                                                      | `OWNER INPUT REQUIRED`                                                                                                                                                                                        | `OWNER INPUT REQUIRED`                                                                                                                             |

Rules for these fields:

- Do not invent development challenges, engineering decisions, future commitments, or results.
- Future improvements require owner approval and must not be presented as committed plans.
- If no live demo exists, record owner confirmation and omit the live-demo action on the site.
- Do not claim lifetime download or install counts as current before reverification.

## 9. About Me

**Status:** Proposed outline and sample copy are `DRAFT`. Personal journey details, hobbies, and unconfirmed statements are `OWNER INPUT REQUIRED`.

### Proposed outline

1. **Professional identity:** Shahadat Himel, Full-Stack Software Engineer based in Bangladesh, with 4+ years of professional experience.
2. **Building software products:** Customer-facing web products, internal enterprise platforms, and work on the Cartup e-commerce platform at TechnoNext, including operational dashboards for Admin, Sellers, Logistics, and Accounting teams.
3. **Developer tools and open source:** OpenCode Efficient Agent, Remove Console Log, Web Dev Extension Pack, and dev-xcg. Use only verified project facts.
4. **Engineering approach:** Modular service boundaries, runtime validation, clear API contracts, predictable state management, transactional integrity, database performance, and Core Web Vitals, along with developer experience and practical automation.
5. **AI-assisted development and workflows:** Practical AI product workflows, including structured LLM outputs, RAG, tool calling, MCP, and streaming interfaces. Specific AI-assisted development tools, practices, and personal usage: `OWNER INPUT REQUIRED`.
6. **Personal journey and interests:** Programming journey details and personal interests: `OWNER INPUT REQUIRED`.

### Proposed draft copy — `DRAFT`

> I'm Shahadat Himel, a Full-Stack Software Engineer based in Bangladesh with 4+ years of professional experience. I have built and maintained customer-facing features and internal operational dashboards, including work on the Cartup e-commerce platform at TechnoNext, with an emphasis on maintainability and scalable product delivery. I also build developer tools and open-source projects. My engineering focus includes modular architecture, runtime validation, clear API contracts, predictable state management, transactional integrity, database performance, and Core Web Vitals. I am currently exploring practical AI product workflows, including structured LLM outputs, RAG, tool calling, MCP, and streaming interfaces.

### Owner inputs required

- Programming journey: how the journey began and the experiences that shaped it.
- Personal interests or hobbies, if they belong on the site.
- AI-assisted development practices and tools actually used, if they are to be mentioned.
- Any personal story or detail beyond the confirmed facts above.

## 10. Blog Story Ideas

These are proposed story records, not verified personal narratives. All titles, structures, and copy are `DRAFT`; personal experiences, specifics, and facts are `OWNER INPUT REQUIRED`. Do not publish either story until the owner supplies and verifies the real account.

### 10.1 Building a Syntax-Aware VS Code Extension to Remove `console.log` Calls

- **Proposed title — `DRAFT`:** Building a Syntax-Aware VS Code Extension to Remove `console.log` Calls
- **Core engineering topic:** Syntax-aware editing in VS Code for removing `console.log` calls from the active file, including JavaScript, TypeScript, JSX, and TSX support, nested and multiline calls, `WorkspaceEdit`, undo, and preserving non-code text.
- **Potential narrative structure — `DRAFT`:**
  1. The cleanup problem the extension addresses.
  2. Why syntax awareness matters for this kind of edit.
  3. Supporting JavaScript, TypeScript, JSX, and TSX.
  4. Handling nested and multiline calls while preserving non-code text.
  5. Applying edits safely with `WorkspaceEdit` and undo.
  6. Testing, trade-offs, lessons learned, and possible next steps.
- **Questions requiring the owner's personal experience:**
  - What situation led you to build the extension?
  - What implementation approach did you choose, and why?
  - Which language or edge-case requirements were hardest?
  - Did earlier approaches fail? If so, how?
  - How did you test the extension and protect non-code text?
  - What trade-offs, surprises, or lessons did you encounter?
  - What would you improve next?
- **Publication status:** `DRAFT`; personal narrative and specifics `OWNER INPUT REQUIRED`.

### 10.2 Building an OpenCode Agent to Automate Free-Model Selection

- **Proposed title — `DRAFT`:** Building an OpenCode Agent to Automate Free-Model Selection
- **Core engineering topic:** The OpenCode Efficient Agent plugin: profiling task type and complexity, filtering models by verified zero-cost pricing, matching tool and vision capabilities, selecting reasoning variants, and preventing silent fallback to paid models.
- **Potential narrative structure — `DRAFT`:**
  1. The model-selection problem the plugin addresses.
  2. Profiling task type and complexity.
  3. Filtering eligible models using verified zero-cost pricing.
  4. Matching tool and vision capabilities and reasoning variants.
  5. Designing against silent fallback to paid models.
  6. Testing, limitations, lessons learned, and possible next steps.
- **Questions requiring the owner's personal experience:**
  - What real workflow problem led you to build the plugin?
  - How does the agent profile task type and complexity?
  - How is zero-cost pricing verified, and how is that verification kept current?
  - How do tool and vision requirements constrain model selection?
  - How are reasoning variants selected?
  - What failure modes, trade-offs, or surprises emerged?
  - How do you test that the agent does not silently fall back to paid models?
  - What verified usage, outcome, or adoption can you share?
  - What would you improve next?
- **Publication status:** `DRAFT`; personal narrative and specifics `OWNER INPUT REQUIRED`.

## 11. Engineering Philosophy

**Status:** The themes below are `DRAFT` proposals derived from the confirmed Engineering Focus and project facts. The final first-person statement is `DRAFT` and requires owner approval.

| Theme                              | Proposed content angle                                                                                                     | Status  |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------- |
| Maintainability                    | Software structure and production delivery should remain understandable and changeable over time.                          | `DRAFT` |
| Modular architecture               | Clear service boundaries make systems easier to evolve and reason about.                                                   | `DRAFT` |
| Type safety and runtime validation | Static types plus runtime validation with Zod, backed by explicit API contracts and OpenAPI.                               | `DRAFT` |
| Developer experience               | Tooling should reduce friction in everyday engineering work, as reflected in the developer-tool projects.                  | `DRAFT` |
| Practical automation               | Automation should address concrete engineering tasks, such as console-call cleanup, CRUD scaffolding, and model selection. | `DRAFT` |
| Thoughtful AI integration          | Explore practical AI workflows with structured LLM outputs, RAG, tool calling, MCP, and streaming interfaces.              | `DRAFT` |

### Proposed first-person statement — `DRAFT`

> I care about software that stays clear as it grows. I value modular service boundaries, runtime validation with Zod, explicit API contracts and OpenAPI, predictable state management, and transactional integrity. I also pay attention to database performance and Core Web Vitals, developer experience, and practical automation. Currently, I am exploring practical AI product workflows with structured LLM outputs, RAG, tool calling, MCP, and streaming interfaces.

Do not add personal anecdotes, beliefs, or commitments beyond what the owner approves.

## 12. Contact and Media Assets

### Contact channels

| Channel  | Value / requirement                   | Status                                                 |
| -------- | ------------------------------------- | ------------------------------------------------------ |
| Email    | dev.himel.0@gmail.com                 | `VERIFIED`                                             |
| GitHub   | https://github.com/dev-himel-0o0      | `VERIFIED`; live link check `VERIFY BEFORE PUBLISHING` |
| LinkedIn | https://www.linkedin.com/in/dev-himel | `VERIFIED`; live link check `VERIFY BEFORE PUBLISHING` |
| Phone    | Not supplied                          | `OWNER INPUT REQUIRED` — do not publish                |
| WhatsApp | Not supplied                          | `OWNER INPUT REQUIRED` — do not publish                |

### Media assets

None of the assets below is currently copied into the repository. Prepared files still require integration and a recorded path.

| Asset                 | Current state                                                                    | Required action                                                                                                    | Status                                                                    |
| --------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Résumé PDF            | Prepared in the conversation; not copied into the repository; path not recorded. | Copy the final PDF into the project, record its path, and use the same verified file for view and download.        | Pending integration — `OWNER INPUT REQUIRED` for final file and path      |
| Professional portrait | Prepared in the conversation; not copied into the repository; path not recorded. | Select and copy the approved monochrome portrait into the project, record its path, and provide accurate alt text. | Pending integration — `OWNER INPUT REQUIRED` for final selection and path |
| Video résumé          | Not recorded.                                                                    | Record, approve, and integrate a video under two minutes with playback controls.                                   | `OWNER INPUT REQUIRED`                                                    |
| Project screenshots   | Not supplied for any project.                                                    | Provide and approve screenshots if they are to be displayed.                                                       | `OWNER INPUT REQUIRED`                                                    |

- Do not create a download, image, or video reference until the actual asset exists at a recorded path in the project.
- Phone and WhatsApp are not public contact channels. Publish them only after explicit owner input and approval.

## 13. Content Status Convention

| Label                      | Meaning                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------ |
| `VERIFIED`                 | Supported by the supplied résumé, repository, or owner-confirmed material.                       |
| `RESUME-REPORTED`          | A figure or achievement stated in the résumé that needs current verification.                    |
| `DRAFT`                    | Proposed copy awaiting owner approval.                                                           |
| `OWNER INPUT REQUIRED`     | Personal information or experience not yet supplied.                                             |
| `VERIFY BEFORE PUBLISHING` | Information that may change, including package counts, Marketplace installs, and external links. |

Usage rules:

- Use labels exactly as written. Combine labels when needed, for example: `RESUME-REPORTED` + `VERIFY BEFORE PUBLISHING`.
- Publish `VERIFIED` content as fact. Publish `DRAFT` copy only after owner approval.
- Reverify `RESUME-REPORTED` and `VERIFY BEFORE PUBLISHING` items before publication.
- Never fill `OWNER INPUT REQUIRED` with assumptions, generic filler, or fictional details.

## 14. Final Constraints

- Work on the `main` branch; do not create a separate branch for content updates.
- `CONTENT.md` is documentation only. Do not add React components, application code, or dependencies while maintaining it.
- Update only `CONTENT.md` for content-source changes. Do not modify `PRODUCT.md`, `PORTFOLIO_BRIEF.md`, or `AGENTS.md` as part of those updates.
- Do not create additional documentation files for content that belongs in this record.
- Do not invent personal or technical claims. Preserve the status labels in Section 13.
- Keep this document organized, concise, and easy for future coding agents to reference.

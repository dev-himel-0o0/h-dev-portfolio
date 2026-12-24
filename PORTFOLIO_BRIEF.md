# Portfolio Brief — Shahadat Himel

This brief defines the product scope and delivery requirements for Shahadat Himel's personal portfolio. `PRODUCT.md` is the source of truth for product identity and visual direction. `AGENTS.md` defines framework-specific working instructions.

## 1. Project Overview

The portfolio is a first-person professional website for **Shahadat Himel, Full-Stack Software Engineer**. It exists so evaluators can quickly and accurately understand his real professional experience, technical capabilities, developer tools, open-source projects, and engineering approach.

The site should support three professional goals:

- Help recruiters and hiring managers assess fit for software engineering roles.
- Give engineering teams concrete evidence of how Shahadat works and what he has built.
- Create clear paths for professional contact, collaboration, and open-source engagement.

Success means presenting a specific, verifiable body of work with clarity and a distinctive editorial identity — not a generic template filled with claims.

## 2. Target Audience

| Audience                | Primary needs                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| Recruiters              | A fast overview of role fit, experience, skills, education, résumé, and contact details. |
| Hiring managers         | Evidence of capability, project ownership, and professional judgment.                    |
| Engineering teams       | Technical depth: real projects, stack choices, challenges, and engineering approach.     |
| Potential collaborators | A clear view of developer tools, open-source work, interests, and ways to connect.       |

All audiences should be able to find essential information without unnecessary friction.

## 3. Primary Objectives

- **Demonstrate engineering experience:** Present verified work history and responsibilities, including overall professional experience and the TechnoNext/Cartup work, without invented dates, clients, or outcomes.
- **Demonstrate technical capabilities:** Show a categorized, verified skill set supported by actual work and projects rather than unsupported proficiency claims.
- **Demonstrate project quality:** Explain what each project is, what it actually does, the technical decisions behind it, the challenges involved, and realistic improvements or next steps.
- **Establish professional identity:** Communicate both who Shahadat is and how he engineers, through authentic writing, an Editorial Engineering interface, and a distinctive Engineering Philosophy section.

## 4. Functional Requirements

| ID    | Requirement                          | Minimum acceptance                                                                                                                                                           |
| ----- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-01 | **Responsive navigation**            | Navigation reaches all primary sections/pages, works across viewports, is keyboard operable, and has an accessible mobile menu and clear current state.                      |
| FR-02 | **Hero**                             | Displays the name, designation **Full-Stack Software Engineer**, a professional photo with meaningful alt text, and a concise professional introduction.                     |
| FR-03 | **Résumé actions**                   | Separate view and download actions work and expose the same verified résumé file. File is pending owner supply.                                                              |
| FR-04 | **Social links**                     | Working, accessible GitHub and LinkedIn links point to the supplied profiles.                                                                                                |
| FR-05 | **About Me and programming journey** | An authentic first-person account of Shahadat's background and programming journey, using owner-verified copy.                                                               |
| FR-06 | **Technical skills**                 | Skills are organized into clear categories and contain only owner/résumé-verified entries.                                                                                   |
| FR-07 | **Education**                        | Displays **University of Asia Pacific — Undergraduate studies in Computer Science & Engineering**. Additional details only if verified.                                      |
| FR-08 | **Professional experience**          | Displays **4+ years** as stated in the supplied résumé and experience at **TechnoNext**, working on **Cartup**. No inferred dates, clients, titles, or results.              |
| FR-09 | **Featured projects**                | Publish at least two verified projects, with a target of all four projects in Section 5. Each project has a scannable project card linking to its detail page.               |
| FR-10 | **Project detail pages**             | Every published project has a dedicated detail page containing all fields listed in Section 5.                                                                               |
| FR-11 | **Blog stories**                     | Publish two genuine, real-life engineering stories supplied and verified by the owner.                                                                                       |
| FR-12 | **Contact**                          | Provide the verified contact channels: email (`dev.himel.0@gmail.com`), GitHub, and LinkedIn. Email must be actionable; no phone number is published unless later supplied.  |
| FR-13 | **Footer**                           | Consistent site footer with identity, primary navigation, contact/social links, and relevant ownership information.                                                          |
| FR-14 | **Video résumé**                     | A playable video résumé with controls is available on the site and runs for less than two minutes. Video asset is pending owner supply.                                      |
| FR-15 | **Engineering Philosophy**           | A distinctive, first-person section presenting Shahadat's real engineering principles and approach. Content is pending owner verification; generic filler is not acceptable. |
| FR-16 | **Responsive layouts**               | Layouts are usable and composed for desktop, laptop, tablet, and mobile: no horizontal overflow, clipped content, overlapping elements, or unusable navigation.              |

## 5. Project Scope

**Release floor:** at least two verified projects, each with a card and a dedicated detail page. **Target:** all four projects below. A project counts only after its content is verified.

| Project                  | GitHub repository                                              |
| ------------------------ | -------------------------------------------------------------- |
| OpenCode Efficient Agent | https://github.com/dev-himel-0o0/opencode-efficient-agent      |
| Remove Console Log       | https://github.com/dev-himel-0o0/remove-console-log            |
| Web Dev Extension Pack   | https://github.com/dev-himel-0o0/vscode-web-dev-extension-pack |
| dev-xcg                  | https://github.com/dev-himel-0o0/dev-xcg                       |

Each published project requires:

- A project card with verified name, concise summary, verified tech stack, repository link, and detail-page link.
- A dedicated detail page covering:
  - Project overview.
  - Technology stack.
  - Actual functionality.
  - Development challenges.
  - Improvements and future possibilities.
  - Live demo, where a verified live demo is available; omit the action if none exists.
  - GitHub repository link.
- **Verified content:** overview, functionality, challenges, and future possibilities are pending owner verification for all four projects. Nothing may be inferred from project names, repository URLs, or assumed outcomes.

## 6. Blog Requirements

- Publish **two genuine engineering stories** based on Shahadat's real experiences.
- Acceptable themes include solving real development problems, building developer tools, and lessons from software engineering projects.
- Each story must be readable on the site and reachable from the blog listing or navigation.
- **Status: pending verified content.** Story drafts, titles, dates, and experiences must come from the owner; personal experiences must not be fabricated.

## 7. Design Requirements

`PRODUCT.md` is authoritative. The portfolio must maintain:

- **Color:** pure white background (`#FFFFFF`) and a strict monochrome palette of black, charcoal, neutral gray, and white.
- **Direction:** **Editorial Engineering** — expressive display typography paired with highly readable sans-serif and restrained monospace text.
- **Composition:** strong typographic hierarchy, precise spacing, thin borders, intentional whitespace, asymmetric layouts where appropriate, and carefully composed project presentations.
- **Interaction:** only subtle hover, focus, active, click, and navigation transitions. Respect `prefers-reduced-motion`.
- **Accessibility:** semantic structure and headings, keyboard-operable controls, visible focus states, sufficient contrast, meaningful image alt text, labeled media, and accessible navigation.
- **Responsive design:** deliberate layouts for desktop, laptop, tablet, and mobile, not merely scaled-down desktop views.

Prohibited:

- Generic AI-generated portfolio layouts.
- Gradients, glassmorphism, excessive rounded cards, or decorative clutter.
- Artificial statistics, fabricated proof, or decorative metrics.
- Bouncing effects, unnecessary animations, or motion without purpose.

## 8. Technical Constraints

- **Framework:** Next.js App Router (existing Next.js 16 scaffold), React, and TypeScript.
- **Styling:** Tailwind CSS v4 using the existing setup.
- **Framework instructions:** Follow `AGENTS.md`; before writing framework code, consult the installed guidance in `node_modules/next/dist/docs/` and heed deprecation notices.
- **Content:** use static/local content where practical. Do not introduce a backend, authentication, database, or CMS unless a mandatory requirement later proves it necessary.
- **Assets:** optimize images and fonts using Next.js image/font capabilities and appropriately sized local assets.
- **Accessibility:** accessible navigation, semantic markup, keyboard support, and reduced-motion support.
- **Deployment:** deploy to Vercel as a production build.

## 9. Content Accuracy

The following facts are verified for use:

| Fact                    | Verified value                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------ |
| Name                    | Shahadat Himel                                                                       |
| Designation             | Full-Stack Software Engineer                                                         |
| Professional experience | 4+ years, as stated in the supplied résumé                                           |
| Employment              | TechnoNext — working on Cartup                                                       |
| Education               | University of Asia Pacific — Undergraduate studies in Computer Science & Engineering |
| GitHub                  | https://github.com/dev-himel-0o0                                                     |
| LinkedIn                | https://www.linkedin.com/in/dev-himel                                                |
| Email                   | dev.himel.0@gmail.com                                                                |

GitHub, LinkedIn, and email are the required public contact channels for this build.

Do not invent or imply:

- Employment dates or dates of education.
- Phone numbers.
- Client names or client relationships.
- Revenue, performance, usage, or other outcome statistics.
- Project functionality, features, technical choices, challenges, or achievements.
- Personal stories, programming-journey details, testimonials, or beliefs.

Do not add any other unverified claim. Unverified material must remain unpublished; placeholder copy must never be presented as fact. The résumé must support any additional employment, education, or skill detail before publication.

## 10. Delivery and Acceptance Criteria

The portfolio is complete only when all of the following are true:

| Area                    | Acceptance criterion                                                                                                                                                       |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mandatory functionality | Every requirement FR-01 through FR-16 is implemented and manually verified.                                                                                                |
| Projects                | At least two verified projects are complete with both a card and a detail page. Target completion is all four listed projects. No unverified project content is published. |
| Blog                    | Two verified, genuine engineering stories are published and readable.                                                                                                      |
| Design                  | The site consistently follows the Editorial Engineering direction and all design requirements in Section 7. No prohibited pattern is present.                              |
| Accessibility           | Keyboard navigation, visible focus, semantic headings/landmarks, contrast, meaningful alt text, labeled media, and reduced-motion behavior are verified.                   |
| Responsive behavior     | Desktop, laptop, tablet, and mobile layouts are checked; navigation, typography, media, and cards remain usable without overflow or overlap.                               |
| Technical quality       | Production build, lint, and type checks pass without errors. Internal navigation, external links, résumé actions, and video playback work.                                 |
| Deployment              | The production site is deployed on Vercel and reachable at a verified public URL. Every route, asset, link, download, and video is verified on the live deployment.        |
| Content accuracy        | Every published claim traces to verified owner-supplied material. No required pending item has been replaced with invented or placeholder content.                         |

**Priority:** Complete all mandatory requirements before optional enhancements or extra polish.

### Pending Owner Inputs

- Professional photo for the hero.
- Final résumé file for view/download.
- Video résumé under two minutes.
- Two verified blog stories.
- Verified project content for the four projects, including whether a live demo exists.
- Owner-approved hero introduction, About Me/programming journey, categorized skills inventory, and Engineering Philosophy copy.
- Any additional employment or education detail intended for publication, supported by the résumé or owner confirmation.
- Vercel production deployment and its verified public URL.

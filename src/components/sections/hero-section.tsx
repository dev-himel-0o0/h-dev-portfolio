import Image from "next/image";
import Link from "next/link";

const HERO_CONTENT = {
  folio: "01 / Profile",
  location: "Bangladesh",
  name: {
    first: "Shahadat",
    last: "Himel",
  },
  designation: "Full-Stack Software Engineer",
  headline: ["Building thoughtful software", "for real-world problems."],
  introduction: [
    "I'm Shahadat Himel, a Full-Stack Software Engineer working across TypeScript, React, Next.js, Node.js, and PostgreSQL.",
    "I build web products, developer tools, and practical AI-powered workflows with a focus on maintainable engineering.",
  ],
  portrait: {
    src: "/images/profile/portrait.png",
    alt: "Portrait of Shahadat Himel.",
    caption: "Fig. 01 — Shahadat Himel",
    sizes:
      "(min-width: 1440px) 312px, (min-width: 1280px) calc(22.9vw - 18px), (min-width: 1024px) calc(30.55vw - 16px), (min-width: 768px) calc(34.35vw - 12.5px), (min-width: 480px) calc(68.7vw - 4px), calc(75vw - 34px)",
  },
  resume: {
    href: "/resume.pdf",
    viewLabel: "View Résumé",
    downloadLabel: "Download PDF",
  },
  work: {
    href: "/#work",
    label: "Explore Work",
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/dev-himel-0o0",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dev-himel",
    },
  ],
} as const;

const ARROW_TRANSITION =
  "transition-transform duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none";

const PRIMARY_BUTTON_CLASSES =
  "group inline-flex min-h-12 items-center justify-center gap-2 border border-foreground bg-foreground px-5 font-sans text-sm leading-[1.3] font-semibold text-background transition-[background-color,translate] duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[color-mix(in_srgb,var(--color-foreground)_85.714%,var(--color-background))] focus-visible:bg-[color-mix(in_srgb,var(--color-foreground)_85.714%,var(--color-background))] active:bg-[color-mix(in_srgb,var(--color-foreground)_85.714%,var(--color-background))] active:duration-[120ms] motion-safe:active:translate-y-px motion-reduce:transition-none";

const SECONDARY_BUTTON_CLASSES =
  "group inline-flex min-h-12 items-center justify-center gap-2 border border-foreground bg-background px-5 font-sans text-sm leading-[1.3] font-semibold text-foreground transition-[background-color,translate] duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-surface-hover focus-visible:bg-surface-hover active:bg-surface-hover active:duration-[120ms] motion-safe:active:translate-y-px motion-reduce:transition-none";

const TEXT_LINK_CLASSES =
  "group inline-flex min-h-11 items-center gap-1.5 font-sans text-sm leading-[1.3] font-medium text-foreground transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] active:text-secondary motion-reduce:transition-none";

const TEXT_LINK_LABEL_CLASSES =
  "underline decoration-1 underline-offset-4 transition-[text-decoration-thickness] duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:decoration-2 group-focus-visible:decoration-2 motion-reduce:transition-none";

type ArrowDirection = "up-right" | "down" | "right";

function ArrowIcon({ direction }: { direction: ArrowDirection }) {
  const path =
    direction === "up-right"
      ? "M4 12L12 4M5 4h7v7"
      : direction === "down"
        ? "M8 3v10M4 9l4 4 4-4"
        : "M3 8h10M9 4l4 4-4 4";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <path d={path} />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="w-full scroll-mt-14 border-t border-foreground bg-background lg:scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4.2vw,64px)] py-8 lg:py-6 xl:py-8">
        <div className="flex items-center justify-between gap-4 font-mono text-xs leading-[1.3] font-medium tracking-[0.09em] text-secondary uppercase">
          <p>{HERO_CONTENT.folio}</p>
          <p>{HERO_CONTENT.location}</p>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-x-4 md:mt-8 md:grid-cols-8 md:gap-x-5 lg:mt-4 lg:grid-cols-12 lg:gap-x-6 xl:mt-6">
          <h1
            id="hero-title"
            className="col-span-4 col-start-1 row-start-1 font-display text-[clamp(3.5rem,11.5vw,10.5rem)] leading-[0.86] font-extrabold tracking-[-0.035em] text-foreground [font-stretch:78%] md:col-span-5 lg:col-span-8"
          >
            <span className="block">{HERO_CONTENT.name.first}</span>{" "}
            <span className="block lg:pl-[calc((100%+24px)/8)]">
              {HERO_CONTENT.name.last}
            </span>
          </h1>

          <p className="col-span-4 col-start-1 row-start-2 mt-4 flex items-center gap-3 font-display text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.18] font-medium tracking-[-0.025em] text-foreground [font-stretch:88%] md:col-span-5 lg:col-span-8">
            <span
              aria-hidden="true"
              className="h-px w-10 shrink-0 bg-foreground"
            />
            <span>{HERO_CONTENT.designation}</span>
          </p>

          <figure className="col-span-3 col-start-2 row-start-3 mt-8 self-start md:col-span-3 md:col-start-6 md:row-span-3 md:row-start-1 md:mt-0 lg:col-span-4 lg:col-start-9 xl:col-span-3 xl:col-start-10">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-foreground bg-surface-hover">
              <Image
                src={HERO_CONTENT.portrait.src}
                alt={HERO_CONTENT.portrait.alt}
                fill
                preload
                fetchPriority="high"
                sizes={HERO_CONTENT.portrait.sizes}
                className="object-cover object-center grayscale"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[13px] leading-[1.5] text-secondary">
              {HERO_CONTENT.portrait.caption}
            </figcaption>
          </figure>

          <p className="col-span-4 col-start-1 row-start-4 mt-8 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-balance text-foreground [font-stretch:86%] md:col-span-5 md:row-start-3 md:mt-6 lg:col-span-6">
            {HERO_CONTENT.headline.map((line, index) => (
              <span
                key={line}
                className="md:block"
              >
                {index > 0 ? " " : null}
                {line}
              </span>
            ))}
          </p>

          <div className="col-span-4 col-start-1 row-start-5 mt-8 grid grid-cols-4 gap-x-4 md:col-span-8 md:row-start-4 md:mt-10 md:grid-cols-8 md:gap-x-5 lg:col-span-12 lg:grid-cols-12 lg:gap-x-6">
            <div className="col-span-4 col-start-1 row-start-1 space-y-5 font-sans text-[clamp(1.25rem,1.4vw,1.375rem)] leading-[1.5] text-foreground md:col-span-6 lg:col-span-6">
              {HERO_CONTENT.introduction.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-[46ch] text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="col-span-4 col-start-1 row-start-2 mt-6 flex flex-col items-start md:col-span-8 md:row-start-2 md:mt-8 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-0">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={HERO_CONTENT.resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={PRIMARY_BUTTON_CLASSES}
                >
                  <span>{HERO_CONTENT.resume.viewLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`${ARROW_TRANSITION} inline-flex shrink-0 motion-safe:group-hover:translate-x-0.75 motion-safe:group-hover:-translate-y-0.75 motion-safe:group-focus-visible:translate-x-0.75 motion-safe:group-focus-visible:-translate-y-0.75`}
                  >
                    <ArrowIcon direction="up-right" />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>

                <a
                  href={HERO_CONTENT.resume.href}
                  download
                  className={SECONDARY_BUTTON_CLASSES}
                >
                  <span>{HERO_CONTENT.resume.downloadLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`${ARROW_TRANSITION} inline-flex shrink-0 motion-safe:group-hover:translate-y-0.75 motion-safe:group-focus-visible:translate-y-0.75`}
                  >
                    <ArrowIcon direction="down" />
                  </span>
                </a>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  href={HERO_CONTENT.work.href}
                  className={TEXT_LINK_CLASSES}
                >
                  <span className={TEXT_LINK_LABEL_CLASSES}>
                    {HERO_CONTENT.work.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`${ARROW_TRANSITION} inline-flex shrink-0 motion-safe:group-hover:translate-x-0.75 motion-safe:group-focus-visible:translate-x-0.75`}
                  >
                    <ArrowIcon direction="right" />
                  </span>
                </Link>

                {HERO_CONTENT.socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK_CLASSES}
                  >
                    <span className={TEXT_LINK_LABEL_CLASSES}>
                      {social.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`${ARROW_TRANSITION} inline-flex shrink-0 motion-safe:group-hover:translate-x-0.75 motion-safe:group-hover:-translate-y-0.75 motion-safe:group-focus-visible:translate-x-0.75 motion-safe:group-focus-visible:-translate-y-0.75`}
                    >
                      <ArrowIcon direction="up-right" />
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

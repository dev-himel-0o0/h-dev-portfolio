const ABOUT_CONTENT = {
  folio: "02 / ABOUT",
  headline: ["Engineering with purpose.", "Building for people."],
  introduction: [
    "I'm a Full-Stack Software Engineer with 4+ years of professional experience building customer-facing web products and internal enterprise platforms.",
    "My professional work includes contributing to Cartup at TechnoNext, developing operational dashboards for business teams, and building developer tools for the wider community.",
    "My engineering focus is on maintainable architecture, runtime validation, reliable APIs, database performance and practical AI workflows.",
  ],
  facts: [
    "4+ years of professional experience",
    "Bangladesh",
    "Developer tools and open source",
  ],
  focusLabel: "Areas of focus",
  focusAreas: [
    {
      index: "01",
      title: "Product Engineering",
      description:
        "Customer-facing web products and internal enterprise platforms, including Cartup at TechnoNext and operational dashboards for business teams.",
    },
    {
      index: "02",
      title: "Developer Tooling",
      description:
        "Developer tools for the wider community, with a focus on maintainable architecture, runtime validation and reliable APIs.",
    },
    {
      index: "03",
      title: "Practical AI Workflows",
      description:
        "Practical AI workflows within an engineering focus on database performance and maintainable architecture.",
    },
  ],
} as const;

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="w-full scroll-mt-14 border-t border-foreground bg-background lg:scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4.2vw,64px)] py-20 md:py-28 lg:py-32">
        <div className="grid grid-cols-4 gap-x-4 gap-y-8 md:grid-cols-8 md:gap-x-5 md:gap-y-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0">
          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            <p className="font-mono text-xs leading-[1.3] font-medium tracking-[0.09em] text-secondary uppercase">
              {ABOUT_CONTENT.folio}
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[13px] leading-[1.5] text-secondary md:mt-8 lg:mt-10 lg:flex-col lg:gap-y-0 lg:border-t lg:border-border">
              {ABOUT_CONTENT.facts.map((fact) => (
                <li
                  key={fact}
                  className="lg:border-b lg:border-border lg:py-3"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-4">
            <h2
              id="about-title"
              className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.94] font-[750] tracking-[-0.03em] text-balance text-foreground [font-stretch:84%]"
            >
              <span className="block">{ABOUT_CONTENT.headline[0]}</span>{" "}
              <span className="block">{ABOUT_CONTENT.headline[1]}</span>
            </h2>

            <div className="mt-8 lg:mt-10">
              <p className="max-w-[46ch] font-sans text-[clamp(1.35rem,2.2vw,2.125rem)] leading-[1.28] font-medium tracking-[-0.01em] text-pretty text-foreground">
                {ABOUT_CONTENT.introduction[0]}
              </p>

              <div className="mt-6 max-w-[65ch] space-y-5 font-sans text-[clamp(1.0625rem,1rem_+_0.25vw,1.125rem)] leading-[1.6] text-foreground lg:mt-8">
                {ABOUT_CONTENT.introduction.slice(1).map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-12 lg:mt-16">
              <p
                id="about-focus-label"
                className="font-mono text-xs leading-[1.3] font-medium tracking-[0.09em] text-secondary uppercase"
              >
                {ABOUT_CONTENT.focusLabel}
              </p>

              <ol
                aria-labelledby="about-focus-label"
                className="mt-4 divide-y divide-border border-y border-border"
              >
                {ABOUT_CONTENT.focusAreas.map((area) => (
                  <li
                    key={area.index}
                    className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-2 py-3.5 md:grid-cols-[2.5rem_minmax(0,0.82fr)_minmax(0,1.5fr)] md:gap-x-5 md:gap-y-0 md:py-4 lg:gap-x-6"
                  >
                    <span className="pt-0.5 font-mono text-xs leading-[1.3] font-medium tracking-[0.09em] whitespace-nowrap text-secondary tabular-nums md:pt-1">
                      {area.index} —
                    </span>
                    <h3 className="font-sans text-[clamp(1.25rem,1vw_+_0.8rem,1.375rem)] leading-[1.3] font-semibold tracking-[-0.01em] text-foreground">
                      {area.title}
                    </h3>
                    <p className="col-span-2 font-sans text-[clamp(1.0625rem,1rem_+_0.25vw,1.125rem)] leading-[1.6] text-pretty text-foreground md:col-span-1">
                      {area.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

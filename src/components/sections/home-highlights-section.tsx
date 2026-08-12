import type { HomeHighlight } from "@/data/home-highlights";

type HomeHighlightsSectionProps = {
  highlights: HomeHighlight[];
};

function HighlightIcon({ icon }: Pick<HomeHighlight, "icon">) {
  const commonProps = {
    className: "h-6 w-6 text-[#1d4963]",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };

  switch (icon) {
    case "calendar":
      return (
        <svg {...commonProps}>
          <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
          <path d="M7 3.5v4" />
          <path d="M17 3.5v4" />
          <path d="M3.5 9.5h17" />
          <path d="M8 13h3" />
          <path d="M13 13h3" />
          <path d="M8 17h3" />
        </svg>
      );
    case "layers":
      return (
        <svg {...commonProps}>
          <path d="m12 4 8 4.5-8 4.5-8-4.5L12 4Z" />
          <path d="m4 12.5 8 4.5 8-4.5" />
          <path d="m4 16.5 8 4.5 8-4.5" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <path d="M12 3.5 6 6v5.5c0 4.2 2.4 7.2 6 9 3.6-1.8 6-4.8 6-9V6l-6-2.5Z" />
          <path d="m9.5 12 1.7 1.7 3.3-3.7" />
        </svg>
      );
  }
}

export function HomeHighlightsSection({ highlights }: HomeHighlightsSectionProps) {
  return (
    <section className="relative -mt-16 pb-2 sm:-mt-18 lg:-mt-20" aria-labelledby="home-highlights-title">
      <div className="rounded-[1.8rem] border border-[#24465b] bg-[linear-gradient(145deg,rgba(15,36,52,0.98),rgba(28,68,92,0.96)_58%,rgba(38,82,108,0.96))] px-5 py-6 text-white shadow-[0_24px_48px_rgba(15,36,52,0.18)] backdrop-blur-sm sm:px-7 sm:py-7 lg:px-8 lg:py-8">
        <div className="space-y-6">
          <div className="text-center">
            <p
              id="home-highlights-title"
              className="display-title text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl"
            >
              Donde nacen las futuras tendencias.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {highlights.map((highlight, index) => (
              <article
                key={highlight.id}
                className="group min-w-0 rounded-[1.25rem] border border-white/12 bg-[linear-gradient(180deg,rgba(248,251,253,0.96),rgba(232,240,246,0.94))] p-5 shadow-[0_12px_28px_rgba(8,24,38,0.14)] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-[rgba(191,222,209,0.72)] hover:shadow-[0_18px_34px_rgba(8,24,38,0.2)] motion-safe:animate-[fade-in_420ms_ease-out] motion-reduce:transform-none motion-reduce:transition-none"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[rgba(191,222,209,0.75)] bg-[linear-gradient(180deg,rgba(243,195,180,0.36),rgba(191,222,209,0.22))]">
                    <HighlightIcon icon={highlight.icon} />
                  </div>

                  <div className="min-w-0 space-y-2">
                    <h2 className="text-lg font-semibold text-[#143246]">{highlight.title}</h2>
                    <p className="text-sm leading-7 text-[#486173]">{highlight.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

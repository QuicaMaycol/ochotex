import { InnovationTiltCard } from "@/components/amicro/innovation-tilt-card";
import { ViewportFadeUp } from "@/components/amicro/viewport-fade-up";
import { brandHomeContent } from "@/data/brand-home";

export function InnovationShowcaseSection() {
  const { innovation, sharedNote } = brandHomeContent;

  return (
    <section
      className="anchor-section overflow-hidden border border-[color:var(--border-strong)]/30 bg-[linear-gradient(180deg,rgba(12,28,40,0.985),rgba(16,40,56,0.98))] px-5 py-8 text-[color:var(--text-on-dark)] sm:px-7 sm:py-10 lg:px-10"
      aria-labelledby="innovacion-titulo"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.92fr)] lg:items-start">
        <div className="space-y-5">
          <ViewportFadeUp duration={0.55} yOffset={18}>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--text-soft-on-dark)]">
                {innovation.eyebrow}
              </p>
              <h2
                id="innovacion-titulo"
                className="display-title max-w-3xl text-3xl font-semibold text-white sm:text-4xl"
              >
                {innovation.title}
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-[color:var(--text-muted-on-dark)] sm:text-base">
                {innovation.description}
              </p>
            </div>
          </ViewportFadeUp>

          <div className="grid gap-4">
            {innovation.items.map((item) => (
              <InnovationTiltCard key={item.id}>
                <article className="border-t border-[color:var(--accent-soft)]/38 py-4 transition duration-200 motion-safe:hover:border-[color:var(--accent-soft)]/60">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
                    {item.etiqueta}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{item.titulo}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-[color:var(--text-muted-on-dark)]">{item.descripcion}</p>
                </article>
              </InnovationTiltCard>
            ))}
          </div>
        </div>

        <div className="relative min-h-[18rem] overflow-hidden border border-[color:var(--accent-soft)]/42 bg-[linear-gradient(145deg,rgba(255,255,255,0.1),rgba(143,180,201,0.08))]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(138,194,225,0.24),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
          <div className="absolute inset-x-6 top-6 h-px bg-[color:var(--accent-soft)]/34" />
          <div className="absolute inset-x-6 bottom-6 h-px bg-[color:var(--accent-soft)]/26" />
          <div className="absolute left-6 top-12 h-[7.5rem] w-[72%] border border-[color:var(--accent-soft)]/36 bg-[linear-gradient(135deg,rgba(146,197,223,0.22),rgba(255,255,255,0.04))]" />
          <div className="absolute right-6 top-[5.8rem] h-[6rem] w-[48%] border border-[color:var(--accent-soft)]/28 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.12)_0,rgba(255,255,255,0.12)_1px,transparent_1px,transparent_16px)]" />
          <div className="absolute left-6 bottom-10 grid w-[74%] gap-3">
            <div className="h-3 w-28 bg-white/78" />
            <div className="h-3 w-4/5 bg-white/42" />
            <div className="h-3 w-3/5 bg-white/34" />
          </div>
          <div className="absolute bottom-6 right-6 max-w-[12rem] text-right text-[0.72rem] leading-6 text-[color:var(--text-soft-on-dark)]">
            {sharedNote}
          </div>
        </div>
      </div>
    </section>
  );
}

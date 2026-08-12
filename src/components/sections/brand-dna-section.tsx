import { ViewportFadeUp } from "@/components/amicro/viewport-fade-up";
import { brandHomeContent } from "@/data/brand-home";

export function BrandDnaSection() {
  const { dna, officialSlogan, sharedNote } = brandHomeContent;

  return (
    <section className="anchor-section" aria-labelledby="adn-titulo">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:items-start">
        <div className="space-y-5">
          <ViewportFadeUp duration={0.55} yOffset={18}>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
                {dna.eyebrow}
              </p>
              <h2
                id="adn-titulo"
                className="display-title max-w-3xl text-3xl font-semibold text-foreground sm:text-4xl"
              >
                {dna.title}
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-text-muted sm:text-base">
                {dna.description}
              </p>
            </div>
          </ViewportFadeUp>

          <div className="border-l border-primary/18 pl-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-secondary">
              Lema oficial
            </p>
            <p className="mt-3 display-title text-2xl font-semibold text-primary sm:text-[2rem]">
              {officialSlogan}
            </p>
            <p className="mt-3 text-sm leading-7 text-text-muted">{sharedNote}</p>
          </div>
        </div>

        <div className="grid gap-4">
          {dna.pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              className="grid gap-3 border-b border-[color:var(--border-strong)]/75 pb-4 sm:grid-cols-[auto_minmax(0,1fr)]"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-primary/8 text-sm font-semibold tracking-[0.16em] text-primary">
                0{index + 1}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground">{pillar.titulo}</h3>
                <p className="text-sm leading-7 text-text-muted">{pillar.descripcion}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

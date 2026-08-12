import { PortalMagneticCta } from "@/components/amicro/portal-magnetic-cta";
import { ViewportFadeUp } from "@/components/amicro/viewport-fade-up";
import { brandHomeContent } from "@/data/brand-home";

export function PortalB2BSection() {
  const { portalB2B, sharedNote } = brandHomeContent;

  return (
    <section className="anchor-section text-[color:var(--text-on-dark)]" aria-labelledby="portal-b2b-titulo">
      <div className="grid gap-8 lg:grid-cols-[minmax(18rem,0.92fr)_minmax(0,1.08fr)] lg:items-center">
        <div className="relative min-h-[18rem] overflow-hidden border border-[color:var(--accent-soft)]/34 bg-[linear-gradient(180deg,rgba(9,24,36,0.99),rgba(16,42,60,0.98))] p-6 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(145,208,235,0.18),transparent_34%),repeating-linear-gradient(0deg,transparent,transparent_18px,rgba(255,255,255,0.04)_18px,rgba(255,255,255,0.04)_19px)]" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
                {portalB2B.previewLabel}
              </p>
              <h3 className="display-title text-3xl font-semibold text-white">
                {portalB2B.previewTitle}
              </h3>
              <p className="max-w-md text-sm leading-7 text-[color:var(--text-muted-on-dark)]">
                {portalB2B.previewDescription}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {portalB2B.features.map((feature) => (
                <div
                  key={feature.id}
                  className="border border-[color:var(--accent-soft)]/34 bg-white/10 px-4 py-3 text-sm leading-6 text-[color:var(--text-muted-on-dark)]"
                >
                  <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
                    {feature.etiqueta}
                  </p>
                  <p className="mt-2">{feature.detalle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <ViewportFadeUp duration={0.55} yOffset={18}>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--text-soft-on-dark)]">
                {portalB2B.eyebrow}
              </p>
              <h2
                id="portal-b2b-titulo"
                className="display-title max-w-3xl text-3xl font-semibold text-[color:var(--text-on-dark)] sm:text-4xl"
              >
                {portalB2B.title}
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-[color:var(--text-muted-on-dark)] sm:text-base">
                {portalB2B.description}
              </p>
            </div>
          </ViewportFadeUp>

          <p className="border-l border-[color:var(--accent-soft)]/34 pl-5 text-sm leading-7 text-[color:var(--text-muted-on-dark)]">
            {sharedNote}
          </p>

          <PortalMagneticCta href={portalB2B.actionHref} label={portalB2B.actionLabel} />
        </div>
      </div>
    </section>
  );
}

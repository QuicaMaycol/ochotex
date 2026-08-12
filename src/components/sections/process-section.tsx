import Link from "next/link";

import { buttonClassNames } from "@/components/ui/button";
import { DemoImagePanel } from "@/components/ui/demo-image-panel";
import { processContent } from "@/data/process";
import { cx } from "@/lib/utils/cx";

export function ProcessSection() {
  const orderedSteps = [...processContent.steps].sort((leftStep, rightStep) => leftStep.orden - rightStep.orden);

  return (
    <section id="proceso" className="anchor-section space-y-8" aria-labelledby="proceso-titulo">
      <div className="max-w-3xl space-y-3 motion-safe:animate-[fade-in_220ms_ease-out]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
          {processContent.eyebrow}
        </p>
        <h2 id="proceso-titulo" className="display-title text-3xl font-semibold text-foreground sm:text-4xl">
          {processContent.title}
        </h2>
        <p className="max-w-2xl text-sm leading-7 text-text-muted sm:text-base">
          {processContent.description}
        </p>
      </div>

      <DemoImagePanel
        src="/demo/carousel/textil-demo-01.png"
        alt="Referencia textil demostrativa para la seccion de proceso."
        caption="Imagen de apoyo demostrativa para representar el acompanamiento del proceso."
        className="min-h-[14rem] sm:min-h-[18rem]"
      />

      <div className="relative rounded-[1.2rem] border border-[color:var(--border-strong)]/65 bg-white/58 px-4 py-5 sm:px-6 lg:px-7 lg:py-7">
        <div className="absolute bottom-0 left-[1.05rem] top-0 w-px bg-[linear-gradient(180deg,rgba(46,107,140,0.08),rgba(31,63,76,0.22),rgba(46,107,140,0.08))] lg:left-0 lg:right-0 lg:top-[1.15rem] lg:h-px lg:w-auto lg:bg-[linear-gradient(90deg,rgba(46,107,140,0.08),rgba(31,63,76,0.22),rgba(46,107,140,0.08))]" />

        <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-5">
          {orderedSteps.map((step) => (
            <li key={step.numero} className="list-none">
              <article
                className={cx(
                  "group relative ml-10 space-y-3 border-b border-border/70 pb-4 transition duration-200",
                  "motion-safe:hover:translate-y-[-2px] motion-safe:hover:border-primary/22",
                  "lg:ml-0 lg:border-b-0 lg:border-t lg:px-0 lg:pt-6",
                )}
              >
                <div className="absolute -left-10 top-0 flex h-9 w-9 items-center justify-center border border-primary/20 bg-primary/6 text-sm font-semibold tracking-[0.16em] text-primary transition duration-200 motion-safe:group-hover:border-primary/34 motion-safe:group-hover:bg-primary/10 lg:-top-[1.15rem] lg:left-0">
                  {step.numero}
                </div>

                <div className="space-y-2">
                  <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-secondary">
                    {step.icono}
                  </p>
                  <h3 className="text-lg font-semibold text-foreground">{step.titulo}</h3>
                  <p className="text-sm leading-7 text-text-muted">{step.descripcion}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>

      <Link
        href="#contacto"
        className={buttonClassNames({
          className: "min-h-12 rounded-none border-[#1f3f4c] px-4 shadow-none",
        })}
      >
        {processContent.actionLabel}
      </Link>
    </section>
  );
}

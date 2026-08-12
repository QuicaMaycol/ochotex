import { ServicesExplorer } from "@/components/services/services-explorer";
import { getActiveServices } from "@/services/services.service";

export function ServicesSection() {
  const services = getActiveServices();

  return (
    <section id="servicios" className="anchor-section space-y-8" aria-labelledby="servicios-titulo">
      <div className="section-heading-block max-w-4xl">
        <p className="section-heading-eyebrow text-secondary">Lo que podemos hacer</p>
        <h2
          id="servicios-titulo"
          className="section-heading-title display-title text-3xl font-semibold text-foreground sm:text-4xl"
        >
          Servicios que acompañan tu proyecto textil
        </h2>
        <p className="section-heading-description text-sm text-text-muted sm:text-base">
          Conoce las soluciones que estamos preparando para las necesidades de cada proyecto
        </p>
      </div>

      {services.length > 0 ? (
        <ServicesExplorer services={services} />
      ) : (
        <div className="border border-dashed border-[color:var(--border-strong)] bg-[color:var(--surface)] px-5 py-6 text-sm leading-7 text-text-muted">
          Pronto compartiremos aqui los servicios disponibles de Ochotex.
        </div>
      )}
    </section>
  );
}

import Link from "next/link";

import { ServiceVisual } from "@/components/services/service-visual";
import { buttonClassNames } from "@/components/ui/button";
import type { Service } from "@/types/service";

import { cx } from "@/lib/utils/cx";

type ServiceDetailProps = {
  service: Service;
  panelId?: string;
  className?: string;
  compact?: boolean;
  titleId?: string;
};

export function ServiceDetail({
  className,
  compact = false,
  panelId,
  service,
  titleId,
}: ServiceDetailProps) {
  const visibleAspects = service.aspectosIncluidos.slice(0, 3);

  return (
    <div
      id={panelId}
      aria-labelledby={titleId}
      role={panelId ? "region" : undefined}
      className={cx(
        "space-y-6 border border-[#9fb6c6] bg-[linear-gradient(155deg,rgba(248,251,253,0.94),rgba(230,239,245,0.94)_62%,rgba(218,230,237,0.96))] p-5 motion-safe:animate-[fade-in_220ms_ease-out]",
        !compact && "sm:p-6 lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]",
        compact && "p-4 sm:p-5",
        className,
      )}
    >
      <ServiceVisual compact={compact} />

      <div className="space-y-4">
        <div className="space-y-3 border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            {compact ? "Detalle del servicio" : "Detalle del servicio activo"}
          </p>
          <h3
            id={titleId}
            className={cx(
              "display-title font-semibold text-foreground",
              compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-[2rem]",
            )}
          >
            {service.nombre}
          </h3>
          <p className="text-sm leading-7 text-text-muted sm:text-base">
            {service.descripcionCompleta}
          </p>
        </div>

        <div className="space-y-2 border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            Beneficio principal
          </p>
          <p className="text-base font-medium leading-7 text-primary">{service.beneficioPrincipal}</p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            Aspectos incluidos
          </p>
          <ul className="space-y-2 border-l border-border pl-4 text-sm leading-7 text-text-muted">
            {visibleAspects.map((aspect) => (
              <li key={aspect}>{aspect}</li>
            ))}
          </ul>
        </div>
      </div>

      <Link
        href="#contacto"
        className={buttonClassNames({
          className:
            "min-h-12 w-full justify-center rounded-none border-[#1f3f4c] px-4 text-center !text-white shadow-none sm:w-auto",
        })}
      >
        Consultar este servicio
      </Link>
    </div>
  );
}

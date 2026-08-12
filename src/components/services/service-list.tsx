import type { ReactNode } from "react";

import type { Service } from "@/types/service";

import { cx } from "@/lib/utils/cx";

type ServiceListProps = {
  services: Service[];
  selectedServiceId: string;
  desktopPanelId: string;
  onSelect: (serviceId: string) => void;
  renderMobileDetail: (service: Service) => ReactNode;
};

export function ServiceList({
  desktopPanelId,
  onSelect,
  renderMobileDetail,
  selectedServiceId,
  services,
}: ServiceListProps) {
  return (
    <>
      <ol className="hidden border-y border-border lg:block">
        {services.map((service, index) => {
          const isSelected = service.id === selectedServiceId;
          const desktopButtonId = `servicio-trigger-escritorio-${service.id}`;

          return (
            <li
              key={service.id}
              className={cx(
                "border-b border-border last:border-b-0",
                isSelected &&
                  "bg-[linear-gradient(90deg,rgba(46,107,140,0.1),rgba(46,107,140,0.02)_42%,transparent)]",
              )}
            >
              <button
                id={desktopButtonId}
                type="button"
                aria-controls={desktopPanelId}
                aria-expanded={isSelected}
                aria-pressed={isSelected}
                className={cx(
                  "group grid w-full gap-3 px-0 py-5 text-left outline-none transition duration-200",
                  "focus-visible:rounded-none focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3",
                  "hover:bg-[linear-gradient(90deg,rgba(31,63,76,0.04),transparent_38%)]",
                  "sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-5",
                )}
                onClick={() => onSelect(service.id)}
              >
                <div className="text-sm font-semibold tracking-[0.2em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0 space-y-2">
                  <div className="flex items-start justify-between gap-4 border-b border-border/75 pb-3">
                    <div className="space-y-2">
                      <h3 className="max-w-xl text-lg font-semibold text-foreground sm:text-[1.15rem]">
                        {service.nombre}
                      </h3>
                      <p className="max-w-xl text-sm leading-7 text-text-muted">
                        {service.beneficioPrincipal}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      {isSelected ? (
                        <span className="border border-accent/35 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent">
                          Activo
                        </span>
                      ) : null}
                      <span
                        aria-hidden="true"
                        className={cx(
                          "text-base text-primary transition duration-200 motion-safe:group-hover:translate-x-0.5",
                          isSelected && "translate-x-0.5",
                        )}
                      >
                        &gt;
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      <ol className="border-y border-border lg:hidden">
        {services.map((service, index) => {
          const isSelected = service.id === selectedServiceId;
          const panelId = `servicio-panel-movil-${service.id}`;
          const buttonId = `servicio-trigger-movil-${service.id}`;

          return (
            <li key={service.id} className="border-b border-border last:border-b-0">
              <button
                id={buttonId}
                type="button"
                aria-controls={panelId}
                aria-expanded={isSelected}
                aria-pressed={isSelected}
                className={cx(
                  "group grid w-full gap-3 px-0 py-5 text-left outline-none transition duration-200",
                  "focus-visible:rounded-none focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3",
                  isSelected &&
                    "bg-[linear-gradient(90deg,rgba(46,107,140,0.08),rgba(46,107,140,0.02)_48%,transparent)]",
                )}
                onClick={() => onSelect(service.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-2">
                    <p className="text-sm font-semibold tracking-[0.2em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-lg font-semibold text-foreground">{service.nombre}</h3>
                    <p className="text-sm leading-7 text-text-muted">{service.beneficioPrincipal}</p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cx(
                      "mt-1 shrink-0 text-base text-primary transition duration-200",
                      isSelected ? "rotate-90" : "",
                    )}
                  >
                    &gt;
                  </span>
                </div>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cx(
                  "overflow-hidden transition-[max-height,opacity,margin] duration-200 ease-out motion-reduce:transition-none",
                  isSelected ? "mt-1 max-h-[64rem] opacity-100" : "max-h-0 opacity-0",
                )}
              >
                {isSelected ? (
                  <div className="pb-5 motion-safe:animate-[fade-in_220ms_ease-out]">
                    {renderMobileDetail(service)}
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

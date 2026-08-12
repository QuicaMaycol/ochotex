"use client";

import { useState } from "react";

import { ServiceDetail } from "@/components/services/service-detail";
import { ServiceList } from "@/components/services/service-list";
import type { Service } from "@/types/service";

type ServicesExplorerProps = {
  services: Service[];
};

export function ServicesExplorer({ services }: ServicesExplorerProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0]?.id ?? "");

  const selectedService =
    services.find((service) => service.id === selectedServiceId) ?? services[0] ?? null;

  if (!selectedService) {
    return null;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)] lg:items-start">
      <div className="space-y-5">
        <div className="rounded-[1.4rem] border border-[#c6d5df] bg-[linear-gradient(180deg,rgba(246,250,252,0.98),rgba(233,241,246,0.96))] px-4 py-4 shadow-[0_12px_28px_rgba(16,34,48,0.05)]">
          <p className="max-w-xl text-sm leading-7 text-text-muted">
            Revisa los servicios disponibles y explora el detalle de cada alternativa sin salir de
            esta misma sección.
          </p>
        </div>

        <ServiceList
          desktopPanelId="servicio-panel-escritorio"
          onSelect={setSelectedServiceId}
          renderMobileDetail={(service) => (
            <ServiceDetail
              compact
              service={service}
              titleId={`servicio-panel-movil-titulo-${service.id}`}
            />
          )}
          selectedServiceId={selectedService.id}
          services={services}
        />
      </div>

      <div className="hidden lg:block">
        <ServiceDetail
          key={selectedService.id}
          panelId="servicio-panel-escritorio"
          service={selectedService}
          titleId={`servicio-panel-escritorio-titulo-${selectedService.id}`}
        />
      </div>
    </div>
  );
}

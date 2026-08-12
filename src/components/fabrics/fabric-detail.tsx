import Link from "next/link";

import type { Fabric } from "@/types/fabric";

import { FabricSwatch } from "@/components/fabrics/fabric-swatch";
import { buttonClassNames } from "@/components/ui/button";
import { cx } from "@/lib/utils/cx";

type FabricDetailProps = {
  fabric: Fabric;
  compact?: boolean;
  className?: string;
  panelId?: string;
};

function getAvailabilityTone(disponibilidad: Fabric["disponibilidad"]) {
  switch (disponibilidad) {
    case "disponible":
      return "text-success";
    case "bajo-pedido":
      return "text-accent";
    case "agotada":
      return "text-error";
    default:
      return "text-secondary";
  }
}

export function FabricDetail({ className, compact = false, fabric, panelId }: FabricDetailProps) {
  return (
    <div
      id={panelId}
      role={panelId ? "region" : undefined}
      className={cx(
        "space-y-5 border border-[color:var(--accent-soft)]/34 bg-[rgba(247,251,253,0.98)] p-5 motion-safe:animate-[fade-in_220ms_ease-out]",
        !compact && "lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]",
        className,
      )}
    >
      <FabricSwatch fabric={fabric} className={compact ? "aspect-[16/10]" : "aspect-[5/4]"} />

      <div className="space-y-4">
        <div className="space-y-3 border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            Tela seleccionada
          </p>
          <div className="space-y-2">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-secondary">
              {fabric.codigo}
            </p>
            <h3 className="display-title text-2xl font-semibold text-foreground sm:text-[2rem]">
              {fabric.nombre}
            </h3>
          </div>
          <p className="text-sm leading-7 text-text-muted sm:text-base">{fabric.descripcion}</p>
        </div>

        <dl className="grid gap-3 text-sm leading-7 text-text-muted">
          <div>
            <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
              Categoria
            </dt>
            <dd>{fabric.categoria.nombre}</dd>
          </div>
          <div>
            <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
              Composicion
            </dt>
            <dd>{fabric.composicion}</dd>
          </div>
          {fabric.gramaje ? (
            <div>
              <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
                Gramaje
              </dt>
              <dd>{fabric.gramaje}</dd>
            </div>
          ) : null}
          {fabric.ancho ? (
            <div>
              <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
                Ancho
              </dt>
              <dd>{fabric.ancho}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
              Disponibilidad
            </dt>
            <dd className={cx("font-medium", getAvailabilityTone(fabric.disponibilidad))}>
              {fabric.disponibilidad}
            </dd>
          </div>
        </dl>

        <div className="space-y-3 border-t border-border pt-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
              Colores de referencia
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {fabric.colores.map((color) => (
                <span
                  key={color}
                  className="border border-[color:var(--border-strong)]/72 bg-white px-3 py-1 text-xs font-medium text-text-muted"
                >
                  {color}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
              Usos recomendados
            </p>
            <ul className="mt-2 space-y-2 border-l border-border pl-4 text-sm leading-7 text-text-muted">
              {fabric.usosRecomendados.map((use) => (
                <li key={use}>{use}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Link
        href="#contacto"
        className={buttonClassNames({
          className:
            "min-h-12 w-full justify-center rounded-none border-[#1f3f4c] px-4 text-center !text-white shadow-none sm:w-auto",
        })}
      >
        Consultar esta tela
      </Link>
    </div>
  );
}

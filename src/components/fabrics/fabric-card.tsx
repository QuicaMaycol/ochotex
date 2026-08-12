import type { Fabric } from "@/types/fabric";

import { FabricSwatch } from "@/components/fabrics/fabric-swatch";
import { cx } from "@/lib/utils/cx";

type FabricCardProps = {
  fabric: Fabric;
  selected: boolean;
  onSelect: (fabricId: string) => void;
  detailPanelId?: string;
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

export function FabricCard({ detailPanelId, fabric, onSelect, selected }: FabricCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-controls={detailPanelId}
      className={cx(
        "group flex h-full w-full flex-col overflow-hidden border bg-[rgba(244,248,250,0.96)] text-left",
        "transition duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3",
        "motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_10px_24px_rgba(22,28,34,0.06)]",
        selected
          ? "border-[color:var(--accent-soft)] shadow-[0_10px_24px_rgba(12,22,28,0.22)]"
          : "border-[color:var(--accent-soft)]/26 motion-safe:hover:border-[color:var(--accent-soft)]/52",
      )}
      onClick={() => onSelect(fabric.id)}
    >
      <FabricSwatch fabric={fabric} />

      <div className="flex flex-1 flex-col gap-4 px-4 py-4 sm:px-5">
        <div className="flex items-start justify-between gap-4 border-b border-border/80 pb-3">
          <div className="min-w-0 space-y-2">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-secondary">
              {fabric.codigo}
            </p>
            <h3 className="text-lg font-semibold leading-6 text-foreground">{fabric.nombre}</h3>
          </div>

          <span
            aria-hidden="true"
            className={cx(
              "shrink-0 pt-0.5 text-sm text-primary transition duration-200 motion-safe:group-hover:translate-x-0.5",
              selected && "translate-x-0.5",
            )}
          >
            &gt;
          </span>
        </div>

        <dl className="grid gap-3 text-sm leading-6 text-text-muted">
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
          <div>
            <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
              Uso principal
            </dt>
            <dd>{fabric.usosRecomendados[0] ?? "Pendiente"}</dd>
          </div>
          <div>
            <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary">
              Disponibilidad
            </dt>
            <dd className={cx("font-medium", getAvailabilityTone(fabric.disponibilidad))}>
              {fabric.disponibilidad}
            </dd>
          </div>
        </dl>
      </div>
    </button>
  );
}

"use client";

import type { LineaDemo, LineaItemDemo } from "@/types/linea";

import { cx } from "@/lib/utils/cx";

type FabricTypeSelectorProps = {
  linea: LineaDemo;
  selectedItemId: string;
  onSelect: (itemId: string) => void;
};

export function FabricTypeSelector({ linea, onSelect, selectedItemId }: FabricTypeSelectorProps) {
  if (linea.items.length === 0) {
    return (
      <div className="border border-dashed border-white/14 bg-white/[0.03] px-4 py-5 text-sm leading-7 text-white/70">
        {linea.informacionPendiente ?? "Informacion por confirmar"}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
      {linea.items.map((item: LineaItemDemo) => {
        const isActive = item.id === selectedItemId;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-pressed={isActive}
            className={cx(
              "space-y-2 border px-4 py-4 text-left transition duration-200",
              "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
              isActive
                ? "border-white/62 bg-white/12"
                : "border-white/12 bg-white/[0.03] hover:border-white/28 hover:bg-white/[0.06]",
            )}
          >
            <h3 className="text-base font-semibold text-white">{item.name}</h3>
            <p className="text-sm leading-6 text-white/68">{item.description}</p>
          </button>
        );
      })}
    </div>
  );
}

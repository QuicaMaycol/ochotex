"use client";

import type { LineaDemo } from "@/types/linea";

import { cx } from "@/lib/utils/cx";

type LineSelectorProps = {
  lineas: LineaDemo[];
  selectedLineaId: string;
  onSelect: (lineaId: string) => void;
};

export function LineSelector({ lineas, onSelect, selectedLineaId }: LineSelectorProps) {
  return (
    <div className="flex flex-wrap justify-start gap-2 lg:justify-end">
      {lineas.map((linea) => {
        const isActive = linea.id === selectedLineaId;

        return (
          <button
            key={linea.id}
            type="button"
            onClick={() => onSelect(linea.id)}
            aria-pressed={isActive}
            className={cx(
              "inline-flex min-h-11 items-center border px-4 py-2 text-sm font-medium transition duration-200",
              "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
              isActive
                ? "border-white/58 bg-white text-[#0d1720]"
                : "border-white/16 bg-white/6 text-white/82 hover:border-white/36 hover:bg-white/10",
            )}
          >
            {linea.name}
          </button>
        );
      })}
    </div>
  );
}

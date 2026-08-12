"use client";

import { useMemo, useState } from "react";

import type { FabricCoverFlowItem } from "@/types/showcase";

import { cx } from "@/lib/utils/cx";

type FabricCoverFlowProps = {
  items: FabricCoverFlowItem[];
};

const colorToneClasses = [
  "bg-[#1f3f4c]",
  "bg-[#8e9aa2]",
  "bg-[#d4c2aa]",
  "bg-[#23262b]",
];

export function FabricCoverFlow({ items }: FabricCoverFlowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  if (items.length === 0) {
    return null;
  }

  const activeItem = items[activeIndex];

  function showPreviousItem() {
    setActiveIndex((currentIndex) => (currentIndex - 1 + items.length) % items.length);
  }

  function showNextItem() {
    setActiveIndex((currentIndex) => (currentIndex + 1) % items.length);
  }

  function selectItem(index: number) {
    setActiveIndex(index);
  }

  return (
    <div className="space-y-6 border border-[color:var(--accent-soft)]/30 bg-[rgba(255,255,255,0.08)] p-5 text-[color:var(--text-on-dark)] sm:p-6" aria-label="Explorador demostrativo de telas">
      <div className="flex flex-col gap-4 border-b border-[color:var(--accent-soft)]/24 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--text-soft-on-dark)]">
            Explorador visual demostrativo
          </p>
          <h3 className="display-title text-2xl font-semibold text-[color:var(--text-on-dark)] sm:text-[2rem]">
            Dos familias textiles en vista Cover Flow
          </h3>
          <p className="text-sm leading-7 text-[color:var(--text-muted-on-dark)] sm:text-base">
            Este bloque muestra tipos de tela y colores de referencia en una interfaz demostrativa.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={showPreviousItem}
            aria-label="Mostrar tipo de tela anterior"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/26 bg-white/12 text-[color:var(--text-on-dark)] shadow-sm hover:border-white/40 hover:bg-white/16 focus-visible:rounded-full"
          >
            &lt;
          </button>
          <button
            type="button"
            onClick={showNextItem}
            aria-label="Mostrar siguiente tipo de tela"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/26 bg-white/12 text-[color:var(--text-on-dark)] shadow-sm hover:border-white/40 hover:bg-white/16 focus-visible:rounded-full"
          >
            &gt;
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_minmax(20rem,0.92fr)] xl:items-center">
        <div className="relative min-h-[22rem] overflow-hidden border border-[color:var(--accent-soft)]/28 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(224,236,243,0.12))] px-4 py-6 sm:min-h-[25rem]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[linear-gradient(90deg,transparent,rgba(31,63,76,0.14),transparent)]"
          />
          {items.map((item, index) => {
            const offset = index - activeIndex;
            const isActive = offset === 0;
            const translateX = offset * 30;
            const rotateY = offset * -28;
            const scale = isActive ? 1 : 0.84;
            const opacity = isActive ? 1 : 0.56;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectItem(index)}
                aria-pressed={isActive}
                aria-label={`Ver ${item.nombre}`}
                className={cx(
                  "absolute left-1/2 top-1/2 w-[min(18rem,82vw)] -translate-y-1/2 border bg-[rgba(247,251,253,0.98)] p-4 text-left shadow-[0_12px_30px_rgba(7,16,23,0.28)]",
                  "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2e6b8c]",
                  prefersReducedMotion ? "transition-none" : "transition-[transform,opacity,border-color,box-shadow] duration-500 ease-out",
                  isActive ? "z-30 border-primary/22" : "z-10 border-border/80 hover:border-primary/18",
                )}
                style={{
                  transform: `translate(calc(-50% + ${translateX}%)) translateY(-50%) perspective(1200px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                }}
              >
                <div className="space-y-4">
                  <div className="space-y-2 border-b border-border pb-4">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-secondary">
                      {item.categoria}
                    </p>
                    <h4 className="text-xl font-semibold text-foreground">{item.nombre}</h4>
                    <p className="text-sm leading-6 text-text-muted">{item.descripcion}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      {item.colores.map((color, colorIndex) => (
                        <div
                          key={color}
                          className="border border-border/80 bg-white/74 p-2"
                        >
                          <div className={cx("h-10 w-full", colorToneClasses[colorIndex % colorToneClasses.length])} />
                          <p className="mt-2 text-xs font-medium text-text-muted">{color}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-5 border border-[color:var(--accent-soft)]/28 bg-[rgba(255,255,255,0.1)] p-5 sm:p-6">
          <div aria-live="polite" className="space-y-3 border-b border-[color:var(--accent-soft)]/24 pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--text-soft-on-dark)]">
              Tipo activo
            </p>
            <h4 className="display-title text-2xl font-semibold text-[color:var(--text-on-dark)]">
              {activeItem.nombre}
            </h4>
            <p className="text-sm leading-7 text-[color:var(--text-muted-on-dark)] sm:text-base">{activeItem.descripcion}</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--text-soft-on-dark)]">
              Colores de referencia
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {activeItem.colores.map((color, colorIndex) => (
                <div key={color} className="flex items-center gap-3 border border-white/16 bg-white/9 px-3 py-3">
                  <span
                    aria-hidden="true"
                    className={cx("h-5 w-5 shrink-0 border border-black/5", colorToneClasses[colorIndex % colorToneClasses.length])}
                  />
                  <span className="text-sm text-[color:var(--text-muted-on-dark)]">{color}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm leading-7 text-[color:var(--text-muted-on-dark)]">{activeItem.nota}</p>

          <div className="flex flex-wrap gap-2">
            {items.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectItem(index)}
                  aria-pressed={isActive}
                  className={cx(
                    "inline-flex min-h-11 items-center border px-3 py-2 text-sm transition duration-200",
                    "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2e6b8c]",
                    isActive
                      ? "border-primary bg-primary text-white"
                      : "border-white/18 bg-white/10 text-[color:var(--text-on-dark)] hover:border-white/34 hover:bg-white/14",
                  )}
                >
                  {item.categoria}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { LineaColorDemo } from "@/types/linea";

import { cx } from "@/lib/utils/cx";

type FabricColorCoverflowProps = {
  colorCards: LineaColorDemo[];
  activeLabel: string;
};

function getToneOverlayClass(tono: LineaColorDemo["tono"]) {
  switch (tono) {
    case "arena":
      return "bg-[linear-gradient(180deg,rgba(212,194,170,0.14),rgba(212,194,170,0.34))]";
    case "gris":
      return "bg-[linear-gradient(180deg,rgba(118,133,143,0.12),rgba(118,133,143,0.3))]";
    case "marfil":
      return "bg-[linear-gradient(180deg,rgba(241,237,226,0.12),rgba(241,237,226,0.26))]";
    default:
      return "bg-[linear-gradient(180deg,rgba(31,63,76,0.14),rgba(31,63,76,0.34))]";
  }
}

export function FabricColorCoverflow({ activeLabel, colorCards }: FabricColorCoverflowProps) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateMotionPreference() {
      setPrefersReducedMotion(mediaQuery.matches);
    }

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  const activeColor = colorCards[selectedColorIndex] ?? null;

  if (!activeColor || colorCards.length === 0) {
    return (
      <div className="border border-dashed border-white/14 bg-white/[0.03] px-4 py-5 text-sm leading-7 text-white/70">
        Informacion por confirmar
      </div>
    );
  }

  function selectColor(index: number) {
    setSelectedColorIndex(index);
  }

  function showPreviousColor() {
    setSelectedColorIndex((currentIndex) => (currentIndex - 1 + colorCards.length) % colorCards.length);
  }

  function showNextColor() {
    setSelectedColorIndex((currentIndex) => (currentIndex + 1) % colorCards.length);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPreviousColor();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNextColor();
    }
  }

  return (
    <div className="space-y-5" onKeyDown={handleKeyDown}>
      <div className="border border-white/12 bg-white/[0.03] px-4 py-4">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/54">
          Tipo activo
        </p>
        <h3 className="mt-2 text-lg font-semibold text-white">{activeLabel}</h3>
        <p className="mt-2 text-sm leading-7 text-white/68">
          Los colores mostrados a continuacion son demostrativos y deben reemplazarse cuando existan referencias confirmadas.
        </p>
      </div>

      <div className="relative overflow-hidden px-12 py-3 sm:px-14">
        <button
          type="button"
          onClick={showPreviousColor}
          aria-label="Mostrar color anterior"
          className="absolute left-0 top-1/2 z-20 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center border border-white/16 bg-white/[0.06] text-white transition duration-200 hover:border-white/32 hover:bg-white/[0.12] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
        >
          &lt;
        </button>

        <div className="relative mx-auto h-[20rem] max-w-[20rem] [perspective:1400px] sm:h-[24rem] sm:max-w-[24rem]">
          <div className="absolute inset-0 [transform-style:preserve-3d]">
            {colorCards.map((color, index) => {
              const offset = index - selectedColorIndex;
              const absOffset = Math.abs(offset);
              const translateX = offset * 34;
              const translateZ = absOffset === 0 ? 90 : absOffset === 1 ? 0 : -90;
              const rotateY = offset * -28;
              const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.76;
              const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.62 : 0.28;
              const isActive = index === selectedColorIndex;

              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => selectColor(index)}
                  aria-pressed={isActive}
                  aria-label={`Mostrar ${color.nombre}`}
                  className={cx(
                    "absolute left-1/2 top-1/2 flex h-[16rem] w-[12rem] -translate-y-1/2 flex-col justify-end overflow-hidden border bg-[#13202a] text-left shadow-[0_18px_42px_rgba(0,0,0,0.3)] sm:h-[18rem] sm:w-[13.5rem]",
                    "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
                    prefersReducedMotion ? "transition-none" : "transition-[transform,opacity,border-color] duration-500 ease-out",
                    isActive ? "z-30 border-white/36" : "z-10 border-white/12 hover:border-white/24",
                  )}
                  style={{
                    transform: `translate(calc(-50% + ${translateX}%)) translateY(-50%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                  }}
                >
                  {color.imageSrc ? (
                    <Image
                      src={color.imageSrc}
                      alt={color.imageAlt ?? color.nombre}
                      fill
                      sizes="(max-width: 640px) 216px, 260px"
                      className="object-cover"
                    />
                  ) : null}
                  <div className={cx("absolute inset-0", getToneOverlayClass(color.tono))} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,19,0.12),rgba(8,14,19,0.24)_54%,rgba(8,14,19,0.72)_100%)]" />
                  <div className="relative z-10 border-t border-white/12 bg-black/22 px-4 py-4 backdrop-blur-[1px]">
                    <p className="text-sm font-semibold text-white">{color.nombre}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/56">Muestra de color</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={showNextColor}
          aria-label="Mostrar color siguiente"
          className="absolute right-0 top-1/2 z-20 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center border border-white/16 bg-white/[0.06] text-white transition duration-200 hover:border-white/32 hover:bg-white/[0.12] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
        >
          &gt;
        </button>
      </div>

      <div className="flex items-center justify-center gap-2">
        {colorCards.map((color, index) => {
          const isActive = index === selectedColorIndex;

          return (
            <button
              key={`${color.id}-indicator`}
              type="button"
              onClick={() => selectColor(index)}
              aria-label={`Ir al color ${index + 1}`}
              aria-pressed={isActive}
              className={cx(
                "h-2.5 rounded-full transition-all duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
                isActive ? "w-9 bg-white" : "w-2.5 bg-white/34 hover:bg-white/58",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

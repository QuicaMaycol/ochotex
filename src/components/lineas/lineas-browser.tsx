"use client";

import Link from "next/link";

import type { LineaDemo } from "@/types/linea";

import { LineasCarousel } from "@/components/lineas/lineas-carousel";

type LineasBrowserProps = {
  lineas: LineaDemo[];
};

export function LineasBrowser({ lineas }: LineasBrowserProps) {
  if (lineas.length === 0) {
    return (
      <div className="border border-dashed border-[#c7d2da] bg-white px-5 py-6 text-sm leading-7 text-[#435665]">
        No hay lineas demostrativas disponibles en este momento.
      </div>
    );
  }

  return (
    <section
      id="explorador-lineas"
      className="space-y-8 border-t border-[#d7e0e6] pt-8 sm:space-y-10"
      aria-labelledby="lineas-explorador-titulo"
    >
      <nav
        aria-label="Ruta de exploracion de lineas"
        className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#5d7180]"
      >
        <Link
          href="/"
          className="transition-colors duration-200 hover:text-[#143246] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1d4963]"
        >
          Inicio
        </Link>
        <span aria-hidden="true" className="text-[#8fa2af]">
          /
        </span>
        <span className="font-medium text-[#143246]">Lineas</span>
      </nav>

      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="h-px flex-1 bg-[#c9d5dc]" />
        <h2
          id="lineas-explorador-titulo"
          className="text-center text-lg font-semibold uppercase tracking-[0.26em] text-[#143246] sm:text-xl"
        >
          Nuestras lineas
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-[#c9d5dc]" />
      </div>

      <div className="relative left-1/2 w-[min(96vw,110rem)] -translate-x-1/2">
        <LineasCarousel lineas={lineas} />
      </div>
    </section>
  );
}

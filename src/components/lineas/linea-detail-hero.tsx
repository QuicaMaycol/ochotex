import Image from "next/image";
import Link from "next/link";

import type { LineaDemo } from "@/types/linea";

import { getLineaHref } from "@/data/lineas";

type LineaDetailHeroProps = {
  linea: LineaDemo;
};

export function LineaDetailHero({ linea }: LineaDetailHeroProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] border border-white/14 bg-[#122b3b]">
      <Image
        src={linea.image}
        alt={linea.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,18,25,0.84)_0%,rgba(9,18,25,0.6)_46%,rgba(9,18,25,0.44)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,18,25,0.22)_0%,rgba(9,18,25,0.3)_34%,rgba(9,18,25,0.68)_100%)]" />

      <div className="relative z-10 space-y-8 px-5 py-8 text-white sm:px-7 sm:py-10 lg:px-10 lg:py-12">
        <nav aria-label="Breadcrumb de linea" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/72">
          <Link
            href="/"
            className="transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/lineas"
            className="transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Lineas
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-white">{linea.name}</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/68">Linea textil</p>
          <h1 className="display-title text-4xl font-semibold leading-[0.96] text-white sm:text-5xl">
            {linea.name}
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/84 sm:text-lg">
            {linea.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="#contacto"
            className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-pill)] border border-white/18 bg-white/14 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:border-white/36 hover:bg-white/20 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Consultar
          </Link>
          <Link
            href={`${getLineaHref(linea.slug)}#articulos`}
            className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-pill)] border border-white/26 bg-white px-5 py-3 text-sm font-semibold text-[#143246] transition duration-200 hover:border-white hover:bg-[#eef4f7] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Ver productos
          </Link>
        </div>
      </div>
    </section>
  );
}

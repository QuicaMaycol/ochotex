"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { Fabric } from "@/types/fabric";

import { FabricSwatch } from "@/components/fabrics/fabric-swatch";
import { buttonClassNames } from "@/components/ui/button";
import { cx } from "@/lib/utils/cx";

type FeaturedFabricCard = {
  fabric: Fabric;
  sensation: string;
};

type FeaturedFabricsCarouselProps = {
  items: FeaturedFabricCard[];
  note: string;
};

const dragThreshold = 6;

function getAvailabilityLabel(availability: Fabric["disponibilidad"]) {
  switch (availability) {
    case "bajo-pedido":
      return "Bajo pedido";
    case "proximamente":
      return "Próximamente";
    case "agotada":
      return "Agotada";
    default:
      return "Disponible";
  }
}

export function FeaturedFabricsCarousel({ items, note }: FeaturedFabricsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateMotionPreference() {
      setPrefersReducedMotion(mediaQuery.matches);
    }

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  function scrollByCard(direction: 1 | -1) {
    const container = scrollRef.current;
    if (!container) {
      return;
    }

    const card = container.querySelector<HTMLElement>("[data-featured-fabric-card]");
    const distance = card ? card.offsetWidth + 20 : container.clientWidth * 0.85;

    container.scrollBy({
      left: direction * distance,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    const container = scrollRef.current;
    if (!container) {
      return;
    }

    pointerIdRef.current = event.pointerId;
    dragStartXRef.current = event.clientX;
    dragStartScrollLeftRef.current = container.scrollLeft;
    setIsDragging(false);
    container.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const container = scrollRef.current;
    if (!container || pointerIdRef.current !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - dragStartXRef.current;

    if (Math.abs(deltaX) > dragThreshold) {
      setIsDragging(true);
    }

    container.scrollLeft = dragStartScrollLeftRef.current - deltaX;
  }

  function releasePointer(event: React.PointerEvent<HTMLDivElement>) {
    const container = scrollRef.current;
    if (!container || pointerIdRef.current !== event.pointerId) {
      return;
    }

    if (container.hasPointerCapture(event.pointerId)) {
      container.releasePointerCapture(event.pointerId);
    }

    window.setTimeout(() => {
      setIsDragging(false);
    }, 0);
    pointerIdRef.current = null;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm leading-7 text-[color:var(--text-muted-on-dark)]">{note}</p>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Ver tela destacada anterior"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/18 bg-white/8 text-[color:var(--text-on-dark)] hover:border-white/34 hover:bg-white/12 focus-visible:rounded-full"
          >
            &lt;
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Ver siguiente tela destacada"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/18 bg-white/8 text-[color:var(--text-on-dark)] hover:border-white/34 hover:bg-white/12 focus-visible:rounded-full"
          >
            &gt;
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className={cx(
          "flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={releasePointer}
        onPointerCancel={releasePointer}
      >
        {items.map(({ fabric, sensation }) => (
          <article
            key={fabric.id}
            data-featured-fabric-card
            className="group w-[84vw] max-w-[24rem] shrink-0 snap-start overflow-hidden rounded-[1.7rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] shadow-[0_20px_38px_rgba(5,14,22,0.16)] sm:w-[26rem]"
          >
            <div className="relative">
              <FabricSwatch
                fabric={fabric}
                className="aspect-[5/4] border-b border-white/10 bg-[#dfe8ee] transition-transform duration-300 ease-out group-hover:scale-[1.01] motion-reduce:transition-none"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,26,0)_0%,rgba(8,18,26,0.08)_54%,rgba(8,18,26,0.34)_100%)]" />
            </div>

            <div className="space-y-4 px-5 py-5 text-[color:var(--text-on-dark)]">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
                    {fabric.categoria.nombre}
                  </p>
                  <span className="rounded-full border border-white/14 bg-white/8 px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[color:var(--text-soft-on-dark)]">
                    {note}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-[color:var(--text-on-dark)]">{fabric.nombre}</h3>
              </div>

              <dl className="grid gap-3 text-sm leading-7">
                <div>
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
                    Sensación y uso recomendado
                  </dt>
                  <dd className="mt-1 text-[color:var(--text-muted-on-dark)]">
                    {sensation} Uso recomendado: {fabric.usosRecomendados[0] ?? "Aplicaciones textiles"}.
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
                    Composición
                  </dt>
                  <dd className="mt-1 text-[color:var(--text-muted-on-dark)]">{fabric.composicion}</dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
                    Disponibilidad
                  </dt>
                  <dd className="mt-1 text-[color:var(--text-muted-on-dark)]">
                    {getAvailabilityLabel(fabric.disponibilidad)}
                  </dd>
                </div>
              </dl>

              <Link
                href="#productos"
                onClick={(event) => {
                  if (isDragging) {
                    event.preventDefault();
                  }
                }}
                className={buttonClassNames({
                  className:
                    "w-full justify-center rounded-none border-white/16 bg-white/10 text-[color:var(--text-on-dark)] shadow-none hover:border-white/28 hover:bg-white/14 hover:text-[color:var(--text-on-dark)]",
                })}
              >
                Ver tela
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

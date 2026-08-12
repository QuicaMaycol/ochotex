"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import type { LineaDemo } from "@/types/linea";

import { getLineaHref } from "@/data/lineas";
import { cx } from "@/lib/utils/cx";

type LineasCarouselProps = {
  lineas: LineaDemo[];
};

const autoAdvanceMs = 10000;
const transitionMs = 680;
const dragThresholdPx = 8;

export function LineasCarousel({ lineas }: LineasCarouselProps) {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const pointerTargetRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const draggedRef = useRef(false);
  const [itemSpan, setItemSpan] = useState(0);
  const [activeIndex, setActiveIndex] = useState(() => lineas.length);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const duplicatedLineas = useMemo(() => [...lineas, ...lineas, ...lineas], [lineas]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
    };
  }, []);

  useLayoutEffect(() => {
    function updateMeasurements() {
      if (!trackRef.current) {
        return;
      }

      const firstCard = trackRef.current.querySelector<HTMLElement>("[data-linea-card='true']");
      if (!firstCard) {
        return;
      }

      const trackStyles = window.getComputedStyle(trackRef.current);
      const gap = Number.parseFloat(trackStyles.columnGap || trackStyles.gap || "0");
      setItemSpan(firstCard.getBoundingClientRect().width + gap);
    }

    updateMeasurements();
    window.addEventListener("resize", updateMeasurements);

    return () => {
      window.removeEventListener("resize", updateMeasurements);
    };
  }, [duplicatedLineas.length]);

  function clearAutoAdvance() {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  const scheduleAutoAdvance = useCallback(() => {
    clearAutoAdvance();

    if (prefersReducedMotion || isPaused || isDragging || lineas.length < 2) {
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setActiveIndex((currentIndex) => currentIndex - 1);
    }, autoAdvanceMs);
  }, [isDragging, isPaused, lineas.length, prefersReducedMotion]);

  useEffect(() => {
    scheduleAutoAdvance();

    return () => {
      clearAutoAdvance();
    };
  }, [scheduleAutoAdvance]);

  function normalizeIndex(nextIndex: number) {
    if (lineas.length === 0) {
      return nextIndex;
    }

    if (nextIndex < lineas.length) {
      return nextIndex + lineas.length;
    }

    if (nextIndex >= lineas.length * 2) {
      return nextIndex - lineas.length;
    }

    return nextIndex;
  }

  function handleTransitionEnd() {
    const normalizedIndex = normalizeIndex(activeIndex);

    if (normalizedIndex !== activeIndex) {
      setIsResetting(true);
      setActiveIndex(normalizedIndex);
    }
  }

  useEffect(() => {
    if (!isResetting) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setIsResetting(false);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isResetting]);

  function stepTo(direction: 1 | -1) {
    setActiveIndex((currentIndex) => currentIndex - direction);
    scheduleAutoAdvance();
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    pointerIdRef.current = event.pointerId;
    pointerTargetRef.current = event.currentTarget;
    dragStartXRef.current = event.clientX;
    dragOffsetRef.current = 0;
    draggedRef.current = false;
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) {
      return;
    }

    const nextOffset = event.clientX - dragStartXRef.current;

    if (!isDragging && Math.abs(nextOffset) > dragThresholdPx) {
      draggedRef.current = true;
      setIsDragging(true);
      setIsPaused(true);
      pointerTargetRef.current?.setPointerCapture(event.pointerId);
    }

    if (!isDragging && !draggedRef.current) {
      return;
    }

    dragOffsetRef.current = nextOffset;
    setDragOffset(nextOffset);
  }

  function finishDrag() {
    const threshold = itemSpan > 0 ? itemSpan * 0.18 : 48;
    const nextOffset = dragOffsetRef.current;

    setIsDragging(false);
    setDragOffset(0);
    dragOffsetRef.current = 0;
    setIsPaused(false);

    if (nextOffset <= -threshold) {
      setActiveIndex((currentIndex) => currentIndex + 1);
    } else if (nextOffset >= threshold) {
      setActiveIndex((currentIndex) => currentIndex - 1);
    }
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) {
      return;
    }

    if (isDragging) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    pointerIdRef.current = null;
    pointerTargetRef.current = null;

    if (isDragging) {
      finishDrag();
      scheduleAutoAdvance();
      return;
    }

    draggedRef.current = false;
  }

  function handlePointerCancel(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) {
      return;
    }

    if (isDragging) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    pointerIdRef.current = null;
    pointerTargetRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
    dragOffsetRef.current = 0;
    setIsPaused(false);
    draggedRef.current = false;
    scheduleAutoAdvance();
  }

  const translateX = -(activeIndex * itemSpan) + dragOffset;

  return (
    <div className="relative space-y-4">
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => stepTo(-1)}
          aria-label="Mostrar linea anterior"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#c7d4dc] bg-white/92 text-[#143246] shadow-[0_10px_20px_rgba(20,44,64,0.08)] transition-colors duration-200 hover:border-[#91a9b9] hover:bg-white focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#1d4963]"
        >
          &lt;
        </button>
        <button
          type="button"
          onClick={() => stepTo(1)}
          aria-label="Mostrar linea siguiente"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#c7d4dc] bg-white/92 text-[#143246] shadow-[0_10px_20px_rgba(20,44,64,0.08)] transition-colors duration-200 hover:border-[#91a9b9] hover:bg-white focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#1d4963]"
        >
          &gt;
        </button>
      </div>

      <div
        className="overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div
          ref={trackRef}
          className="flex gap-4 touch-pan-y select-none"
          style={{
            transform: `translate3d(${Number.isFinite(translateX) ? translateX : 0}px, 0, 0)`,
            transition:
              isDragging || isResetting
                ? "none"
                : prefersReducedMotion
                  ? "transform 240ms ease-out"
                  : `transform ${transitionMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {duplicatedLineas.map((linea, index) => (
            <Link
              key={`${linea.id}-${index}`}
              data-linea-card="true"
              href={getLineaHref(linea.slug)}
              draggable={false}
              onPointerUpCapture={(event) => {
                if (
                  draggedRef.current ||
                  pointerIdRef.current !== event.pointerId ||
                  event.pointerType === "touch"
                ) {
                  return;
                }

                event.preventDefault();
                router.push(getLineaHref(linea.slug));
              }}
              onClick={(event) => {
                if (draggedRef.current) {
                  event.preventDefault();
                  draggedRef.current = false;
                  return;
                }

                if (
                  event.defaultPrevented ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                ) {
                  return;
                }

                event.preventDefault();
                router.push(getLineaHref(linea.slug));
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  router.push(getLineaHref(linea.slug));
                }
              }}
              className={cx(
                "group relative isolate min-w-0 shrink-0 overflow-hidden rounded-[1.5rem] border border-white/70 bg-[#dfe6eb] shadow-[0_20px_38px_rgba(18,43,59,0.12)]",
                "aspect-[0.98/1] min-h-[20rem] basis-full sm:basis-[calc((100%-0.9rem)/2)] lg:basis-[calc((100%-1.8rem)/3)] xl:basis-[calc((100%-3rem)/5)]",
                "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#1d4963]",
              )}
              aria-label={`Abrir la linea ${linea.name}`}
            >
              <Image
                src={linea.image}
                alt={linea.imageAlt}
                fill
                sizes="(max-width: 639px) 96vw, (max-width: 1023px) 48vw, (max-width: 1279px) 32vw, 19vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,15,22,0.06),rgba(8,15,22,0.12)_46%,rgba(8,15,22,0.56)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 z-10 space-y-2 border-t border-white/14 bg-[#143246]/88 px-4 py-4 backdrop-blur-[1px]">
                <p className="text-[0.95rem] font-semibold uppercase tracking-[0.16em] text-white">
                  {linea.name}
                </p>
                {linea.description ? (
                  <p className="text-sm leading-6 text-white/84 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
                    {linea.description}
                  </p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

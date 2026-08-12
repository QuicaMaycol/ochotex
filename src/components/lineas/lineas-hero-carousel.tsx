"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { LineaCarouselSlide } from "@/types/linea-carousel";

import { cx } from "@/lib/utils/cx";

type LineasHeroCarouselProps = {
  slides: LineaCarouselSlide[];
  id?: string;
  headingLevel?: "h1" | "h2";
  footerNote?: string;
  mobileIndicatorsPosition?: "side" | "bottom";
};

const slideDurationMs = 10000;
const progressTickMs = 100;

export function LineasHeroCarousel({
  slides,
  id,
  headingLevel = "h1",
  footerNote = "Imagenes demostrativas locales integradas para la estructura visual de Lineas.",
  mobileIndicatorsPosition = "side",
}: LineasHeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const progressIntervalRef = useRef<number | null>(null);
  const slideTimeoutRef = useRef<number | null>(null);
  const HeadingTag = headingLevel;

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

  useEffect(() => {
    if (progressIntervalRef.current) {
      window.clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }

    if (slideTimeoutRef.current) {
      window.clearTimeout(slideTimeoutRef.current);
      slideTimeoutRef.current = null;
    }

    const resetProgressTimeout = window.setTimeout(() => {
      setProgress(0);
    }, 0);

    if (prefersReducedMotion || slides.length < 2) {
      return () => {
        window.clearTimeout(resetProgressTimeout);
      };
    }

    const startedAt = Date.now();

    progressIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const nextProgress = Math.min((elapsed / slideDurationMs) * 100, 100);
      setProgress(nextProgress);
    }, progressTickMs);

    slideTimeoutRef.current = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, slideDurationMs);

    return () => {
      window.clearTimeout(resetProgressTimeout);

      if (progressIntervalRef.current) {
        window.clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }

      if (slideTimeoutRef.current) {
        window.clearTimeout(slideTimeoutRef.current);
        slideTimeoutRef.current = null;
      }
    };
  }, [activeIndex, cycleKey, prefersReducedMotion, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const activeSlide = slides[activeIndex];

  function selectSlide(index: number) {
    setActiveIndex(index);
    setCycleKey((currentKey) => currentKey + 1);
  }

  return (
    <section
      id={id}
      className="relative isolate min-h-[30rem] overflow-hidden border-y border-border/60 bg-[#0d1720] sm:min-h-[35rem] lg:min-h-[39rem]"
      aria-label="Carrusel visual de lineas demostrativas"
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;

        return (
          <div
            key={slide.id}
            className={cx(
              "absolute inset-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
              isActive ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
            )}
            aria-hidden={!isActive}
          >
            <Image
              src={slide.imageSrc}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={cx(
                "object-cover transition-transform duration-[1200ms] ease-out motion-reduce:transition-none",
                isActive ? "scale-[1.035]" : "scale-100",
              )}
            />
          </div>
        );
      })}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,12,17,0.82)_0%,rgba(7,12,17,0.58)_42%,rgba(7,12,17,0.34)_66%,rgba(7,12,17,0.52)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,17,0.26)_0%,rgba(7,12,17,0.08)_26%,rgba(7,12,17,0.5)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[30rem] w-full max-w-[var(--container-width)] items-stretch px-4 py-8 sm:min-h-[35rem] sm:px-6 sm:py-10 lg:min-h-[39rem] lg:px-8 lg:py-12">
        <div className="flex w-full flex-col justify-between gap-8">
          <div className="max-w-[40rem] space-y-5 pt-4 sm:pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/72">
              {activeSlide.categoria}
            </p>

            <div
              key={`${activeSlide.id}-content`}
              className="max-w-[34rem] space-y-4 motion-safe:animate-[fade-in_420ms_ease-out]"
            >
              <HeadingTag className="display-title text-4xl font-semibold leading-[0.96] text-white sm:text-5xl lg:text-[4.2rem]">
                {activeSlide.titulo}
              </HeadingTag>
              <p className="max-w-[32rem] text-sm leading-7 text-white/78 sm:text-base">
                {activeSlide.descripcion}
              </p>
              <Link
                href={activeSlide.accionHref}
                className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-pill)] border border-white/22 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:border-white/40 hover:bg-white/16 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                {activeSlide.accionLabel}
              </Link>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div className="max-w-md text-xs leading-6 text-white/60">
              {footerNote}
            </div>

            <div className="hidden flex-col items-end gap-3 lg:flex">
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => selectSlide(index)}
                    aria-label={`Mostrar slide ${String(index + 1).padStart(2, "0")}: ${slide.titulo}`}
                    aria-pressed={isActive}
                    className={cx(
                      "group flex min-h-11 items-center gap-3 text-right text-white/72 transition duration-200",
                      "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
                      isActive ? "text-white" : "hover:text-white",
                    )}
                  >
                    <span
                      className={cx(
                        "h-px w-10 transition duration-200",
                        isActive ? "bg-white" : "bg-white/36 group-hover:bg-white/56",
                      )}
                    />
                    <span className="text-sm font-semibold">{String(index + 1).padStart(2, "0")}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div
        className={cx(
          "absolute z-10 flex gap-3 lg:hidden",
          mobileIndicatorsPosition === "bottom"
            ? "inset-x-4 bottom-6 justify-end"
            : "right-4 top-1/2 flex-col -translate-y-1/2",
        )}
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={`${slide.id}-mobile-indicator`}
              type="button"
              onClick={() => selectSlide(index)}
              aria-label={`Mostrar slide ${String(index + 1).padStart(2, "0")}: ${slide.titulo}`}
              aria-pressed={isActive}
              className={cx(
                "inline-flex min-h-11 min-w-11 items-center justify-center border text-sm font-semibold text-white transition duration-200",
                "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
                mobileIndicatorsPosition === "bottom" ? "rounded-full px-4" : "",
                isActive
                  ? "border-white/60 bg-white/16"
                  : "border-white/24 bg-black/14 hover:border-white/44 hover:bg-white/10",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 h-1 bg-white/12">
        <div
          className="h-full bg-[linear-gradient(90deg,#d9b56a,#ffffff)] transition-[width] duration-100 ease-linear motion-reduce:transition-none"
          style={{ width: `${prefersReducedMotion ? 0 : progress}%` }}
        />
      </div>
    </section>
  );
}

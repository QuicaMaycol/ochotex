"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import type { HeroSlide } from "@/data/hero-slides";

import { buttonClassNames } from "@/components/ui/button";
import { cx } from "@/lib/utils/cx";

type HeroTimeMachineProps = {
  slides: HeroSlide[];
  id?: string;
};

const AUTO_ADVANCE_MS = 6000;
const SWIPE_THRESHOLD = 48;

const springTransition = {
  type: "spring",
  stiffness: 120,
  damping: 24,
  mass: 0.9,
} as const;

export function HeroTimeMachine({ slides, id = "inicio" }: HeroTimeMachineProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const displayIndex = hoveredIndex ?? activeIndex;

  useEffect(() => {
    if (prefersReducedMotion || isPaused || slides.length < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(intervalId);
  }, [isPaused, prefersReducedMotion, slides.length]);

  const stackedSlides = useMemo(() => {
    return slides.map((slide, index) => {
      const relativeIndex = (index - displayIndex + slides.length) % slides.length;
      return { slide, index, relativeIndex };
    });
  }, [displayIndex, slides]);

  function activateSlide(index: number) {
    setActiveIndex(index);
    setHoveredIndex(null);
  }

  function goToPrevious() {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
    setHoveredIndex(null);
  }

  function goToNext() {
    setActiveIndex((current) => (current + 1) % slides.length);
    setHoveredIndex(null);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
      return;
    }

    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrevious();
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      activateSlide(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      activateSlide(slides.length - 1);
    }
  }

  function handleTouchStart(event: React.TouchEvent<HTMLElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLElement>) {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;

    if (startX === null || endX === null) {
      return;
    }

    const deltaX = endX - startX;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD) {
      return;
    }

    if (deltaX < 0) {
      goToNext();
      return;
    }

    goToPrevious();
  }

  return (
    <section
      id={id}
      aria-labelledby="inicio-introduccion"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setHoveredIndex(null);
      }}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
          setHoveredIndex(null);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative isolate min-h-[75svh] overflow-hidden bg-[#0b1722] text-white outline-none"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(191,222,209,0.12),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(243,195,180,0.12),transparent_24%)]" />

      <div className="absolute inset-0">
        {stackedSlides
          .sort((left, right) => right.relativeIndex - left.relativeIndex)
          .map(({ slide, index, relativeIndex }) => {
            const isActive = index === displayIndex;
            const clampedDepth = Math.min(relativeIndex, 3);
            const xOffset = prefersReducedMotion ? 0 : clampedDepth * 42;
            const scale = prefersReducedMotion ? 1 : 1 - clampedDepth * 0.035;
            const opacity = isActive ? 1 : Math.max(0.18, 0.58 - clampedDepth * 0.12);

            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  x: xOffset,
                  scale,
                  opacity,
                }}
                transition={prefersReducedMotion ? { duration: 0 } : springTransition}
                className="absolute inset-0 origin-center"
                style={{ zIndex: slides.length - relativeIndex }}
                aria-hidden={!isActive}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,16,24,0.9)_0%,rgba(8,22,33,0.74)_34%,rgba(8,22,33,0.26)_64%,rgba(8,22,33,0.1)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,28,0.18)_0%,rgba(8,19,28,0.04)_32%,rgba(8,19,28,0.42)_100%)]" />
                {!isActive ? (
                  <div className="absolute inset-0 border-l border-white/10 bg-[linear-gradient(90deg,rgba(255,255,255,0.02),transparent_40%)]" />
                ) : null}
              </motion.div>
            );
          })}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[75svh] w-full max-w-[var(--container-width)] flex-col px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="grid min-h-[75svh] flex-1 gap-8 lg:grid-cols-[minmax(0,1fr)_8rem] lg:items-center">
          <div className="flex max-w-[40rem] flex-col justify-center gap-6 pt-4 sm:pt-6 lg:gap-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={slides[displayIndex]?.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
                transition={prefersReducedMotion ? { duration: 0 } : springTransition}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/78 backdrop-blur-sm">
                    {slides[displayIndex]?.badge}
                  </span>
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/62">
                    {String(displayIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                  </span>
                </div>

                <h1
                  id="inicio-introduccion"
                  className="display-title max-w-[16ch] text-4xl font-semibold leading-[0.94] text-white sm:text-5xl lg:text-[4.3rem]"
                >
                  {slides[displayIndex]?.title}
                </h1>

                <p className="max-w-[34rem] text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
                  {slides[displayIndex]?.description}
                </p>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href={slides[displayIndex]?.actionHref ?? "#productos"}
                    className={buttonClassNames({
                      className:
                        "w-full justify-center sm:w-auto sm:min-w-[14rem] border-white/20 bg-white text-[#0f2434] hover:border-white hover:bg-white/92 hover:text-[#0f2434]",
                    })}
                  >
                    {slides[displayIndex]?.actionLabel}
                  </Link>
                  <Link
                    href="#buscar"
                    className={buttonClassNames({
                      variant: "secondary",
                      className:
                        "w-full justify-center border-white/18 bg-white/10 text-white hover:border-white/32 hover:bg-white/14 hover:text-white sm:w-auto sm:min-w-[12rem]",
                    })}
                  >
                    Ir al buscador
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden lg:flex lg:justify-end">
            <div className="flex h-[22rem] flex-col items-end justify-center gap-3">
              <div className="mr-[0.35rem] h-14 w-px bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,0.5),rgba(255,255,255,0.08))]" />
              {slides.map((slide, index) => {
                const isActive = index === displayIndex;
                const isHovered = index === hoveredIndex;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onFocus={() => setHoveredIndex(index)}
                    onClick={() => activateSlide(index)}
                    className="group flex items-center gap-3 text-right outline-none"
                    aria-label={`Mostrar banner ${slide.timelineLabel}`}
                    aria-pressed={isActive}
                  >
                    <motion.span
                      animate={{
                        width: isActive || isHovered ? 52 : 24,
                        opacity: isActive ? 1 : 0.45,
                      }}
                      transition={prefersReducedMotion ? { duration: 0 } : springTransition}
                      className={cx(
                        "h-px bg-white/74",
                        !isActive && !isHovered && "bg-white/36 group-hover:bg-white/52",
                      )}
                    />
                    <motion.span
                      animate={{
                        x: isActive ? 0 : isHovered ? -2 : 0,
                        opacity: isActive || isHovered ? 1 : 0.6,
                      }}
                      transition={prefersReducedMotion ? { duration: 0 } : springTransition}
                      className={cx(
                        "text-sm font-semibold tracking-[0.08em] text-white/72",
                        isActive && "text-white",
                      )}
                    >
                      {slide.timelineLabel}
                    </motion.span>
                  </button>
                );
              })}
              <div className="mr-[0.35rem] h-14 w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.5),rgba(255,255,255,0))]" />
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 lg:hidden">
          <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {slides.map((slide, index) => {
              const isActive = index === displayIndex;

              return (
                <button
                  key={`${slide.id}-mobile`}
                  type="button"
                  onClick={() => activateSlide(index)}
                  className={cx(
                    "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 py-2 text-sm font-semibold transition duration-200",
                    "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
                    isActive
                      ? "border-white/46 bg-white/16 text-white"
                      : "border-white/18 bg-white/8 text-white/72 hover:border-white/34 hover:bg-white/12 hover:text-white",
                  )}
                  aria-label={`Mostrar banner ${slide.timelineLabel}`}
                  aria-pressed={isActive}
                >
                  {slide.timelineLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

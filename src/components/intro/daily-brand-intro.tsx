"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { cx } from "@/lib/utils/cx";

const introStorageKey = "8tex_intro_last_seen";
const introPreviewEventName = "8tex:intro-preview";
const textileThreads = [
  { left: "8%", top: "14%", width: "18rem", delay: "0ms" },
  { left: "64%", top: "20%", width: "14rem", delay: "180ms" },
  { left: "14%", top: "64%", width: "16rem", delay: "120ms" },
  { left: "58%", top: "72%", width: "20rem", delay: "260ms" },
];
const spiralOrbits = [
  { size: "10rem", opacity: "0.28", delay: "0ms" },
  { size: "15rem", opacity: "0.2", delay: "90ms" },
  { size: "21rem", opacity: "0.14", delay: "180ms" },
];
const spiralFlares = [
  { left: "18%", top: "34%", delay: "0ms" },
  { left: "76%", top: "28%", delay: "120ms" },
  { left: "32%", top: "78%", delay: "220ms" },
  { left: "72%", top: "72%", delay: "320ms" },
];

function getLocalDateStamp() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

type IntroPhase = "visible" | "closing" | "hidden";

export function DailyBrandIntro() {
  const [phase, setPhase] = useState<IntroPhase>("visible");
  const closeTimeoutRef = useRef<number | null>(null);
  const hideTimeoutRef = useRef<number | null>(null);
  const skipButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const introDuration = prefersReducedMotion ? 120 : 1800;
  const closingDuration = prefersReducedMotion ? 80 : 1400;

  const clearIntroTimers = useCallback(() => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    if (hideTimeoutRef.current) {
      window.clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  }, []);

  const releaseFocusToPage = useCallback(() => {
    const mainElement = document.getElementById("contenido-principal");

    if (mainElement instanceof HTMLElement) {
      mainElement.setAttribute("tabindex", "-1");
      mainElement.focus({ preventScroll: true });
      window.setTimeout(() => {
        mainElement.removeAttribute("tabindex");
      }, 0);
      return;
    }

    previousActiveElementRef.current?.focus();
  }, []);

  const closeIntro = useCallback(() => {
    if (typeof document === "undefined") {
      return;
    }

    clearIntroTimers();

    document.documentElement.setAttribute("data-brand-intro", "skip");

    try {
      window.localStorage.setItem(introStorageKey, getLocalDateStamp());
    } catch {
      // Si localStorage falla, la pagina debe seguir funcionando sin bloquearse.
    }

    setPhase((currentPhase) => (currentPhase === "hidden" ? currentPhase : "closing"));

    hideTimeoutRef.current = window.setTimeout(() => {
      setPhase("hidden");
      document.body.style.removeProperty("overflow");
      releaseFocusToPage();
    }, closingDuration);
  }, [clearIntroTimers, closingDuration, releaseFocusToPage]);

  const openIntro = useCallback(() => {
    if (typeof document === "undefined") {
      return;
    }

    clearIntroTimers();
    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.documentElement.setAttribute("data-brand-intro", "show");
    document.body.style.overflow = "hidden";
    setPhase("visible");

    window.setTimeout(() => {
      skipButtonRef.current?.focus({ preventScroll: true });
    }, 0);

    closeTimeoutRef.current = window.setTimeout(() => {
      closeIntro();
    }, introDuration);
  }, [clearIntroTimers, closeIntro, introDuration]);

  useEffect(() => {
    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const introMode = document.documentElement.getAttribute("data-brand-intro");

    if (introMode !== "show") {
      document.body.style.removeProperty("overflow");
      hideTimeoutRef.current = window.setTimeout(() => {
        setPhase("hidden");
      }, 0);
      return;
    }

    document.body.style.overflow = "hidden";
    skipButtonRef.current?.focus({ preventScroll: true });

    closeTimeoutRef.current = window.setTimeout(() => {
      closeIntro();
    }, introDuration);

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeIntro();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      clearIntroTimers();
      document.body.style.removeProperty("overflow");
    };
  }, [clearIntroTimers, closeIntro, introDuration]);

  useEffect(() => {
    function handleIntroPreview() {
      openIntro();
    }

    window.addEventListener(introPreviewEventName, handleIntroPreview);

    return () => {
      window.removeEventListener(introPreviewEventName, handleIntroPreview);
    };
  }, [openIntro]);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      className={cx(
        "daily-brand-intro fixed inset-0 z-[90] overflow-hidden",
        phase === "closing" ? "pointer-events-none" : "",
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-brand-intro-title"
    >
      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.16),transparent_24%),radial-gradient(circle_at_76%_18%,rgba(143,106,45,0.18),transparent_22%),linear-gradient(135deg,rgba(31,63,76,0.94),rgba(19,31,39,0.97)_48%,rgba(8,14,19,0.99))]",
          "transition duration-[1400ms]",
          phase === "closing" ? "scale-[1.04] blur-[4px]" : "scale-100 blur-0",
        )}
      />
      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-0 opacity-85 transition duration-[1400ms]",
          "bg-[repeating-linear-gradient(118deg,rgba(255,255,255,0.04)_0_18px,transparent_18px_38px),repeating-linear-gradient(0deg,rgba(145,203,188,0.08)_0_1px,transparent_1px_10px)]",
          phase === "closing" ? "blur-[10px] opacity-60" : "blur-[16px]",
        )}
      />
      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,16,0.22),rgba(7,12,16,0.54))] transition duration-[1400ms]",
          phase === "closing" ? "opacity-70" : "opacity-100",
        )}
      />

      <div aria-hidden="true" className="absolute inset-0">
        {textileThreads.map((thread) => (
          <span
            key={`${thread.left}-${thread.top}`}
            className={cx(
              "absolute h-px rounded-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.36),rgba(247,215,131,0.58),transparent)] opacity-40 blur-[0.6px]",
              "motion-safe:animate-[fade-in_800ms_ease-out]",
              phase === "closing"
                ? "scale-[0.78] opacity-0 transition duration-[700ms]"
                : "scale-100 transition duration-500",
            )}
            style={{
              left: thread.left,
              top: thread.top,
              width: thread.width,
              animationDelay: thread.delay,
              transform: "rotate(-12deg)",
            }}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-0 transition duration-[1400ms]",
          phase === "closing" ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,210,118,0.34),transparent_18%),radial-gradient(circle_at_center,rgba(255,255,255,0.14),transparent_42%)]" />
        {spiralOrbits.map((orbit) => (
          <span
            key={orbit.size}
            className={cx(
              "absolute left-1/2 top-1/2 rounded-full border border-[#f0cf7d]/55",
              "shadow-[0_0_32px_rgba(240,207,125,0.12)]",
              "transition duration-[1100ms]",
              phase === "closing"
                ? "scale-100 opacity-100 motion-safe:animate-[spin_2400ms_linear_infinite]"
                : "scale-50 opacity-0",
            )}
            style={{
              width: orbit.size,
              height: orbit.size,
              marginLeft: `calc(${orbit.size} / -2)`,
              marginTop: `calc(${orbit.size} / -2)`,
              opacity: phase === "closing" ? orbit.opacity : "0",
              animationDelay: orbit.delay,
            }}
          />
        ))}
        {spiralFlares.map((flare) => (
          <span
            key={`${flare.left}-${flare.top}`}
            className={cx(
              "absolute h-2.5 w-2.5 rounded-full bg-[#ffe8ab] blur-[1px] shadow-[0_0_22px_rgba(250,220,136,0.95)]",
              "transition duration-[900ms]",
              phase === "closing"
                ? "translate-x-0 translate-y-0 opacity-100 motion-safe:animate-[pulse_1100ms_ease-in-out_infinite]"
                : "translate-y-4 opacity-0",
            )}
            style={{
              left: flare.left,
              top: flare.top,
              animationDelay: flare.delay,
            }}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-y-0 left-0 w-[52%] origin-left bg-[linear-gradient(90deg,rgba(8,14,19,0.98),rgba(16,29,38,0.95)_54%,rgba(143,106,45,0.22)_100%)]",
          "border-r border-white/10 shadow-[18px_0_48px_rgba(6,10,14,0.4)] transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          phase === "closing"
            ? "translate-x-[-112%] opacity-100 delay-[520ms]"
            : "translate-x-0 opacity-0",
        )}
      />
      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-y-0 right-0 w-[52%] origin-right bg-[linear-gradient(270deg,rgba(8,14,19,0.98),rgba(16,29,38,0.95)_54%,rgba(143,106,45,0.22)_100%)]",
          "border-l border-white/10 shadow-[-18px_0_48px_rgba(6,10,14,0.4)] transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          phase === "closing"
            ? "translate-x-[112%] opacity-100 delay-[520ms]"
            : "translate-x-0 opacity-0",
        )}
      />

      <div
        className={cx(
          "relative flex min-h-screen items-center justify-center px-6 py-10 transition duration-[1200ms]",
          phase === "closing" ? "opacity-100" : "opacity-100",
        )}
      >
        <div className="w-full max-w-[32rem] text-center">
          <div
            className={cx(
              "relative space-y-6 overflow-hidden rounded-[1.6rem] border border-white/12 bg-white/6 px-6 py-8 backdrop-blur-[2px] sm:px-8",
              "motion-safe:animate-[fade-in_420ms_ease-out]",
              phase === "closing"
                ? "border-[#f0cf7d]/25 bg-white/[0.03] shadow-[0_0_120px_rgba(240,207,125,0.12)]"
                : "",
            )}
          >
            <div
              aria-hidden="true"
              className={cx(
                "absolute inset-x-[14%] top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.62),transparent)] transition duration-700",
                phase === "closing" ? "opacity-0" : "opacity-100",
              )}
            />

            <BrandLogo
              className={cx(
                "relative z-10 mx-auto w-[12rem] transition duration-[1100ms] sm:w-[14rem]",
                phase === "closing"
                  ? "scale-[0.2] rotate-[480deg] opacity-0 blur-[1px]"
                  : "translate-y-0 opacity-100",
              )}
              imageClassName={cx(
                "drop-shadow-[0_10px_30px_rgba(7,12,16,0.35)]",
                phase === "closing" ? "drop-shadow-[0_0_38px_rgba(255,232,171,0.55)]" : "",
              )}
              sizes="(max-width: 640px) 192px, 224px"
              priority
            />

            <div
              className={cx(
                "relative z-10 space-y-3 transition delay-100 duration-[900ms]",
                phase === "closing"
                  ? "scale-[0.72] translate-y-1 opacity-0 blur-[1px]"
                  : "translate-y-0 opacity-100",
              )}
            >
              <p
                id="daily-brand-intro-title"
                className="display-title text-2xl font-semibold text-white sm:text-[2rem]"
              >
                Donde nacen las futuras tendencias
              </p>
            </div>

            <div
              aria-hidden="true"
              className={cx(
                "pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full",
                "bg-[conic-gradient(from_45deg,rgba(255,255,255,0)_0deg,rgba(255,227,156,0.9)_66deg,rgba(255,255,255,0)_160deg,rgba(255,227,156,0.72)_248deg,rgba(255,255,255,0)_360deg)]",
                "transition duration-[1000ms]",
                phase === "closing"
                  ? "scale-[2.1] rotate-[420deg] opacity-100 blur-[1px]"
                  : "scale-50 opacity-0",
              )}
            />
            <div
              aria-hidden="true"
              className={cx(
                "pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f5d58d]/20 transition duration-[1100ms]",
                phase === "closing" ? "scale-100 opacity-100" : "scale-75 opacity-0",
              )}
            />

            <div className="pt-1">
              <button
                ref={skipButtonRef}
                type="button"
                onClick={closeIntro}
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-pill)] border border-white/28 px-4 py-2 text-sm font-medium text-white/92 transition duration-200 hover:border-white/44 hover:bg-white/10 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                Omitir
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

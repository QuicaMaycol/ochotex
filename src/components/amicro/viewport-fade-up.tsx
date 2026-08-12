"use client";

import { useEffect, useRef, useState } from "react";

import { FadeUp } from "@/components/amicro/fade-up";

type ViewportFadeUpProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
};

export function ViewportFadeUp({
  children,
  className,
  delay,
  duration,
  yOffset,
}: ViewportFadeUpProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      setReduceMotion(mediaQuery.matches);
    };

    updateMotion();
    mediaQuery.addEventListener("change", updateMotion);

    return () => {
      mediaQuery.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (reduceMotion || hasEntered) {
      return;
    }

    const node = containerRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.18 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [hasEntered, reduceMotion]);

  return (
    <div ref={containerRef} className={className}>
      {reduceMotion ? (
        <div>{children}</div>
      ) : hasEntered ? (
        <FadeUp delay={delay} duration={duration} yOffset={yOffset}>
          {children}
        </FadeUp>
      ) : (
        <div className="translate-y-4 opacity-0">{children}</div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

import { TiltCard } from "@/components/amicro/tilt-card";
import { cx } from "@/lib/utils/cx";

type InnovationTiltCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function InnovationTiltCard({ children, className }: InnovationTiltCardProps) {
  const [effectEnabled, setEffectEnabled] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const updateState = () => {
      setEffectEnabled(!motionQuery.matches && pointerQuery.matches);
    };

    updateState();
    motionQuery.addEventListener("change", updateState);
    pointerQuery.addEventListener("change", updateState);

    return () => {
      motionQuery.removeEventListener("change", updateState);
      pointerQuery.removeEventListener("change", updateState);
    };
  }, []);

  if (!effectEnabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <TiltCard
      maxTilt={5}
      className={cx("max-w-none aspect-auto !cursor-default", className)}
      cardClassName="h-auto rounded-none border-[color:var(--accent-soft)]/36 bg-[rgba(255,255,255,0.08)] p-0 shadow-none"
    >
      <div className="w-full [transform:translateZ(16px)]">{children}</div>
    </TiltCard>
  );
}

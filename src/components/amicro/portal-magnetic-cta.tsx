"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { MagneticButton } from "@/components/amicro/magnetic-button";
import { buttonClassNames } from "@/components/ui/button";
import { cx } from "@/lib/utils/cx";

type PortalMagneticCtaProps = {
  href: string;
  label: string;
};

export function PortalMagneticCta({ href, label }: PortalMagneticCtaProps) {
  const router = useRouter();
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

  const sharedClassName = buttonClassNames({
    className:
      "min-h-12 rounded-none px-4 shadow-none focus-visible:outline-primary hover:scale-100 active:scale-100",
  });

  if (!effectEnabled) {
    return (
      <button type="button" onClick={() => router.push(href)} className={sharedClassName}>
        {label}
      </button>
    );
  }

  return (
    <div className="inline-flex overflow-hidden p-1">
      <MagneticButton
        range={28}
        strength={0.18}
        onClick={() => router.push(href)}
        className={cx(sharedClassName, "rounded-none px-4 hover:scale-100")}
      >
        {label}
      </MagneticButton>
    </div>
  );
}

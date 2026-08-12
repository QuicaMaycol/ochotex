import type { ReactNode } from "react";

import { cx } from "@/lib/utils/cx";

type BadgeTone = "neutral" | "accent" | "success" | "warning" | "error";

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cx(
        "inline-flex min-h-8 items-center rounded-[var(--radius-pill)] border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
        tone === "neutral" && "border-border bg-white/75 text-text-muted",
        tone === "accent" && "border-accent/25 bg-accent/10 text-accent",
        tone === "success" && "border-success/25 bg-success/10 text-success",
        tone === "warning" && "border-warning/25 bg-warning/10 text-warning",
        tone === "error" && "border-error/25 bg-error/10 text-error",
        className,
      )}
    >
      {children}
    </span>
  );
}

import type { HTMLAttributes, ReactNode } from "react";

import { cx } from "@/lib/utils/cx";

type CardVariant = "default" | "muted" | "feature";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  variant?: CardVariant;
};

export function Card({
  children,
  className,
  variant = "default",
  ...props
}: CardProps) {
  return (
    <div
      className={cx(
        "rounded-[1.35rem] border p-6 transition duration-200",
        "motion-safe:hover:-translate-y-0.5",
        variant === "default" && "border-border bg-surface shadow-[var(--shadow-soft)]",
        variant === "muted" && "border-border bg-surface-muted/72 shadow-[var(--shadow-soft)]",
        variant === "feature" &&
          "border-primary/12 bg-[linear-gradient(145deg,rgba(247,251,253,0.95),rgba(234,241,246,0.94)_58%,rgba(221,233,241,0.96))] shadow-[var(--shadow-soft)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

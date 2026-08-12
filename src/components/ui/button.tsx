import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cx } from "@/lib/utils/cx";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
};

type ButtonClassOptions = {
  className?: string;
  variant?: ButtonVariant;
};

export function buttonClassNames({
  className,
  variant = "primary",
}: ButtonClassOptions = {}) {
  return cx(
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-pill)] border px-5 py-3 text-sm font-semibold tracking-[0.01em] shadow-sm",
    "transition duration-200 active:scale-[0.985] disabled:cursor-not-allowed",
    "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3",
    variant === "primary" &&
      "border-[#1f3f4c] bg-[#1f3f4c] !text-white hover:border-[#17323d] hover:bg-[#17323d] active:border-[#122832] active:bg-[#122832] focus-visible:outline-[#2e6b8c] disabled:border-[#49606b] disabled:bg-[#49606b] disabled:!text-white/85",
    variant === "secondary" &&
      "border-border bg-white/70 text-foreground hover:border-primary/30 hover:bg-surface-muted focus-visible:outline-primary disabled:opacity-60",
    className,
  );
}

export function Button({
  children,
  className,
  disabled,
  icon,
  iconPosition = "right",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  const iconNode = icon ? (
    <span
      aria-hidden="true"
      className="text-base transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
    >
      {icon}
    </span>
  ) : null;

  return (
    <button
      type={type}
      disabled={disabled}
      className={buttonClassNames({ className, variant })}
      {...props}
    >
      {iconPosition === "left" ? iconNode : null}
      <span>{children}</span>
      {iconPosition === "right" ? iconNode : null}
    </button>
  );
}

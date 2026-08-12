import type { InputHTMLAttributes, ReactNode } from "react";

import { cx } from "@/lib/utils/cx";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  helpText?: string;
  error?: string;
  hideLabel?: boolean;
  leadingVisual?: ReactNode;
  trailingVisual?: ReactNode;
};

export function TextField({
  className,
  error,
  helpText,
  hideLabel = false,
  id,
  label,
  leadingVisual,
  trailingVisual,
  ...props
}: TextFieldProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/\s+/g, "-")}`;
  const messageId = `${fieldId}-message`;

  return (
    <label className="grid gap-2" htmlFor={fieldId}>
      <span className={cx("text-sm font-medium text-foreground", hideLabel ? "sr-only" : "")}>
        {label}
      </span>
      <span className="relative block">
        {leadingVisual ? (
          <span className="pointer-events-none absolute inset-y-0 left-4 inline-flex items-center text-secondary">
            {leadingVisual}
          </span>
        ) : null}
        <input
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={helpText || error ? messageId : undefined}
          className={cx(
            "min-h-12 w-full rounded-[1.1rem] border bg-white px-4 text-sm text-foreground placeholder:text-secondary",
            "shadow-[0_10px_24px_rgba(22,28,34,0.05)] focus:bg-white focus:outline-none",
            "focus:border-primary focus:ring-2 focus:ring-primary/14",
            leadingVisual ? "pl-12" : "",
            trailingVisual ? "pr-14" : "",
            error ? "border-error/70 focus:border-error focus:ring-error/12" : "border-[color:var(--border-strong)]",
            className,
          )}
          {...props}
        />
        {trailingVisual ? (
          <span className="absolute inset-y-0 right-2 inline-flex items-center">
            {trailingVisual}
          </span>
        ) : null}
      </span>
      {error ? (
        <span id={messageId} className="text-sm text-error">
          {error}
        </span>
      ) : helpText ? (
        <span id={messageId} className="text-sm text-text-muted">
          {helpText}
        </span>
      ) : null}
    </label>
  );
}

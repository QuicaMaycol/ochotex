"use client";

import type { KeyboardEventHandler } from "react";

import { SearchIcon } from "@/components/navigation/header-icons";
import { TextField } from "@/components/ui/text-field";
import { cx } from "@/lib/utils/cx";

type SearchInputProps = {
  value: string;
  placeholder: string;
  helpText: string;
  onChange: (value: string) => void;
  onClear: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
};

export function SearchInput({
  helpText,
  onChange,
  onClear,
  onKeyDown,
  placeholder,
  value,
}: SearchInputProps) {
  const hasValue = value.trim().length > 0;

  return (
    <TextField
      id="catalog-search-input"
      label="Buscar en el catalogo"
      hideLabel
      autoComplete="off"
      spellCheck={false}
      value={value}
      placeholder={placeholder}
      helpText={helpText}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={onKeyDown}
      leadingVisual={<SearchIcon className="h-5 w-5" />}
      trailingVisual={
        hasValue ? (
          <button
            type="button"
            onClick={onClear}
            className={cx(
              "inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-transparent bg-transparent text-secondary",
              "hover:border-border hover:bg-surface-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
            )}
            aria-label="Limpiar busqueda"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              ×
            </span>
          </button>
        ) : null
      }
      className="min-h-14 text-base"
    />
  );
}

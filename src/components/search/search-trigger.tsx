"use client";

import { SearchIcon } from "@/components/navigation/header-icons";
import { cx } from "@/lib/utils/cx";

type SearchTriggerProps = {
  compact?: boolean;
};

export function SearchTrigger({ compact = false }: SearchTriggerProps) {
  function handleClick() {
    const searchSection = document.getElementById("buscar");
    const searchInput = document.getElementById("catalog-search-input") as HTMLInputElement | null;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function focusSearchInput() {
      searchInput?.focus({ preventScroll: true });
      if (searchInput) {
        searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);
      }
    }

    searchSection?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        focusSearchInput();
      });
    });

    window.setTimeout(focusSearchInput, prefersReducedMotion ? 0 : 320);
  }

  return (
    <div className={cx("relative", compact && "w-full")}>
      <button
        type="button"
        onClick={handleClick}
        aria-label={compact ? "Buscar en el sitio" : "Ir a la seccion principal de busqueda"}
        className={cx(
          "inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-border bg-white/85 px-4 py-2 text-sm font-medium text-foreground shadow-sm",
          "hover:border-primary/25 hover:bg-surface focus-visible:rounded-[var(--radius-pill)]",
          compact && "w-full justify-between rounded-2xl",
        )}
      >
        <span className="inline-flex items-center gap-2">
          <SearchIcon className="h-4 w-4" />
          <span className={cx(compact ? "inline" : "hidden min-[880px]:inline")}>Buscar</span>
        </span>
        {!compact ? <span className="sr-only">Ir a la seccion principal de busqueda</span> : null}
      </button>
    </div>
  );
}

"use client";

import type { KeyboardEvent } from "react";
import { useMemo, useState } from "react";

import { SearchInput } from "@/components/search/search-input";
import { SearchQuickActions } from "@/components/search/search-quick-actions";
import { SearchResults } from "@/components/search/search-results";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { searchQuickActions, searchSectionContent } from "@/data/search";
import { normalizeText } from "@/lib/utils/text";
import { searchCatalog } from "@/services/search.service";

export function CatalogSearch() {
  const [query, setQuery] = useState("");

  const trimmedQuery = query.trim();
  const normalizedQuery = normalizeText(query);
  const results = useMemo(
    () => (normalizedQuery.length >= 2 ? searchCatalog(query) : []),
    [normalizedQuery, query],
  );

  function focusInput() {
    const input = document.getElementById("catalog-search-input") as HTMLInputElement | null;
    input?.focus();
    input?.setSelectionRange(input.value.length, input.value.length);
  }

  function clearSearch() {
    setQuery("");
    requestAnimationFrame(() => {
      focusInput();
    });
  }

  function applyQuickAction(term: string) {
    setQuery(term);
    requestAnimationFrame(() => {
      focusInput();
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape" && trimmedQuery.length > 0) {
      event.preventDefault();
      clearSearch();
    }
  }

  return (
    <section id="buscar" className="anchor-section lg:-mx-4 xl:-mx-6">
      <Card
        variant="feature"
        className="space-y-7 rounded-[1.8rem] border-[color:var(--border-strong)]/52 bg-[linear-gradient(145deg,rgba(248,251,253,0.98),rgba(235,242,247,0.96)_48%,rgba(221,233,241,0.96))] px-5 py-6 shadow-[0_22px_42px_rgba(16,34,48,0.09)] sm:px-6 sm:py-7 lg:px-8 lg:py-8"
      >
        <SectionHeading
          eyebrow={searchSectionContent.eyebrow}
          title={searchSectionContent.title}
          description={searchSectionContent.description}
        />

        <div className="grid gap-6">
          <div className="rounded-[1.35rem] border border-white/50 bg-white/54 px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] sm:px-4">
            <SearchInput
              value={query}
              placeholder={searchSectionContent.placeholder}
              helpText={searchSectionContent.helpText}
              onChange={setQuery}
              onClear={clearSearch}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              Accesos rápidos
            </p>
            <SearchQuickActions actions={searchQuickActions} onSelect={applyQuickAction} />
          </div>

          <div className="rounded-[1.35rem] border border-white/38 bg-white/40 px-3 py-3 sm:px-4">
            <SearchResults
              query={query}
              results={results}
              onClear={clearSearch}
              idleHint={searchSectionContent.idleHint}
              emptyResultsNote={searchSectionContent.emptyResultsNote}
            />
          </div>
        </div>
      </Card>
    </section>
  );
}

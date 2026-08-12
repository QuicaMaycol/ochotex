"use client";

import { SearchResultItem } from "@/components/search/search-result-item";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { SearchResult } from "@/types/search";

type SearchResultsProps = {
  query: string;
  results: SearchResult[];
  isLoading?: boolean;
  onClear: () => void;
  idleHint: string;
  emptyResultsNote: string;
};

export function SearchResults({
  emptyResultsNote,
  idleHint,
  isLoading = false,
  onClear,
  query,
  results,
}: SearchResultsProps) {
  const trimmedQuery = query.trim();

  return (
    <div aria-live="polite" className="space-y-4">
      {!trimmedQuery ? (
        <Card variant="muted" className="bg-white/80">
          <p className="text-sm leading-6 text-text-muted">{idleHint}</p>
        </Card>
      ) : null}

      {trimmedQuery.length === 1 ? (
        <Card variant="muted" className="bg-white/80">
          <p className="text-sm leading-6 text-text-muted">Escribe al menos 2 caracteres.</p>
        </Card>
      ) : null}

      {isLoading ? (
        <Card variant="muted" className="bg-white/80">
          <p className="text-sm leading-6 text-text-muted">Buscando resultados...</p>
        </Card>
      ) : null}

      {trimmedQuery.length >= 2 && !isLoading && results.length === 0 ? (
        <Card className="bg-white/92">
          <div className="space-y-3">
            <p className="text-base font-semibold text-foreground">
              No encontramos coincidencias para &quot;{trimmedQuery}&quot;.
            </p>
            <p className="text-sm leading-6 text-text-muted">
              Prueba con nombre, composicion, categoria o uso. Tambien puedes limpiar la busqueda
              para volver al estado inicial.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="secondary" onClick={onClear}>
                Limpiar busqueda
              </Button>
              <Badge tone="neutral">{emptyResultsNote}</Badge>
            </div>
          </div>
        </Card>
      ) : null}

      {trimmedQuery.length >= 2 && !isLoading && results.length > 0 ? (
        <div className="space-y-4 motion-safe:animate-[fade-in_220ms_ease-out]">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-medium text-foreground">
              {results.length} resultado{results.length === 1 ? "" : "s"} para &quot;
              {trimmedQuery}&quot;.
            </p>
            <Badge tone="neutral">Resultados en telas y servicios</Badge>
          </div>
          <ul className="grid gap-4 lg:grid-cols-2">
            {results.map((result) => (
              <SearchResultItem key={`${result.tipo}-${result.id}`} result={result} />
            ))}
          </ul>
          <p className="text-sm leading-6 text-text-muted">{emptyResultsNote}</p>
        </div>
      ) : null}
    </div>
  );
}

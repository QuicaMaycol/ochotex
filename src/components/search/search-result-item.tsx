import { ArrowLink } from "@/components/ui/arrow-link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { SearchResult } from "@/types/search";

type SearchResultItemProps = {
  result: SearchResult;
};

export function SearchResultItem({ result }: SearchResultItemProps) {
  const actionLabel = result.tipo === "tela" ? "Ver en productos" : "Conocer servicio";

  return (
    <li className="list-none">
      <Card className="flex h-full flex-col gap-4 bg-white/92 p-5 motion-safe:hover:-translate-y-1">
        <div className="flex items-start justify-between gap-3">
          <Badge tone={result.tipo === "tela" ? "accent" : "success"}>
            {result.tipo === "tela" ? "Tela" : "Servicio"}
          </Badge>
          {result.imagen ? (
            <div
              aria-hidden="true"
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-muted/70 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-secondary"
            >
              {result.tipo}
            </div>
          ) : null}
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">{result.titulo}</h3>
          <p className="text-sm leading-6 text-text-muted">{result.descripcion}</p>
        </div>

        {result.tipo === "tela" ? (
          <div className="grid gap-2 text-sm text-text-muted">
            <p>
              <span className="font-medium text-foreground">Categoria:</span>{" "}
              {result.metadata?.categoria}
            </p>
            <p>
              <span className="font-medium text-foreground">Composicion:</span>{" "}
              {result.metadata?.composicion}
            </p>
            <p>
              <span className="font-medium text-foreground">Disponibilidad:</span>{" "}
              {result.metadata?.disponibilidad}
            </p>
          </div>
        ) : (
          <p className="text-sm leading-6 text-text-muted">
            <span className="font-medium text-foreground">Beneficio principal:</span>{" "}
            {result.metadata?.beneficioPrincipal}
          </p>
        )}

        <ArrowLink href={result.destino} className="mt-auto w-fit">
          {actionLabel}
        </ArrowLink>
      </Card>
    </li>
  );
}

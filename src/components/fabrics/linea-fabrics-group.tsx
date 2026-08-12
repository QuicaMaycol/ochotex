import type { ReactNode } from "react";

import type { Fabric } from "@/types/fabric";

import { FabricsGrid } from "@/components/fabrics/fabrics-grid";
import type { ProductLineaSummary } from "@/services/fabrics.service";
import { cx } from "@/lib/utils/cx";

type LineaFabricsGroupProps = {
  currentPage: number;
  desktopPanelId: string;
  fabrics: Fabric[];
  lineId: string;
  lineName?: string;
  onChangePage: (lineId: string, nextPage: number) => void;
  onSelect: (fabricId: string) => void;
  pageSize: number;
  renderMobileDetail: (fabric: Fabric) => ReactNode;
  selectedFabricId: string;
  summary?: ProductLineaSummary;
};

function buildPages(items: Fabric[], pageSize: number) {
  const pages: Fabric[][] = [];

  for (let index = 0; index < items.length; index += pageSize) {
    pages.push(items.slice(index, index + pageSize));
  }

  return pages;
}

export function LineaFabricsGroup({
  currentPage,
  desktopPanelId,
  fabrics,
  lineId,
  lineName,
  onChangePage,
  onSelect,
  pageSize,
  renderMobileDetail,
  selectedFabricId,
  summary,
}: LineaFabricsGroupProps) {
  const pages = buildPages(fabrics, pageSize);
  const totalPages = pages.length;
  const safePageIndex = Math.min(currentPage, Math.max(totalPages - 1, 0));
  const showControls = totalPages > 1;

  return (
    <section
      aria-labelledby={`linea-grupo-${lineId}`}
      className="space-y-5 border-t border-[color:var(--accent-soft)]/18 pt-6 first:border-t-0 first:pt-0"
    >
      <div className="flex flex-col gap-3 border-b border-[color:var(--accent-soft)]/16 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
            Linea textil
          </p>
          <h3
            id={`linea-grupo-${lineId}`}
            className="display-title text-2xl font-semibold text-[color:var(--text-on-dark)] sm:text-[2rem]"
          >
            {lineName ?? summary?.name ?? "Linea"}
          </h3>
          {summary?.description ? (
            <p className="max-w-3xl text-sm leading-7 text-[color:var(--text-muted-on-dark)] sm:text-base">
              {summary.description}
            </p>
          ) : null}
        </div>

        {showControls ? (
          <div className="flex items-center gap-3 self-start sm:self-end">
            <p className="text-sm font-medium text-[color:var(--text-muted-on-dark)]">
              Pagina {safePageIndex + 1} de {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChangePage(lineId, safePageIndex - 1)}
                disabled={safePageIndex === 0}
                aria-label={`Ver pagina anterior de ${lineName ?? summary?.name ?? "la linea"}`}
                className={cx(
                  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border bg-white/8 text-[color:var(--text-on-dark)] transition duration-200",
                  "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
                  safePageIndex === 0
                    ? "cursor-not-allowed border-white/8 text-[color:var(--text-soft-on-dark)]/55"
                    : "border-white/18 hover:border-white/34 hover:bg-white/12",
                )}
              >
                &lt;
              </button>
              <button
                type="button"
                onClick={() => onChangePage(lineId, safePageIndex + 1)}
                disabled={safePageIndex === totalPages - 1}
                aria-label={`Ver pagina siguiente de ${lineName ?? summary?.name ?? "la linea"}`}
                className={cx(
                  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border bg-white/8 text-[color:var(--text-on-dark)] transition duration-200",
                  "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
                  safePageIndex === totalPages - 1
                    ? "cursor-not-allowed border-white/8 text-[color:var(--text-soft-on-dark)]/55"
                    : "border-white/18 hover:border-white/34 hover:bg-white/12",
                )}
              >
                &gt;
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{
            width: `${totalPages * 100}%`,
            transform: `translateX(-${safePageIndex * (100 / totalPages)}%)`,
          }}
        >
          {pages.map((pageFabrics, pageIndex) => (
            <div key={`${lineId}-page-${pageIndex + 1}`} className="w-full shrink-0">
              <FabricsGrid
                desktopPanelId={desktopPanelId}
                fabrics={pageFabrics}
                onSelect={onSelect}
                renderMobileDetail={renderMobileDetail}
                selectedFabricId={selectedFabricId}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

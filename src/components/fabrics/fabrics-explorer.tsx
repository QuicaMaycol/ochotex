"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import type { Fabric } from "@/types/fabric";

import { FabricDetail } from "@/components/fabrics/fabric-detail";
import { LineaFabricsGroup } from "@/components/fabrics/linea-fabrics-group";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { cx } from "@/lib/utils/cx";
import { normalizeText } from "@/lib/utils/text";
import type { ProductLineaSummary } from "@/services/fabrics.service";

type FabricsExplorerProps = {
  fabrics: Fabric[];
  lineas: ProductLineaSummary[];
};

type GroupedFabricsEntry = {
  summary: ProductLineaSummary;
  fabrics: Fabric[];
};

const allLineasValue = "todas-las-lineas";
const allCategoriesValue = "todas";
const allAvailabilityValue = "todas";
const desktopDetailPanelId = "fabric-panel-desktop";

function getPageSizeForViewport(width: number) {
  if (width >= 1280) {
    return 8;
  }

  if (width >= 768) {
    return 6;
  }

  return 4;
}

export function FabricsExplorer({ fabrics, lineas }: FabricsExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedLineaId, setSelectedLineaId] = useState(allLineasValue);
  const [selectedCategory, setSelectedCategory] = useState(allCategoriesValue);
  const [selectedAvailability, setSelectedAvailability] = useState(allAvailabilityValue);
  const [selectedFabricId, setSelectedFabricId] = useState(fabrics[0]?.id ?? "");
  const [linePages, setLinePages] = useState<Record<string, number>>({});
  const [pageSize, setPageSize] = useState(4);

  useEffect(() => {
    function updatePageSize() {
      setPageSize(getPageSizeForViewport(window.innerWidth));
    }

    updatePageSize();
    window.addEventListener("resize", updatePageSize, { passive: true });

    return () => window.removeEventListener("resize", updatePageSize);
  }, []);

  const lineScopedFabrics = useMemo(() => {
    if (selectedLineaId === allLineasValue) {
      return fabrics;
    }

    return fabrics.filter((fabric) => fabric.lineaId === selectedLineaId);
  }, [fabrics, selectedLineaId]);

  const categoryOptions = useMemo(
    () =>
      Array.from(
        new Map(
          lineScopedFabrics.map((fabric) => [fabric.categoria.slug, fabric.categoria.nombre]),
        ).entries(),
      ).sort((firstCategory, secondCategory) =>
        firstCategory[1].localeCompare(secondCategory[1], "es"),
      ),
    [lineScopedFabrics],
  );

  const availabilityOptions = useMemo(
    () =>
      Array.from(new Set(lineScopedFabrics.map((fabric) => fabric.disponibilidad))).sort(
        (left, right) => left.localeCompare(right, "es"),
      ),
    [lineScopedFabrics],
  );

  const filteredFabrics = useMemo(() => {
    const normalizedQuery = normalizeText(query);

    return lineScopedFabrics.filter((fabric) => {
      const matchesText =
        normalizedQuery.length === 0 ||
        normalizeText(`${fabric.nombre} ${fabric.codigo}`).includes(normalizedQuery);
      const matchesCategory =
        selectedCategory === allCategoriesValue || fabric.categoria.slug === selectedCategory;
      const matchesAvailability =
        selectedAvailability === allAvailabilityValue ||
        fabric.disponibilidad === selectedAvailability;

      return matchesText && matchesCategory && matchesAvailability;
    });
  }, [lineScopedFabrics, query, selectedAvailability, selectedCategory]);

  const groupedFabrics = useMemo(() => {
    return lineas.reduce<GroupedFabricsEntry[]>((accumulator, summary) => {
      const lineFabrics = filteredFabrics.filter((fabric) => fabric.lineaId === summary.id);

      if (lineFabrics.length === 0) {
        return accumulator;
      }

      accumulator.push({
        summary,
        fabrics: lineFabrics,
      });

      return accumulator;
    }, []);
  }, [filteredFabrics, lineas]);

  const resolvedSelectedFabricId = filteredFabrics.some((fabric) => fabric.id === selectedFabricId)
    ? selectedFabricId
    : (filteredFabrics[0]?.id ?? "");
  const selectedFabric =
    filteredFabrics.find((fabric) => fabric.id === resolvedSelectedFabricId) ??
    filteredFabrics[0] ??
    null;

  function handleSelect(fabricId: string) {
    setSelectedFabricId(fabricId);
  }

  function resetPages() {
    setLinePages({});
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    resetPages();
  }

  function handleLineaChange(value: string) {
    setSelectedLineaId(value);
    setSelectedFabricId(
      (value === allLineasValue ? fabrics : fabrics.filter((fabric) => fabric.lineaId === value))[0]
        ?.id ?? "",
    );
    resetPages();
  }

  function handleCategoryChange(value: string) {
    setSelectedCategory(value);
    resetPages();
  }

  function handleAvailabilityChange(value: string) {
    setSelectedAvailability(value);
    resetPages();
  }

  function clearFilters() {
    setQuery("");
    setSelectedLineaId(allLineasValue);
    setSelectedCategory(allCategoriesValue);
    setSelectedAvailability(allAvailabilityValue);
    setSelectedFabricId(fabrics[0]?.id ?? "");
    resetPages();
  }

  function getSelectedLineaName() {
    if (selectedLineaId === allLineasValue) {
      return "Todas las lineas";
    }

    return lineas.find((linea) => linea.id === selectedLineaId)?.name ?? "La linea seleccionada";
  }

  function handleChangePage(lineId: string, nextPage: number) {
    const group = groupedFabrics.find((entry) => entry.summary.id === lineId);
    if (!group) {
      return;
    }

    const totalPages = Math.ceil(group.fabrics.length / pageSize);
    const safePage = Math.max(0, Math.min(nextPage, totalPages - 1));
    const pageStart = safePage * pageSize;
    const firstFabricOnPage = group.fabrics[pageStart];

    setLinePages((currentPages) => ({
      ...currentPages,
      [lineId]: safePage,
    }));

    if (firstFabricOnPage) {
      setSelectedFabricId(firstFabricOnPage.id);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col gap-2 border-b border-[color:var(--accent-soft)]/22 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-[color:var(--text-on-dark)] sm:text-2xl">
              Explora productos por linea textil
            </h3>
            <p className="max-w-3xl text-sm leading-7 text-[color:var(--text-muted-on-dark)] sm:text-base">
              Selecciona una linea o mantente en todas las lineas para conservar el mismo catalogo
              con filtros, disponibilidad y detalle.
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--text-soft-on-dark)]">
            Contenido demostrativo
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {lineas.map((linea) => {
            const isSelected = selectedLineaId === linea.id;

            return (
              <button
                key={linea.id}
                type="button"
                onClick={() => handleLineaChange(linea.id)}
                aria-pressed={isSelected}
                className={cx(
                  "group overflow-hidden border border-[color:var(--accent-soft)]/24 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04))] text-left transition duration-200",
                  "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white",
                  "motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-[color:var(--accent-soft)]/44 motion-safe:hover:shadow-[0_14px_30px_rgba(10,18,26,0.12)]",
                  isSelected
                    ? "border-[color:var(--accent-soft)]/56 bg-white/10 shadow-[0_16px_32px_rgba(10,18,26,0.16)]"
                    : "",
                )}
              >
                <div className="relative min-h-[11rem] overflow-hidden border-b border-white/10">
                  <Image
                    src={linea.image}
                    alt={linea.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,18,27,0.08),rgba(7,18,27,0.18)_34%,rgba(7,18,27,0.78)_100%)]" />
                  <div className="absolute bottom-4 left-5 right-5 z-10 space-y-2">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/76">
                      Linea textil
                    </p>
                    <h4 className="text-2xl font-semibold text-white">{linea.name}</h4>
                  </div>
                </div>

                <div className="space-y-3 px-5 py-5">
                  <p className="text-sm leading-7 text-[color:var(--text-muted-on-dark)]">
                    {linea.description}
                  </p>
                  <div className="flex items-center justify-between gap-3 border-t border-[color:var(--accent-soft)]/18 pt-3 text-sm">
                    <span className="font-medium text-[color:var(--text-on-dark)]">
                      {linea.fabricCount} tela{linea.fabricCount === 1 ? "" : "s"}
                    </span>
                    <span className="text-[color:var(--text-soft-on-dark)]">&gt;</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 rounded-[1.45rem] border border-[color:var(--accent-soft)]/30 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.06))] px-4 py-5 shadow-[0_16px_30px_rgba(5,14,22,0.08)] md:grid-cols-2 xl:grid-cols-[minmax(0,1.2fr)_13rem_13rem_13rem_auto] xl:items-end lg:px-5">
        <div className="md:col-span-2 xl:col-span-1">
          <TextField
            id="fabric-filter-query"
            label="Buscar por nombre o codigo"
            value={query}
            placeholder="Ejemplo: Oxford, OCH-DEP-002"
            helpText="Filtra por nombre o codigo dentro del catalogo."
            onChange={(event) => handleQueryChange(event.target.value)}
          />
        </div>

        <label className="grid gap-2" htmlFor="fabric-filter-linea">
          <span className="text-sm font-medium text-foreground">Linea</span>
          <select
            id="fabric-filter-linea"
            value={selectedLineaId}
            onChange={(event) => handleLineaChange(event.target.value)}
            className="min-h-12 rounded-[1rem] border border-[color:var(--accent-soft)]/36 bg-[rgba(255,255,255,0.96)] px-4 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/12"
          >
            <option value={allLineasValue}>Todas las lineas</option>
            {lineas.map((linea) => (
              <option key={linea.id} value={linea.id}>
                {linea.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2" htmlFor="fabric-filter-category">
          <span className="text-sm font-medium text-foreground">Categoria</span>
          <select
            id="fabric-filter-category"
            value={selectedCategory}
            onChange={(event) => handleCategoryChange(event.target.value)}
            className="min-h-12 rounded-[1rem] border border-[color:var(--accent-soft)]/36 bg-[rgba(255,255,255,0.96)] px-4 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/12"
          >
            <option value={allCategoriesValue}>Todas</option>
            {categoryOptions.map(([slug, name]) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2" htmlFor="fabric-filter-availability">
          <span className="text-sm font-medium text-foreground">Disponibilidad</span>
          <select
            id="fabric-filter-availability"
            value={selectedAvailability}
            onChange={(event) => handleAvailabilityChange(event.target.value)}
            className="min-h-12 rounded-[1rem] border border-[color:var(--accent-soft)]/36 bg-[rgba(255,255,255,0.96)] px-4 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/12"
          >
            <option value={allAvailabilityValue}>Todas</option>
            {availabilityOptions.map((availability) => (
              <option key={availability} value={availability}>
                {availability}
              </option>
            ))}
          </select>
        </label>

        <Button
          type="button"
          variant="secondary"
          className="min-h-12 justify-center rounded-none border-white/35 bg-white/10 text-[color:var(--text-on-dark)] shadow-none hover:border-white/50 hover:bg-white/14 hover:text-[color:var(--text-on-dark)] md:col-span-2 xl:col-span-1 xl:self-end"
          onClick={clearFilters}
        >
          Limpiar filtros
        </Button>
      </div>

      <div aria-live="polite" className="border-b border-[color:var(--accent-soft)]/22 pb-4">
        <p className="text-sm leading-7 text-[color:var(--text-muted-on-dark)]">
          Mostrando {getSelectedLineaName().toLowerCase()}. {filteredFabrics.length} tela
          {filteredFabrics.length === 1 ? "" : "s"} encontrada
          {filteredFabrics.length === 1 ? "" : "s"} con los filtros actuales.
        </p>
      </div>

      {filteredFabrics.length > 0 && selectedFabric ? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(22rem,0.75fr)] xl:items-start">
          <div className="space-y-8">
            {groupedFabrics.map(({ summary, fabrics: lineFabrics }) => (
              <LineaFabricsGroup
                key={summary.id}
                currentPage={linePages[summary.id] ?? 0}
                desktopPanelId={desktopDetailPanelId}
                fabrics={lineFabrics}
                lineId={summary.id}
                lineName={summary.name}
                onChangePage={handleChangePage}
                onSelect={handleSelect}
                pageSize={pageSize}
                renderMobileDetail={(fabric) => <FabricDetail compact fabric={fabric} />}
                selectedFabricId={selectedFabric.id}
                summary={summary}
              />
            ))}
          </div>

          <div className="hidden xl:block">
            <FabricDetail
              key={selectedFabric.id}
              panelId={desktopDetailPanelId}
              fabric={selectedFabric}
            />
          </div>
        </div>
      ) : (
        <div className="rounded-[1.45rem] border border-dashed border-[color:var(--accent-soft)]/42 bg-white/8 px-5 py-6">
          <h3 className="text-xl font-semibold text-[color:var(--text-on-dark)]">Sin coincidencias</h3>
          <p className="mt-3 text-sm leading-7 text-[color:var(--text-muted-on-dark)] sm:text-base">
            Ajusta la linea, el texto, la categoria o la disponibilidad para volver a encontrar
            telas en esta seccion.
          </p>
        </div>
      )}
    </div>
  );
}

import {
  searchCatalogItems,
  type CatalogSearchDocument,
} from "@/lib/search/catalog-search";
import { getPublishedFabrics } from "@/services/fabrics.service";
import { getActiveServices } from "@/services/services.service";
import type { SearchResult, SearchResultType } from "@/types/search";

export type CatalogSearchFilters = {
  tipos?: SearchResultType[];
};

export function searchCatalogLocal(
  query: string,
  filters: CatalogSearchFilters = {},
): SearchResult[] {
  const documents = buildCatalogSearchDocuments(filters);

  return searchCatalogItems(documents, query);
}

export function searchCatalog(
  query: string,
  filters: CatalogSearchFilters = {},
): SearchResult[] {
  // Punto de sustitucion futuro: aqui podra reemplazarse la fuente local por una API en Go.
  return searchCatalogLocal(query, filters);
}

function buildCatalogSearchDocuments(filters: CatalogSearchFilters): CatalogSearchDocument[] {
  const allowedTypes = filters.tipos ? new Set(filters.tipos) : null;

  const fabricDocuments: CatalogSearchDocument[] = shouldIncludeType(allowedTypes, "tela")
    ? getPublishedFabrics().map((fabric) => ({
      result: {
        id: fabric.id,
        tipo: "tela",
        titulo: fabric.nombre,
        descripcion: fabric.descripcion,
        palabrasClave: [
          fabric.codigo,
          fabric.categoria.nombre,
          fabric.composicion,
          ...fabric.colores,
          ...fabric.usosRecomendados,
        ],
        destino: "#productos",
        imagen: fabric.imagen,
        metadata: {
          categoria: fabric.categoria.nombre,
          composicion: fabric.composicion,
          usoPrincipal: fabric.usosRecomendados[0],
          disponibilidad: fabric.disponibilidad,
        },
      },
      title: fabric.nombre,
      code: fabric.codigo,
      primaryFields: [fabric.nombre, fabric.codigo],
      secondaryFields: [
        fabric.categoria.nombre,
        fabric.composicion,
        ...fabric.usosRecomendados,
        ...fabric.colores,
      ],
      extendedFields: [fabric.descripcion],
    }))
    : [];

  const serviceDocuments: CatalogSearchDocument[] = shouldIncludeType(allowedTypes, "servicio")
    ? getActiveServices().map((service) => ({
      result: {
        id: service.id,
        tipo: "servicio",
        titulo: service.nombre,
        descripcion: service.descripcionCorta,
        palabrasClave: [service.slug, service.beneficioPrincipal, ...service.palabrasClave],
        destino: "#servicios",
        metadata: {
          beneficioPrincipal: service.beneficioPrincipal,
        },
      },
      title: service.nombre,
      code: service.slug,
      primaryFields: [service.nombre, service.slug],
      secondaryFields: [service.beneficioPrincipal, ...service.palabrasClave],
      extendedFields: [service.descripcionCorta, service.descripcionCompleta],
    }))
    : [];

  return [...fabricDocuments, ...serviceDocuments];
}

function shouldIncludeType(allowedTypes: Set<SearchResultType> | null, type: SearchResultType) {
  return !allowedTypes || allowedTypes.has(type);
}

import type { SearchResult } from "@/types/search";

import { normalizeText } from "@/lib/utils/text";

export type CatalogSearchDocument = {
  result: SearchResult;
  title: string;
  code?: string;
  primaryFields: string[];
  secondaryFields: string[];
  extendedFields: string[];
};

type RankedSearchResult = SearchResult & {
  puntuacion: number;
};

export function isSearchQueryReady(query: string) {
  return normalizeText(query).length >= 2;
}

export function searchCatalogItems(
  items: CatalogSearchDocument[],
  query: string,
): SearchResult[] {
  const normalizedQuery = normalizeText(query);

  if (!isSearchQueryReady(normalizedQuery)) {
    return [];
  }

  const terms = normalizedQuery.split(" ").filter(Boolean);

  const rankedResults: RankedSearchResult[] = [];

  for (const item of items) {
    const score = scoreCatalogDocument(item, normalizedQuery, terms);

    if (score > 0) {
      rankedResults.push({
        ...item.result,
        puntuacion: score,
      });
    }
  }

  rankedResults.sort((left, right) => {
    if (right.puntuacion !== left.puntuacion) {
      return right.puntuacion - left.puntuacion;
    }

    return left.titulo.localeCompare(right.titulo, "es");
  });

  return rankedResults;
}

function scoreCatalogDocument(
  item: CatalogSearchDocument,
  normalizedQuery: string,
  terms: string[],
) {
  const normalizedTitle = normalizeText(item.title);
  const normalizedCode = normalizeText(item.code ?? "");
  const normalizedPrimaryFields = item.primaryFields.map(normalizeText);
  const normalizedSecondaryFields = item.secondaryFields.map(normalizeText);
  const normalizedExtendedFields = item.extendedFields.map(normalizeText);
  const allFields = [
    normalizedTitle,
    normalizedCode,
    ...normalizedPrimaryFields,
    ...normalizedSecondaryFields,
    ...normalizedExtendedFields,
  ].filter(Boolean);

  let score = 0;

  if (normalizedTitle === normalizedQuery) {
    score += 1000;
  } else if (normalizedTitle.startsWith(normalizedQuery)) {
    score += 800;
  } else if (
    normalizedTitle.includes(normalizedQuery) ||
    normalizedCode.includes(normalizedQuery) ||
    normalizedPrimaryFields.some((field) => field.includes(normalizedQuery))
  ) {
    score += 620;
  } else if (normalizedSecondaryFields.some((field) => field.includes(normalizedQuery))) {
    score += 420;
  } else if (normalizedExtendedFields.some((field) => field.includes(normalizedQuery))) {
    score += 220;
  }

  const matchedTerms = terms.filter((term) => allFields.some((field) => field.includes(term)));

  if (matchedTerms.length === terms.length) {
    score += 45;
  } else {
    score += matchedTerms.length * 10;
  }

  return score;
}

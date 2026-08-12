import type { FabricAvailability } from "@/types/fabric";

export type SearchResultType = "tela" | "servicio";

type SearchResultBase = {
  id: string;
  tipo: SearchResultType;
  titulo: string;
  descripcion: string;
  palabrasClave: string[];
  destino: string;
  imagen?: string;
  puntuacion?: number;
};

export type FabricSearchMetadata = {
  categoria: string;
  composicion: string;
  usoPrincipal?: string;
  disponibilidad: FabricAvailability;
};

export type ServiceSearchMetadata = {
  beneficioPrincipal: string;
};

export type FabricSearchResult = SearchResultBase & {
  tipo: "tela";
  metadata?: FabricSearchMetadata;
};

export type ServiceSearchResult = SearchResultBase & {
  tipo: "servicio";
  metadata?: ServiceSearchMetadata;
};

export type SearchResult = FabricSearchResult | ServiceSearchResult;

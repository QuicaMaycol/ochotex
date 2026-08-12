export type FabricAvailability = "disponible" | "bajo-pedido" | "agotada" | "proximamente";

export interface FabricCategory {
  id: string;
  nombre: string;
  slug: string;
  descripcion?: string;
}

export interface Fabric {
  id: string;
  codigo: string;
  nombre: string;
  slug: string;
  lineaId: string;
  categoria: FabricCategory;
  descripcion: string;
  composicion: string;
  gramaje?: string;
  ancho?: string;
  colores: string[];
  usosRecomendados: string[];
  disponibilidad: FabricAvailability;
  imagen?: string;
  fichaTecnica?: string;
  publicada: boolean;
  orden: number;
  contenidoDemostrativo: boolean;
}

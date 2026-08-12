export type HeroCarouselPattern = "punto" | "tecnico" | "satinado";

export interface HeroCarouselSlide {
  id: string;
  etiqueta: string;
  titulo: string;
  descripcion: string;
  apoyo: string;
  patron: HeroCarouselPattern;
  imageSrc: string;
  imageAlt: string;
  contenidoDemostrativo: true;
}

export interface FabricCoverFlowItem {
  id: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  colores: string[];
  nota: string;
  contenidoDemostrativo: true;
}

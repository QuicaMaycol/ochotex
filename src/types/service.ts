export interface Service {
  id: string;
  nombre: string;
  slug: string;
  orden: number;
  descripcionCorta: string;
  descripcionCompleta: string;
  beneficioPrincipal: string;
  aspectosIncluidos: string[];
  palabrasClave: string[];
  activo: boolean;
  contenidoDemostrativo: boolean;
}

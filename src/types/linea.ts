export interface LineaColorDemo {
  id: string;
  nombre: string;
  imageSrc?: string;
  imageAlt?: string;
  tono: "petroleo" | "arena" | "gris" | "marfil";
}

export interface LineaItemDemo {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  isDemo: true;
  needsOfficialImage: boolean;
  colores: LineaColorDemo[];
}

export interface LineaDemo {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  isDemo: true;
  needsOfficialImage: boolean;
  items: LineaItemDemo[];
  informacionPendiente?: string;
  contenidoDemostrativo: true;
}

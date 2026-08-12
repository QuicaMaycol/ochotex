import type { LineaColorDemo, LineaDemo, LineaItemDemo } from "@/types/linea";

const colorSlides: LineaColorDemo[] = [
  {
    id: "muestra-color-01",
    nombre: "Muestra de color 01",
    imageSrc: "/demo/carousel/textil-demo-01.png",
    imageAlt: "Muestra visual demostrativa de color 01 sobre composicion textil local.",
    tono: "petroleo",
  },
  {
    id: "muestra-color-02",
    nombre: "Muestra de color 02",
    imageSrc: "/demo/carousel/textil-demo-02.png",
    imageAlt: "Muestra visual demostrativa de color 02 sobre composicion textil local.",
    tono: "arena",
  },
  {
    id: "muestra-color-03",
    nombre: "Muestra de color 03",
    imageSrc: "/demo/carousel/textil-demo-03.png",
    imageAlt: "Muestra visual demostrativa de color 03 sobre composicion textil local.",
    tono: "gris",
  },
  {
    id: "muestra-color-04",
    nombre: "Muestra de color 04",
    imageSrc: "/demo/carousel/textil-demo-01.png",
    imageAlt: "Muestra visual demostrativa de color 04 sobre composicion textil local.",
    tono: "marfil",
  },
];

const galleryImages = {
  textil01: "/demo/carousel/textil-demo-01.png",
  textil02: "/demo/carousel/textil-demo-02.png",
  textil03: "/demo/carousel/textil-demo-03.png",
} as const;

function buildDemoColors(count: number) {
  return colorSlides.slice(0, count).map((color, index) => ({
    ...color,
    id: `${color.id}-${count}-${index + 1}`,
  }));
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type DemoProductSeed = {
  name: string;
  category: string;
  description: string;
  image: (typeof galleryImages)[keyof typeof galleryImages];
  colorCount?: number;
};

function createDemoItems(lineaSlug: string, items: DemoProductSeed[]): LineaItemDemo[] {
  return items.map((item, index) => ({
    id: `${lineaSlug}-${slugify(item.name)}-${index + 1}`,
    slug: slugify(item.name),
    name: item.name,
    category: item.category,
    description: item.description,
    image: item.image,
    imageAlt: `Imagen demostrativa para ${item.name} dentro de la linea ${lineaSlug}.`,
    isDemo: true,
    needsOfficialImage: true,
    colores: buildDemoColors(item.colorCount ?? 4),
  }));
}

const demoProductsByLinea: Record<string, DemoProductSeed[]> = {
  denim: [
    { name: "Jean Norte", category: "Jeans", description: "Modelo casual demostrativo con enfoque urbano y visual sobrio.", image: galleryImages.textil01, colorCount: 4 },
    { name: "Casaca Taller", category: "Casacas", description: "Prenda demostrativa pensada para una portada denim de uso diario.", image: galleryImages.textil02, colorCount: 3 },
    { name: "Falda Brisa", category: "Faldas", description: "Propuesta ficticia con lectura ligera y caida visual contemporanea.", image: galleryImages.textil03, colorCount: 4 },
    { name: "Short Delta", category: "Shorts", description: "Formato demostrativo para colecciones con aire juvenil y directo.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Camisa Origen", category: "Camisas", description: "Camisa ficticia de imagen limpia para una linea denim integral.", image: galleryImages.textil02, colorCount: 4 },
    { name: "Enterizo Ruta", category: "Conjuntos", description: "Look demostrativo que combina presencia utilitaria y edicion editorial.", image: galleryImages.textil03, colorCount: 3 },
  ],
  crudos: [
    { name: "Camisa Arena", category: "Camisas", description: "Prenda demostrativa inspirada en tonos naturales y acabados sobrios.", image: galleryImages.textil02, colorCount: 3 },
    { name: "Pantalon Lino Base", category: "Pantalones", description: "Referencia ficticia para un lenguaje de prendas neutras y versatiles.", image: galleryImages.textil01, colorCount: 4 },
    { name: "Blusa Natural", category: "Blusas", description: "Composicion demostrativa para una linea de apariencia organica.", image: galleryImages.textil03, colorCount: 3 },
    { name: "Vestido Tierra", category: "Vestidos", description: "Vestido demostrativo de lectura fresca y silueta relajada.", image: galleryImages.textil02, colorCount: 4 },
    { name: "Set Orilla", category: "Conjuntos", description: "Conjunto ficticio para vitrinas de tonos crudos y narrativa suave.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Sobrecamisa Alba", category: "Sobrecamisas", description: "Propuesta demostrativa para capas livianas y lenguaje natural.", image: galleryImages.textil03, colorCount: 4 },
  ],
  "moda-mujer": [
    { name: "Blusa Dalia", category: "Blusas", description: "Blusa demostrativa con presencia suave y enfoque editorial femenino.", image: galleryImages.textil03, colorCount: 4 },
    { name: "Vestido Liria", category: "Vestidos", description: "Vestido ficticio para un escaparate visual de temporada.", image: galleryImages.textil02, colorCount: 3 },
    { name: "Casaca Prisma", category: "Casacas", description: "Casaca demostrativa pensada para colecciones contemporaneas.", image: galleryImages.textil01, colorCount: 4 },
    { name: "Pantalon Nube", category: "Pantalones", description: "Base demostrativa para looks fluidos con lectura actual.", image: galleryImages.textil03, colorCount: 3 },
    { name: "Conjunto Selene", category: "Conjuntos", description: "Conjunto ficticio de silueta coordinada y apariencia limpia.", image: galleryImages.textil02, colorCount: 4 },
    { name: "Falda Vela", category: "Faldas", description: "Falda demostrativa preparada para una vitrina de moda ligera.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Abrigo Nacar", category: "Abrigos", description: "Abrigo demostrativo para una linea de piezas de presencia refinada.", image: galleryImages.textil03, colorCount: 4 },
  ],
  "moda-hombre": [
    { name: "Camisa Trama", category: "Camisas", description: "Camisa ficticia con estructura visual sobria y enfoque diario.", image: galleryImages.textil02, colorCount: 3 },
    { name: "Pantalon Atlas", category: "Pantalones", description: "Pantalon demostrativo pensado para una propuesta urbana y limpia.", image: galleryImages.textil01, colorCount: 4 },
    { name: "Casaca Norte", category: "Casacas", description: "Casaca ficticia para un escaparate masculino de lectura directa.", image: galleryImages.textil03, colorCount: 3 },
    { name: "Polo Faro", category: "Polos", description: "Polo demostrativo con presentacion ligera y moderna.", image: galleryImages.textil02, colorCount: 4 },
    { name: "Conjunto Delta", category: "Conjuntos", description: "Conjunto ficticio para exhibiciones coordinadas y sobrias.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Sobrecamisa Cobalto", category: "Sobrecamisas", description: "Sobrecamisa demostrativa con impronta relajada y comercial.", image: galleryImages.textil03, colorCount: 4 },
    { name: "Blazer Arco", category: "Blazers", description: "Blazer ficticio para una narrativa de mayor estructura visual.", image: galleryImages.textil02, colorCount: 3 },
  ],
  sportech: [
    { name: "Polo Sprint", category: "Polos deportivos", description: "Prenda demostrativa de lectura activa para una linea sport.", image: galleryImages.textil01, colorCount: 4 },
    { name: "Short Impulso", category: "Shorts", description: "Short ficticio para vitrinas con energia y movilidad visual.", image: galleryImages.textil02, colorCount: 3 },
    { name: "Buzo Vector", category: "Buzos", description: "Buzo demostrativo para una propuesta deportiva integral.", image: galleryImages.textil03, colorCount: 4 },
    { name: "Casaca Aero", category: "Casacas ligeras", description: "Capa ficticia pensada para clima variable y uso activo.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Top Motion", category: "Polos deportivos", description: "Top demostrativo con lenguaje dinamico y perfil ligero.", image: galleryImages.textil02, colorCount: 4 },
    { name: "Jogger Relay", category: "Buzos", description: "Jogger ficticio para un set sport con lectura contemporanea.", image: galleryImages.textil03, colorCount: 3 },
    { name: "Set Pulse", category: "Conjuntos deportivos", description: "Conjunto demostrativo creado para comunicar variedad funcional.", image: galleryImages.textil01, colorCount: 4 },
  ],
  industrial: [
    { name: "Chaqueta Taller Pro", category: "Prendas de trabajo", description: "Pieza ficticia para una linea de trabajo con presencia robusta.", image: galleryImages.textil03, colorCount: 4 },
    { name: "Pantalon Base 01", category: "Prendas de trabajo", description: "Pantalon demostrativo de lectura utilitaria y sobria.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Chaleco Andamio", category: "Aplicaciones tecnicas", description: "Chaleco ficticio para escenarios visuales de uso tecnico.", image: galleryImages.textil02, colorCount: 4 },
    { name: "Casaca Resguardo", category: "Prendas de trabajo", description: "Casaca demostrativa para una narrativa de proteccion visual.", image: galleryImages.textil03, colorCount: 3 },
    { name: "Overol Tramo", category: "Prendas de trabajo", description: "Overol ficticio de caracter demostrativo para ambientes industriales.", image: galleryImages.textil01, colorCount: 4 },
    { name: "Panel Tech Cover", category: "Aplicaciones tecnicas", description: "Aplicacion visual ficticia para cubrir soluciones de linea industrial.", image: galleryImages.textil02, colorCount: 3 },
  ],
  uniformes: [
    { name: "Camisa Oficina Sur", category: "Camisas", description: "Camisa demostrativa para uniformes de presentacion limpia.", image: galleryImages.textil01, colorCount: 4 },
    { name: "Pantalon Oficina Base", category: "Pantalones", description: "Pantalon ficticio para propuestas uniformadas de uso continuo.", image: galleryImages.textil02, colorCount: 3 },
    { name: "Chaleco Identidad", category: "Chalecos", description: "Chaleco demostrativo para sets corporativos coordinados.", image: galleryImages.textil03, colorCount: 4 },
    { name: "Casaca Turno", category: "Casacas de trabajo", description: "Casaca ficticia de lectura funcional para equipos de servicio.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Blusa Oficina Clara", category: "Blusas", description: "Blusa demostrativa pensada para un uniforme femenino elegante.", image: galleryImages.textil02, colorCount: 4 },
    { name: "Conjunto Equipo Uno", category: "Conjuntos", description: "Conjunto ficticio para mostrar variedad dentro de la linea.", image: galleryImages.textil03, colorCount: 3 },
  ],
  decor: [
    { name: "Sofa Bruma", category: "Sofas", description: "Sofa demostrativo concebido para una escena de interior sobria.", image: galleryImages.textil02, colorCount: 3 },
    { name: "Cojin Nido", category: "Cojines", description: "Cojin ficticio para mostrar volumen y textura dentro de decor.", image: galleryImages.textil03, colorCount: 4 },
    { name: "Cortina Horizonte", category: "Cortinas", description: "Cortina demostrativa con enfasis en caida y ambiente.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Tapiceria Alba", category: "Tapiceria", description: "Aplicacion ficticia para superficies interiores de alto protagonismo.", image: galleryImages.textil02, colorCount: 4 },
    { name: "Puf Sierra", category: "Mobiliario blando", description: "Pieza demostrativa de apoyo para colecciones decorativas.", image: galleryImages.textil03, colorCount: 3 },
    { name: "Panel Hogar", category: "Tapiceria", description: "Panel ficticio para mostrar amplitud de aplicaciones en decor.", image: galleryImages.textil01, colorCount: 4 },
  ],
  plasticos: [
    { name: "Cobertor Flex", category: "Aplicaciones visuales", description: "Aplicacion demostrativa relacionada con coberturas y superficies.", image: galleryImages.textil03, colorCount: 3 },
    { name: "Panel Clear", category: "Aplicaciones visuales", description: "Panel ficticio de lectura transparente para vitrina demo.", image: galleryImages.textil01, colorCount: 4 },
    { name: "Forro Shield", category: "Aplicaciones visuales", description: "Forro demostrativo para ambientes de proteccion visual.", image: galleryImages.textil02, colorCount: 3 },
    { name: "Lamina Soft Grip", category: "Aplicaciones visuales", description: "Lamina ficticia pensada para comunicar variedad de uso.", image: galleryImages.textil03, colorCount: 4 },
    { name: "Vinilo Base Uno", category: "Aplicaciones visuales", description: "Recurso demostrativo para lineas de soporte y cobertura.", image: galleryImages.textil01, colorCount: 3 },
    { name: "Manga Protect", category: "Aplicaciones visuales", description: "Pieza ficticia para una narrativa de soluciones plasticas.", image: galleryImages.textil02, colorCount: 4 },
  ],
};

function createLinea(options: Omit<LineaDemo, "items"> & { items?: DemoProductSeed[] }) {
  return {
    ...options,
    items: createDemoItems(options.slug, options.items ?? demoProductsByLinea[options.slug] ?? []),
  } satisfies LineaDemo;
}

// Datos demostrativos basados en una referencia estructural externa.
// No representan lineas confirmadas ni un catalogo oficial de 8tex.
export const demoLineas: LineaDemo[] = [
  createLinea({
    id: "linea-denim",
    slug: "denim",
    name: "Denim",
    description: "Linea demostrativa orientada a prendas casuales, urbanas y de fuerte presencia visual.",
    image: galleryImages.textil01,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Denim.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
  createLinea({
    id: "linea-crudos",
    slug: "crudos",
    name: "Crudos",
    description: "Linea demostrativa inspirada en tonos naturales y propuestas de apariencia organica.",
    image: galleryImages.textil02,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Crudos.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
  createLinea({
    id: "linea-moda-mujer",
    slug: "moda-mujer",
    name: "Moda Mujer",
    description: "Linea demostrativa para referencias editoriales, siluetas fluidas y propuestas contemporaneas.",
    image: galleryImages.textil03,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Moda Mujer.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
  createLinea({
    id: "linea-moda-hombre",
    slug: "moda-hombre",
    name: "Moda Hombre",
    description: "Linea demostrativa de referencias sobrias, estructuradas y pensadas para uso versatil.",
    image: galleryImages.textil01,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Moda Hombre.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
  createLinea({
    id: "linea-sportech",
    slug: "sportech",
    name: "Sportech",
    description: "Linea demostrativa para prendas activas, ligeras y de lectura deportiva.",
    image: galleryImages.textil02,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Sportech.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
  createLinea({
    id: "linea-industrial",
    slug: "industrial",
    name: "Industrial",
    description: "Linea demostrativa vinculada a prendas de trabajo y aplicaciones tecnicas de lectura robusta.",
    image: galleryImages.textil03,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Industrial.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
  createLinea({
    id: "linea-uniformes",
    slug: "uniformes",
    name: "Uniformes",
    description: "Linea demostrativa para conjuntos de presentacion, servicio y trabajo coordinado.",
    image: galleryImages.textil01,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Uniformes.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
  createLinea({
    id: "linea-decor",
    slug: "decor",
    name: "Decor",
    description: "Linea demostrativa enfocada en interiores, tapiceria y superficies textiles de hogar.",
    image: galleryImages.textil02,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Decor.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
  createLinea({
    id: "linea-plasticos",
    slug: "plasticos",
    name: "Plasticos",
    description: "Linea demostrativa para aplicaciones visuales relacionadas con coberturas y superficies flexibles.",
    image: galleryImages.textil03,
    imageAlt: "Imagen textil demostrativa usada temporalmente para la linea Plasticos.",
    isDemo: true,
    needsOfficialImage: true,
    contenidoDemostrativo: true,
  }),
];

export function getLineaHref(slug: string) {
  return `/lineas/${slug}`;
}

export function getLineaBySlug(slug: string) {
  return demoLineas.find((linea) => linea.slug === slug) ?? null;
}

export function getLineaStaticParams() {
  return demoLineas.map((linea) => ({
    slug: linea.slug || slugify(linea.name),
  }));
}

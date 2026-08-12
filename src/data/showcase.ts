import type { FabricCoverFlowItem, HeroCarouselSlide } from "@/types/showcase";

export const heroCarouselSlides: HeroCarouselSlide[] = [
  {
    id: "slide-textura-punto",
    etiqueta: "Vista demostrativa",
    titulo: "Texturas para ideas textiles en desarrollo",
    descripcion:
      "Una secuencia visual para presentar telas, acabados y ritmos textiles dentro de la portada.",
    apoyo: "Contenido demostrativo para visualizar futuras colecciones y mensajes de marca.",
    patron: "punto",
    imageSrc: "/demo/carousel/textil-demo-01.png",
    imageAlt: "Composicion textil demostrativa con telas azules, beige y acentos cobre.",
    contenidoDemostrativo: true,
  },
  {
    id: "slide-superficie-tecnica",
    etiqueta: "Referencia textil",
    titulo: "Superficies sobrias para proyectos empresariales",
    descripcion:
      "Capas tejidas y lineas de trama pensadas para comunicar orden, estructura y continuidad.",
    apoyo: "La imagen y los textos de esta secuencia son demostrativos y no representan stock real.",
    patron: "tecnico",
    imageSrc: "/demo/carousel/textil-demo-02.png",
    imageAlt: "Escena demostrativa con pliegues textiles en tonos azul grisaceo, arena y cobre suave.",
    contenidoDemostrativo: true,
  },
  {
    id: "slide-paleta-satinada",
    etiqueta: "Exploracion visual",
    titulo: "Paletas y fibras para una presentacion mas clara",
    descripcion:
      "El carrusel combina muestras abstractas con mensajes breves para apoyar la navegacion inicial.",
    apoyo: "La informacion visible en este bloque se usa solo para demostracion del sitio.",
    patron: "satinado",
    imageSrc: "/demo/carousel/textil-demo-03.png",
    imageAlt: "Montaje textil demostrativo con muestras plegadas en azul, gris e ivory.",
    contenidoDemostrativo: true,
  },
];

export const fabricCoverFlowItems: FabricCoverFlowItem[] = [
  {
    id: "flow-punto-flexible",
    nombre: "Linea Punto Flexible",
    categoria: "Tejido de punto",
    descripcion:
      "Muestra conceptual de una familia suave y elastica para explorar combinaciones visuales.",
    colores: ["Azul petroleo", "Gris perla", "Arena suave", "Negro grafito"],
    nota: "Explorador demostrativo sin equivalencia directa con catalogo oficial.",
    contenidoDemostrativo: true,
  },
  {
    id: "flow-uniforme-sobrio",
    nombre: "Linea Uniforme Sobrio",
    categoria: "Uniformes",
    descripcion:
      "Referencia visual de una linea mas estructurada para usos institucionales y empresariales.",
    colores: ["Azul noche", "Gris humo", "Beige industrial"],
    nota: "Los colores y nombres mostrados son demostrativos para esta experiencia.",
    contenidoDemostrativo: true,
  },
];

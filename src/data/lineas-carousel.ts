import type { LineaCarouselSlide } from "@/types/linea-carousel";

type LineaCarouselBaseSlide = Omit<LineaCarouselSlide, "accionLabel" | "accionHref">;

const lineasCarouselBaseSlides: LineaCarouselBaseSlide[] = [
  {
    id: "lineas-slide-denim",
    categoria: "Linea demostrativa",
    titulo: "Explora familias textiles organizadas por lineas",
    descripcion:
      "Esta portada presenta una vista demostrativa para recorrer lineas, articulos y colores dentro de Sis8tex.",
    imageSrc: "/demo/carousel/textil-demo-01.png",
    imageAlt: "Composicion textil demostrativa con pliegues en tonos azul profundo, beige y cobre suave.",
    contenidoDemostrativo: true,
  },
  {
    id: "lineas-slide-industrial",
    categoria: "Organizacion interna",
    titulo: "Navegacion pensada para ordenar lineas y variantes",
    descripcion:
      "La interfaz se prepara para separar cada linea en tipos de tela o articulo y luego en colores disponibles.",
    imageSrc: "/demo/carousel/textil-demo-02.png",
    imageAlt: "Imagen demostrativa de paneles textiles superpuestos en azul, arena y gris con hilos finos.",
    contenidoDemostrativo: true,
  },
  {
    id: "lineas-slide-referencias",
    categoria: "Contenido demostrativo",
    titulo: "Una base visual para futuras lineas confirmadas",
    descripcion:
      "Las imagenes, nombres y agrupaciones mostradas en este bloque son de demostracion y no representan catalogo oficial.",
    imageSrc: "/demo/carousel/textil-demo-03.png",
    imageAlt: "Escena textil demostrativa con muestras plegadas en azul, ivory y gris piedra.",
    contenidoDemostrativo: true,
  },
];

export const lineasCarouselSlides: LineaCarouselSlide[] = lineasCarouselBaseSlides.map((slide) => ({
  ...slide,
  accionLabel: "Ver estructura de lineas",
  accionHref: "#explorador-lineas",
}));

export const homeLineasCarouselSlides: LineaCarouselSlide[] = lineasCarouselBaseSlides.map((slide) => ({
  ...slide,
  accionLabel: "Explorar lineas",
  accionHref: "/lineas",
}));

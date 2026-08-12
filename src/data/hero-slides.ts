export type HeroSlide = {
  id: string;
  timelineLabel: string;
  badge: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  imageSrc: string;
  imageAlt: string;
  contenidoDemostrativo: true;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "hero-uniformes",
    timelineLabel: "Uniformes",
    badge: "Contenido demostrativo",
    title: "Materiales visuales para uniformes de presencia clara y funcional.",
    description:
      "Un banner demostrativo para presentar telas y soluciones orientadas a uniformes empresariales con lectura sobria y organizada.",
    actionLabel: "Explorar telas",
    actionHref: "#productos",
    imageSrc: "/demo/carousel/textil-demo-02.png",
    imageAlt: "Imagen demostrativa de rollos de tela y materiales textiles para uniformes.",
    contenidoDemostrativo: true,
  },
  {
    id: "hero-deportivo",
    timelineLabel: "Deportivo",
    badge: "Contenido demostrativo",
    title: "Textiles pensados para movimiento, ligereza y ritmo visual deportivo.",
    description:
      "Una escena demostrativa enfocada en prendas activas, estructuras flexibles y alternativas para líneas deportivas.",
    actionLabel: "Ver soluciones",
    actionHref: "#servicios",
    imageSrc: "/demo/carousel/textil-demo-03.png",
    imageAlt: "Imagen demostrativa de telas plegadas para ropa deportiva y producción textil.",
    contenidoDemostrativo: true,
  },
  {
    id: "hero-produccion",
    timelineLabel: "Producción",
    badge: "Contenido demostrativo",
    title: "Producción textil organizada para recorrer materiales, procesos y continuidad.",
    description:
      "Este slide de demostración comunica una lectura más industrial de preparación, flujo textil y coordinación visual.",
    actionLabel: "Descubrir proyectos",
    actionHref: "#proyectos",
    imageSrc: "/demo/carousel/textil-demo-01.png",
    imageAlt: "Imagen demostrativa de producción textil con materiales y superficies plegadas.",
    contenidoDemostrativo: true,
  },
  {
    id: "hero-muestras",
    timelineLabel: "Muestras",
    badge: "Contenido demostrativo",
    title: "Muestras textiles listas para comparar composiciones, tacto visual y categorías.",
    description:
      "Una narrativa demostrativa para explorar telas destacadas, combinaciones y referencias antes del catálogo completo.",
    actionLabel: "Ver telas destacadas",
    actionHref: "#productos",
    imageSrc: "/demo/carousel/textil-demo-02.png",
    imageAlt: "Imagen demostrativa de muestras textiles apiladas en tonos azules y neutros.",
    contenidoDemostrativo: true,
  },
  {
    id: "hero-asesoria",
    timelineLabel: "Asesoría",
    badge: "Contenido demostrativo",
    title: "Asesoría textil para orientar decisiones, materiales y siguientes pasos.",
    description:
      "Un cierre demostrativo centrado en acompañamiento, lectura de alternativas y preparación visual de la consulta.",
    actionLabel: "Contactar ahora",
    actionHref: "#contacto",
    imageSrc: "/demo/carousel/textil-demo-03.png",
    imageAlt: "Imagen demostrativa de asesoría textil con telas y composiciones editoriales.",
    contenidoDemostrativo: true,
  },
];

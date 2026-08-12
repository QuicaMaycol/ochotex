export type AboutMedia = {
  src: string;
  alt: string;
  caption: string;
};

export type AboutSplitBlock = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  note: string;
  image: AboutMedia;
  points: string[];
};

export type AboutPillar = {
  id: string;
  title: string;
  description: string;
};

export type AboutGalleryItem = {
  id: string;
  title: string;
  description: string;
  image: AboutMedia;
};

export type AboutContent = {
  pendienteConfirmacion: boolean;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionDescription: string;
  demoLabel: string;
  mission: AboutSplitBlock;
  vision: AboutSplitBlock;
  pillarsEyebrow: string;
  pillarsTitle: string;
  pillarsDescription: string;
  pillars: AboutPillar[];
  galleryEyebrow: string;
  galleryTitle: string;
  galleryDescription: string;
  galleryItems: AboutGalleryItem[];
};

export const aboutContent: AboutContent = {
  pendienteConfirmacion: true,
  sectionEyebrow: "Nosotros",
  sectionTitle: "Una mirada textil enfocada en acompañar decisiones, materiales y soluciones.",
  sectionDescription:
    "Este bloque presenta una composición institucional demostrativa para explicar cómo 8tex puede comunicar acompañamiento, criterio textil y orden visual.",
  demoLabel: "Contenido demostrativo",
  mission: {
    id: "mision",
    eyebrow: "Misión",
    title: "Acompañar cada consulta con información clara, criterio textil y orientación cercana.",
    description:
      "Planteamos una misión demostrativa orientada a facilitar la elección de telas y soluciones desde una experiencia ordenada, comprensible y enfocada en cada proyecto.",
    note: "Contenido demostrativo pendiente de validación institucional.",
    image: {
      src: "/demo/carousel/textil-demo-01.png",
      alt: "Imagen demostrativa de telas y asesoría para la misión de 8tex.",
      caption: "Referencia visual demostrativa sobre telas y acompañamiento durante la consulta.",
    },
    points: [
      "Asesoría cercana durante la evaluación de materiales.",
      "Lectura clara de composiciones, usos y alternativas.",
      "Orientación visual para consultas de abastecimiento y desarrollo.",
    ],
  },
  vision: {
    id: "vision",
    eyebrow: "Visión",
    title: "Miramos una experiencia textil preparada para evolucionar con orden, continuidad y criterio.",
    description:
      "Construimos una visión demostrativa donde la atención, la selección de materiales y la organización de soluciones textiles puedan adaptarse a nuevos escenarios de negocio.",
    note: "Contenido demostrativo pendiente de validación institucional.",
    image: {
      src: "/demo/carousel/textil-demo-03.png",
      alt: "Imagen demostrativa relacionada con almacén y producción para la visión de 8tex.",
      caption: "Referencia demostrativa vinculada con preparación, almacén y continuidad textil.",
    },
    points: [
      "Procesos visualmente más claros para orientar decisiones.",
      "Materiales y soluciones presentados con continuidad.",
      "Una narrativa de marca enfocada en evolución textil.",
    ],
  },
  pillarsEyebrow: "Pilares",
  pillarsTitle: "Seis pilares para presentar una identidad textil clara e industrial.",
  pillarsDescription:
    "Estos pilares funcionan como base demostrativa para comunicar acompañamiento, materiales, almacén, producción y solución textil sin asumir datos institucionales aún no confirmados.",
  pillars: [
    {
      id: "criterio-textil",
      title: "Criterio textil",
      description: "Lectura ordenada de materiales, composiciones y escenarios de uso.",
    },
    {
      id: "asesoria-cercana",
      title: "Asesoría cercana",
      description: "Acompañamiento claro para resolver consultas y comparar alternativas.",
    },
    {
      id: "seleccion-materiales",
      title: "Selección de materiales",
      description: "Referencias demostrativas para explorar telas según cada proyecto.",
    },
    {
      id: "orden-almacen",
      title: "Orden de almacén",
      description: "Una mirada visual al acomodo y coordinación de artículos textiles.",
    },
    {
      id: "flujo-produccion",
      title: "Flujo de producción",
      description: "Comunicación organizada del paso entre idea, revisión y solución.",
    },
    {
      id: "soluciones-integrales",
      title: "Soluciones integrales",
      description: "Articulación de telas, asesoría y continuidad para cada consulta.",
    },
  ],
  galleryEyebrow: "Galería final",
  galleryTitle: "Recorridos visuales sobre telas, atención, almacén y producción.",
  galleryDescription:
    "Las siguientes imágenes son demostrativas y ayudan a presentar un universo textil coherente dentro de la sección Nosotros.",
  galleryItems: [
    {
      id: "galeria-telas",
      title: "Telas y texturas",
      description: "Superficies, pliegues y acabados presentados con enfoque editorial.",
      image: {
        src: "/demo/carousel/textil-demo-02.png",
        alt: "Imagen demostrativa de telas y texturas para la galería final de Nosotros.",
        caption: "Referencia demostrativa de materiales textiles.",
      },
    },
    {
      id: "galeria-asesoria",
      title: "Asesoría y selección",
      description: "Escenas visuales para comunicar acompañamiento y elección de alternativas.",
      image: {
        src: "/demo/carousel/textil-demo-01.png",
        alt: "Imagen demostrativa de asesoría y selección de telas para la galería final de Nosotros.",
        caption: "Referencia demostrativa vinculada con asesoría textil.",
      },
    },
    {
      id: "galeria-produccion",
      title: "Almacén y producción",
      description: "Una composición visual para representar continuidad y preparación textil.",
      image: {
        src: "/demo/carousel/textil-demo-03.png",
        alt: "Imagen demostrativa de almacén y producción textil para la galería final de Nosotros.",
        caption: "Referencia demostrativa de preparación y continuidad textil.",
      },
    },
  ],
};

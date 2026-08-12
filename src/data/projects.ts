export type ProjectCardLayout = "wide" | "tall" | "standard";

export type ProjectOption = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  layout: ProjectCardLayout;
  contenidoDemostrativo: true;
};

export type ProjectsContent = {
  eyebrow: string;
  title: string;
  description: string;
  note: string;
  options: ProjectOption[];
};

export const projectsContent: ProjectsContent = {
  eyebrow: "Contenido demostrativo",
  title: "¿Qué quieres producir?",
  description:
    "Explora escenarios demostrativos organizados por tipo de proyecto para ayudarte a recorrer telas y soluciones relacionadas.",
  note: "Contenido demostrativo",
  options: [
    {
      id: "uniformes-empresariales",
      title: "Uniformes empresariales",
      description: "Una referencia visual para proyectos que requieren imagen ordenada y materiales funcionales.",
      imageSrc: "/demo/carousel/textil-demo-02.png",
      imageAlt: "Imagen demostrativa de telas para uniformes empresariales.",
      href: "#productos",
      layout: "wide",
      contenidoDemostrativo: true,
    },
    {
      id: "uniformes-escolares",
      title: "Uniformes escolares",
      description: "Un bloque demostrativo orientado a prendas de uso continuo y combinaciones textiles versátiles.",
      imageSrc: "/demo/carousel/textil-demo-01.png",
      imageAlt: "Imagen demostrativa relacionada con uniformes escolares y materiales textiles.",
      href: "#productos",
      layout: "tall",
      contenidoDemostrativo: true,
    },
    {
      id: "ropa-deportiva",
      title: "Ropa deportiva",
      description: "Una muestra visual enfocada en telas para movimiento, rendimiento y composiciones ligeras.",
      imageSrc: "/demo/carousel/textil-demo-03.png",
      imageAlt: "Imagen demostrativa de telas para ropa deportiva.",
      href: "#productos",
      layout: "standard",
      contenidoDemostrativo: true,
    },
    {
      id: "polos-y-prendas-casuales",
      title: "Polos y prendas casuales",
      description: "Una lectura demostrativa para prendas de uso diario con variedad de acabados y caídas.",
      imageSrc: "/demo/carousel/textil-demo-01.png",
      imageAlt: "Imagen demostrativa de telas para polos y prendas casuales.",
      href: "#productos",
      layout: "standard",
      contenidoDemostrativo: true,
    },
    {
      id: "proyectos-personalizados",
      title: "Proyectos personalizados",
      description: "Una opción demostrativa pensada para desarrollos que requieren combinaciones y soluciones a medida.",
      imageSrc: "/demo/carousel/textil-demo-02.png",
      imageAlt: "Imagen demostrativa para proyectos textiles personalizados.",
      href: "#productos",
      layout: "wide",
      contenidoDemostrativo: true,
    },
  ],
};

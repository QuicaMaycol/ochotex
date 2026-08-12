export type FeaturedFabricSelection = {
  fabricId: string;
  sensation: string;
};

export type FeaturedFabricsContent = {
  eyebrow: string;
  title: string;
  description: string;
  note: string;
  selections: FeaturedFabricSelection[];
};

export const featuredFabricsContent: FeaturedFabricsContent = {
  eyebrow: "Contenido demostrativo",
  title: "Telas destacadas para tu próxima producción",
  description:
    "Una selección visual de telas demostrativas para recorrer composiciones, sensaciones y usos recomendados antes de entrar al catálogo completo.",
  note: "Contenido demostrativo",
  selections: [
    {
      fabricId: "fabric-001",
      sensation: "Estructura sobria y tacto firme para prendas de presencia cuidada.",
    },
    {
      fabricId: "fabric-002",
      sensation: "Caída ligera y sensación dinámica orientada a movimiento continuo.",
    },
    {
      fabricId: "fabric-003",
      sensation: "Base natural de apariencia limpia y textura visual sencilla.",
    },
    {
      fabricId: "fabric-004",
      sensation: "Superficie consistente con lectura más corporativa e industrial.",
    },
    {
      fabricId: "fabric-005",
      sensation: "Contacto suave y flexible para prendas de uso frecuente.",
    },
  ],
};

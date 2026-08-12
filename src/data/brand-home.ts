export type InnovationItem = {
  id: string;
  etiqueta: string;
  titulo: string;
  descripcion: string;
};

export type BrandDnaPillar = {
  id: string;
  titulo: string;
  descripcion: string;
};

export type PortalB2BFeature = {
  id: string;
  etiqueta: string;
  detalle: string;
};

export type BrandHomeContent = {
  pendingConfirmation: boolean;
  officialSlogan: string;
  sharedNote: string;
  innovation: {
    eyebrow: string;
    title: string;
    description: string;
    items: InnovationItem[];
  };
  dna: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: BrandDnaPillar[];
  };
  portalB2B: {
    eyebrow: string;
    title: string;
    description: string;
    actionLabel: string;
    actionHref: string;
    previewLabel: string;
    previewTitle: string;
    previewDescription: string;
    features: PortalB2BFeature[];
  };
};

export const brandHomeContent: BrandHomeContent = {
  pendingConfirmation: true,
  officialSlogan: "Donde nacen las futuras tendencias",
  sharedNote: "Contenido de marca en revision y pendiente de confirmacion institucional.",
  innovation: {
    eyebrow: "Vitrina de innovacion",
    title: "Una presentacion preparada para ordenar ideas, materiales y consultas.",
    description:
      "Esta vitrina muestra como 8tex puede presentar avances, referencias y enfoques de trabajo sin asumir aun un catalogo oficial confirmado.",
    items: [
      {
        id: "exploracion",
        etiqueta: "Exploracion",
        titulo: "Referencias textiles con lectura clara.",
        descripcion:
          "Bloques demostrativos para comparar lineas, telas y posibilidades visuales dentro de una misma experiencia.",
      },
      {
        id: "coordinacion",
        etiqueta: "Coordinacion",
        titulo: "Consultas preparadas para avanzar con orden.",
        descripcion:
          "Espacios pensados para orientar solicitudes, agrupar informacion relevante y facilitar la continuidad comercial.",
      },
      {
        id: "proyeccion",
        etiqueta: "Proyeccion",
        titulo: "Base lista para futuras integraciones B2B.",
        descripcion:
          "La arquitectura actual deja sitio para un portal, integraciones de datos y nuevos recorridos sin rehacer la interfaz principal.",
      },
    ],
  },
  dna: {
    eyebrow: "ADN 8tex",
    title: "Una identidad que prioriza claridad, acompanamiento y continuidad.",
    description:
      "El ADN mostrado en esta etapa es demostrativo y ayuda a representar el tono de marca mientras se confirma el relato oficial.",
    pillars: [
      {
        id: "claridad",
        titulo: "Claridad comercial",
        descripcion:
          "Mensajes directos, referencias legibles y estructura pensada para orientar decisiones sin ruido innecesario.",
      },
      {
        id: "acompanamiento",
        titulo: "Acompanamiento textil",
        descripcion:
          "Cada bloque propone una relacion cercana entre consulta, seleccion de materiales y siguientes pasos.",
      },
      {
        id: "continuidad",
        titulo: "Continuidad digital",
        descripcion:
          "La experiencia conecta exploracion, linea de tiempo, portal y contacto dentro de un mismo sistema preparado para crecer.",
      },
    ],
  },
  portalB2B: {
    eyebrow: "Portal B2B",
    title: "Un acceso visual para futuras gestiones empresariales.",
    description:
      "Este acceso presenta la idea general del portal sin autenticar usuarios ni publicar funciones comerciales reales en esta etapa.",
    actionLabel: "Solicitar informacion del portal",
    actionHref: "#contacto",
    previewLabel: "Vista demostrativa",
    previewTitle: "Portal B2B en preparacion",
    previewDescription:
      "Area visual reservada para futuras consultas, referencias compartidas y seguimiento comercial.",
    features: [
      {
        id: "consultas",
        etiqueta: "Consultas",
        detalle: "Espacio previsto para centralizar solicitudes y mantener contexto empresarial.",
      },
      {
        id: "referencias",
        etiqueta: "Referencias",
        detalle: "Zona preparada para relacionar lineas, materiales y respuestas en una misma vista.",
      },
      {
        id: "continuidad",
        etiqueta: "Continuidad",
        detalle: "Base visual pensada para dar seguimiento sin exponer aun pedidos, precios ni cuentas reales.",
      },
    ],
  },
};

export type HomeHighlight = {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "calendar" | "layers";
};

export const homeHighlights: HomeHighlight[] = [
  {
    id: "calidad-garantizada",
    title: "Calidad garantizada",
    description: "Una seleccion demostrativa presentada con criterios visuales claros y consistentes.",
    icon: "shield",
  },
  {
    id: "stock-365-dias",
    title: "Stock los 365 dias",
    description: "Un mensaje comercial integrado como referencia visual dentro de este bloque de portada.",
    icon: "calendar",
  },
  {
    id: "variedad-ilimitada",
    title: "Variedad ilimitada",
    description: "Una vitrina inicial pensada para mostrar amplitud de opciones dentro del ecosistema textil.",
    icon: "layers",
  },
];

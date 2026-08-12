export type SearchQuickAction = {
  id: string;
  label: string;
  term: string;
};

export const searchSectionContent = {
  eyebrow: "Explora Ochotex",
  title: "¿Qué estás buscando?",
  description: "Encuentra telas, servicios y soluciones para tu proyecto.",
  placeholder: "Busca algodón, uniformes, tela deportiva o un servicio",
  helpText: "Puedes buscar por nombre, composición, categoría o uso.",
  idleHint: "Empieza con el nombre de una tela, una composición, una categoría o un uso.",
  emptyResultsNote: "Si no encuentras lo que buscas, también puedes escribirnos desde contacto.",
} as const;

export const searchQuickActions: SearchQuickAction[] = [
  { id: "quick-algodon", label: "Algodón", term: "algodon" },
  { id: "quick-uniformes", label: "Uniformes", term: "uniformes" },
  { id: "quick-deportivo", label: "Deportivo", term: "deportivo" },
  { id: "quick-produccion", label: "Producción", term: "produccion" },
  { id: "quick-servicios", label: "Servicios", term: "servicios" },
];

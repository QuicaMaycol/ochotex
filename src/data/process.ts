export type ProcessStep = {
  numero: string;
  titulo: string;
  descripcion: string;
  icono?: string;
  orden: number;
};

export type ProcessContent = {
  pendienteConfirmacion: boolean;
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  steps: ProcessStep[];
};

export const processContent: ProcessContent = {
  pendienteConfirmacion: true,
  eyebrow: "Proceso de atencion",
  title: "Una secuencia clara para orientar cada consulta.",
  description:
    "Conoce una forma ordenada de acompanar cada consulta textil desde el primer contacto.",
  actionLabel: "Iniciar una consulta",
  steps: [
    {
      numero: "01",
      titulo: "Cuentanos que necesitas.",
      descripcion: "Recibimos una primera referencia del proyecto, uso esperado y contexto general.",
      icono: "Entrada",
      orden: 1,
    },
    {
      numero: "02",
      titulo: "Revisamos las alternativas.",
      descripcion: "Comparamos alternativas para orientar la busqueda con mas claridad.",
      icono: "Revision",
      orden: 2,
    },
    {
      numero: "03",
      titulo: "Definimos la solucion adecuada.",
      descripcion: "Organizamos la propuesta textil mas coherente segun las necesidades planteadas.",
      icono: "Definicion",
      orden: 3,
    },
    {
      numero: "04",
      titulo: "Coordinamos los siguientes pasos.",
      descripcion: "Cerramos la consulta inicial con una continuidad ordenada para avanzar.",
      icono: "Coordinacion",
      orden: 4,
    },
  ],
};

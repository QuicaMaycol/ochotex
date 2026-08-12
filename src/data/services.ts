import type { Service } from "@/types/service";

export const demoServices: Service[] = [
  {
    id: "service-001",
    nombre: "Asesoría y selección de materiales",
    slug: "asesoria-seleccion-materiales",
    orden: 1,
    descripcionCorta:
      "Orientación inicial para revisar materiales textiles según el contexto de cada proyecto.",
    descripcionCompleta:
      "Acompañamos la revisión inicial de materiales para ayudarte a identificar alternativas acordes al uso, al contexto y a las prioridades de tu proyecto.",
    beneficioPrincipal: "Ayuda a tomar decisiones iniciales con mayor claridad.",
    aspectosIncluidos: [
      "Revisión general del tipo de requerimiento",
      "Comparación preliminar de alternativas textiles",
      "Organización básica de criterios para avanzar",
    ],
    palabrasClave: ["asesoria", "materiales", "seleccion", "textiles", "orientacion"],
    activo: true,
    contenidoDemostrativo: true,
  },
  {
    id: "service-002",
    nombre: "Desarrollo de soluciones textiles",
    slug: "desarrollo-soluciones-textiles",
    orden: 2,
    descripcionCorta:
      "Revisión de alternativas textiles para orientar soluciones según necesidades específicas.",
    descripcionCompleta:
      "Organizamos una mirada general de materiales y enfoques posibles para dar forma a una solución textil más coherente con cada requerimiento.",
    beneficioPrincipal: "Permite estructurar una propuesta textil más coherente para cada caso.",
    aspectosIncluidos: [
      "Revisión de objetivos del proyecto",
      "Definición preliminar de líneas de solución",
      "Síntesis de prioridades para siguientes pasos",
    ],
    palabrasClave: ["desarrollo", "soluciones", "textil", "proyecto", "propuesta"],
    activo: true,
    contenidoDemostrativo: true,
  },
  {
    id: "service-003",
    nombre: "Preparación y coordinación de pedidos",
    slug: "preparacion-coordinacion-pedidos",
    orden: 3,
    descripcionCorta:
      "Organización inicial de la información necesaria para preparar y coordinar pedidos.",
    descripcionCompleta:
      "Reunimos la información clave de referencias, prioridades y siguientes pasos para facilitar una coordinación más clara.",
    beneficioPrincipal: "Ordena la información clave antes de una futura operación más detallada.",
    aspectosIncluidos: [
      "Revisión general de referencias necesarias",
      "Listado básico de elementos a coordinar",
      "Seguimiento inicial del estado del requerimiento",
    ],
    palabrasClave: ["pedidos", "coordinacion", "preparacion", "seguimiento", "referencias"],
    activo: true,
    contenidoDemostrativo: true,
  },
  {
    id: "service-004",
    nombre: "Atención para proyectos empresariales",
    slug: "atencion-proyectos-empresariales",
    orden: 4,
    descripcionCorta:
      "Acompañamiento preliminar para organizaciones que requieren una gestión textil más estructurada.",
    descripcionCompleta:
      "Brindamos una atención inicial pensada para consultas empresariales que requieren más contexto, seguimiento y claridad al momento de evaluar alternativas.",
    beneficioPrincipal: "Facilita una conversación inicial más ordenada para proyectos de mayor escala organizativa.",
    aspectosIncluidos: [
      "Levantamiento inicial del contexto empresarial",
      "Identificación básica de prioridades del proyecto",
      "Preparación de información para una siguiente etapa",
    ],
    palabrasClave: ["empresarial", "proyectos", "atencion", "organizacion", "gestion"],
    activo: true,
    contenidoDemostrativo: true,
  },
];

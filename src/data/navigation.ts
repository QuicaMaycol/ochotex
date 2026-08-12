export type NavigationItem = {
  id: string;
  label: string;
  href: string;
};

// Datos demostrativos de navegacion. No representan la estructura oficial final de Ochotex.
export const mainNavigation: NavigationItem[] = [
  { id: "inicio", label: "Inicio", href: "/#inicio" },
  { id: "nosotros", label: "Nosotros", href: "/#nosotros" },
  { id: "servicios", label: "Servicios", href: "/#servicios" },
  { id: "productos", label: "Productos", href: "/#productos" },
  { id: "contacto", label: "Contacto", href: "/#contacto" },
];

export type ContactInquiryType = {
  value: string;
  label: string;
};

export type ContactContent = {
  pendingConfirmation: boolean;
  eyebrow: string;
  title: string;
  description: string;
  formTitle: string;
  detailsTitle: string;
  submitLabel: string;
  successMessage: string;
  infoItems: Array<{
    id: string;
    label: string;
    value: string;
  }>;
  inquiryTypes: ContactInquiryType[];
  footerNote: string;
};

export const contactContent: ContactContent = {
  pendingConfirmation: true,
  eyebrow: "Contacto",
  title: "Conversemos sobre tu consulta textil.",
  description:
    "Estamos preparando un canal de contacto claro para atender consultas sobre telas y servicios.",
  formTitle: "Envía tu consulta",
  detailsTitle: "Información por confirmar",
  submitLabel: "Enviar consulta",
  successMessage: "Consulta lista. El envío real se habilitará posteriormente.",
  infoItems: [
    { id: "telefono", label: "Teléfono", value: "Pendiente de confirmación" },
    { id: "correo", label: "Correo", value: "Pendiente de confirmación" },
    { id: "direccion", label: "Dirección", value: "Pendiente de confirmación" },
    { id: "horario", label: "Horario", value: "Pendiente de confirmación" },
    { id: "redes", label: "Redes", value: "Pendiente de confirmación" },
  ],
  inquiryTypes: [
    { value: "telas", label: "Información sobre telas" },
    { value: "servicios", label: "Información sobre servicios" },
    { value: "proyecto-empresarial", label: "Proyecto empresarial" },
    { value: "otra", label: "Otra consulta" },
  ],
  footerNote: "Datos comerciales pendientes de confirmación",
};

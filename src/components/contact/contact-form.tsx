"use client";

import { useMemo, useState } from "react";

import type { ContactInquiryType } from "@/data/contact";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { cx } from "@/lib/utils/cx";

type ContactFormValues = {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  tipoConsulta: string;
  mensaje: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

type ContactFormProps = {
  inquiryTypes: ContactInquiryType[];
  submitLabel: string;
  successMessage: string;
};

const initialValues: ContactFormValues = {
  nombre: "",
  empresa: "",
  correo: "",
  telefono: "",
  tipoConsulta: "",
  mensaje: "",
};

export function ContactForm({ inquiryTypes, submitLabel, successMessage }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitMessage, setSubmitMessage] = useState("");

  const isSuccess = useMemo(() => submitMessage.length > 0, [submitMessage]);
  const messageLength = values.mensaje.trim().length;

  function updateValue<Key extends keyof ContactFormValues>(field: Key, value: ContactFormValues[Key]) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
    setSubmitMessage("");
  }

  function validateForm() {
    const nextErrors: ContactFormErrors = {};
    const normalizedEmail = values.correo.trim();

    if (!values.nombre.trim()) {
      nextErrors.nombre = "Ingresa tu nombre.";
    }

    if (!normalizedEmail) {
      nextErrors.correo = "Ingresa un correo.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      nextErrors.correo = "Ingresa un correo válido.";
    }

    if (!values.tipoConsulta) {
      nextErrors.tipoConsulta = "Selecciona un tipo de consulta.";
    }

    if (!values.mensaje.trim()) {
      nextErrors.mensaje = "Escribe un mensaje.";
    }

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const invalidFieldIds: Array<[keyof ContactFormValues, string]> = [
        ["nombre", "contact-name"],
        ["correo", "contact-email"],
        ["tipoConsulta", "contact-inquiry-type"],
        ["mensaje", "contact-message"],
        ["empresa", "contact-company"],
        ["telefono", "contact-phone"],
      ];
      const firstInvalidField = invalidFieldIds.find(([field]) => nextErrors[field]);

      if (firstInvalidField) {
        document.getElementById(firstInvalidField[1])?.focus();
      }

      return;
    }

    setSubmitMessage(successMessage);
    setValues(initialValues);
  }

  return (
    <form className="grid gap-5" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="contact-name"
          label="Nombre"
          value={values.nombre}
          error={errors.nombre}
          onChange={(event) => updateValue("nombre", event.target.value)}
        />

        <TextField
          id="contact-company"
          label="Empresa"
          value={values.empresa}
          helpText="Opcional"
          onChange={(event) => updateValue("empresa", event.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="contact-email"
          label="Correo"
          type="email"
          value={values.correo}
          error={errors.correo}
          onChange={(event) => updateValue("correo", event.target.value)}
        />

        <TextField
          id="contact-phone"
          label="Teléfono"
          value={values.telefono}
          helpText="Opcional"
          onChange={(event) => updateValue("telefono", event.target.value)}
        />
      </div>

      <label className="grid gap-2" htmlFor="contact-inquiry-type">
        <span className="text-sm font-medium text-foreground">Tipo de consulta</span>
        <select
          id="contact-inquiry-type"
          value={values.tipoConsulta}
          aria-invalid={Boolean(errors.tipoConsulta)}
          aria-describedby={errors.tipoConsulta ? "contact-inquiry-type-message" : undefined}
          onChange={(event) => updateValue("tipoConsulta", event.target.value)}
          className={cx(
            "min-h-12 rounded-[1.1rem] border bg-white px-4 text-sm text-foreground shadow-[0_10px_24px_rgba(22,28,34,0.05)] focus:outline-none focus:ring-2 focus:ring-primary/14",
            errors.tipoConsulta ? "border-error/60 focus:border-error" : "border-border focus:border-primary",
          )}
        >
          <option value="">Selecciona una opción</option>
          {inquiryTypes.map((inquiryType) => (
            <option key={inquiryType.value} value={inquiryType.value}>
              {inquiryType.label}
            </option>
          ))}
        </select>
        {errors.tipoConsulta ? (
          <span id="contact-inquiry-type-message" className="text-sm text-error">
            {errors.tipoConsulta}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2" htmlFor="contact-message">
        <span className="text-sm font-medium text-foreground">Mensaje</span>
        <textarea
          id="contact-message"
          value={values.mensaje}
          aria-invalid={Boolean(errors.mensaje)}
          aria-describedby="contact-message-message"
          onChange={(event) => updateValue("mensaje", event.target.value)}
          className={cx(
            "min-h-36 rounded-[1.1rem] border bg-white px-4 py-3 text-sm text-foreground placeholder:text-secondary shadow-[0_10px_24px_rgba(22,28,34,0.05)] focus:outline-none focus:ring-2 focus:ring-primary/14",
            errors.mensaje ? "border-error/60 focus:border-error" : "border-border focus:border-primary",
          )}
          maxLength={500}
          placeholder="Describe brevemente tu consulta."
        />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          {errors.mensaje ? (
            <span id="contact-message-message" className="text-error">
              {errors.mensaje}
            </span>
          ) : (
            <span id="contact-message-message" className="text-text-muted">
              Puedes dejar una descripción general. El envío real aún no está habilitado.
            </span>
          )}
          <span className="font-medium text-secondary">{messageLength}/500</span>
        </div>
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button className="min-h-12 rounded-none px-4 shadow-none" type="submit">
          {submitLabel}
        </Button>

        <p aria-live="polite" className={cx("text-sm leading-6", isSuccess ? "text-success" : "text-text-muted")}>
          {submitMessage}
        </p>
      </div>
    </form>
  );
}

import { ContactForm } from "@/components/contact/contact-form";
import { DemoImagePanel } from "@/components/ui/demo-image-panel";
import { contactContent } from "@/data/contact";

export function ContactSection() {
  return (
    <section id="contacto" className="anchor-section space-y-8" aria-labelledby="contacto-titulo">
      <div className="section-heading-block max-w-4xl">
        <p className="section-heading-eyebrow text-secondary">{contactContent.eyebrow}</p>
        <h2
          id="contacto-titulo"
          className="section-heading-title display-title text-3xl font-semibold text-foreground sm:text-4xl"
        >
          {contactContent.title}
        </h2>
        <p className="section-heading-description text-sm text-text-muted sm:text-base">
          {contactContent.description}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)] lg:items-start">
        <div className="space-y-5 rounded-[1.6rem] border border-[#9fb6c6] bg-[linear-gradient(160deg,rgba(247,251,253,0.96),rgba(233,241,246,0.95)_60%,rgba(220,232,239,0.96))] px-5 py-5 shadow-[0_18px_34px_rgba(16,34,48,0.08)] sm:px-6 sm:py-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">{contactContent.formTitle}</h3>
            <p className="text-sm leading-7 text-text-muted">
              Completa el formulario y deja preparada tu consulta para una futura atención directa.
            </p>
          </div>

          <div className="rounded-[1.1rem] border border-[#bfded1] bg-white/52 px-4 py-3 text-sm leading-7 text-text-muted">
            Selecciona el tema principal de tu consulta para orientar mejor la demostración del
            contacto y del futuro Portal B2B.
          </div>

          <ContactForm
            inquiryTypes={contactContent.inquiryTypes}
            submitLabel={contactContent.submitLabel}
            successMessage={contactContent.successMessage}
          />
        </div>

        <aside className="space-y-5 rounded-[1.6rem] border border-[#aac0cf] bg-[linear-gradient(180deg,rgba(230,239,245,0.94),rgba(244,248,251,0.92))] px-5 py-5 shadow-[0_18px_34px_rgba(16,34,48,0.06)] sm:px-6 sm:py-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">{contactContent.detailsTitle}</h3>
            <p className="text-sm leading-7 text-text-muted">
              Estos datos se publicarán cuando Ochotex confirme la información comercial.
            </p>
          </div>

          <DemoImagePanel
            src="/demo/carousel/textil-demo-02.png"
            alt="Imagen textil demostrativa para la sección de contacto."
            caption="Apoyo visual demostrativo mientras se completa la información comercial."
            className="min-h-[13rem] rounded-[1.35rem]"
            imageClassName="scale-[1.02]"
          />

          <dl className="grid gap-4">
            {contactContent.infoItems.map((item) => (
              <div key={item.id} className="border-b border-border/75 pb-3">
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-secondary">
                  {item.label}
                </dt>
                <dd className="mt-2 text-sm leading-7 text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

import { BrandLogo } from "@/components/brand/brand-logo";
import Link from "next/link";

import { PageContainer } from "@/components/layout/page-container";
import type { SiteConfig } from "@/config/site";
import { contactContent } from "@/data/contact";

type SiteFooterProps = {
  site: SiteConfig;
};

export function SiteFooter({ site }: SiteFooterProps) {
  return (
    <footer className="border-t border-[color:var(--accent-soft)]/24 bg-[linear-gradient(180deg,rgba(10,24,36,0.995),rgba(13,32,46,0.99))] text-[color:var(--text-on-dark)]">
      <PageContainer className="py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="space-y-4">
            <div className="w-[8.5rem] sm:w-[9.5rem]">
              <BrandLogo sizes="152px" />
            </div>
            <p className="max-w-xl text-sm leading-7 text-[color:var(--text-muted-on-dark)]">
              Telas y servicios para acompañar consultas y proyectos textiles.
            </p>
            <p className="inline-flex w-fit rounded-full border border-[color:var(--accent-soft)]/26 bg-white/6 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--text-soft-on-dark)]">
              {contactContent.footerNote}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {site.navigation.main.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-[1rem] border border-[color:var(--accent-soft)]/12 bg-white/4 px-4 py-3 text-sm text-[color:var(--text-on-dark)] transition duration-200 hover:border-[color:var(--accent-soft)]/34 hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-[color:var(--accent-soft)]/22 pt-4 text-sm text-[color:var(--text-soft-on-dark)]">
          (c) 2026 Ochotex. Todos los derechos reservados.
        </div>
      </PageContainer>
    </footer>
  );
}

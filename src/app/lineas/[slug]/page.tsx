import { notFound } from "next/navigation";

import { LineaDetailHero } from "@/components/lineas/linea-detail-hero";
import { LineaProductGrid } from "@/components/lineas/linea-product-grid";
import { PageContainer, SiteFooter, SiteHeader } from "@/components/layout";
import { siteConfig } from "@/config/site";
import { getLineaBySlug, getLineaStaticParams } from "@/data/lineas";

type LineaDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getLineaStaticParams();
}

export default async function LineaDetailPage({ params }: LineaDetailPageProps) {
  const { slug } = await params;
  const linea = getLineaBySlug(slug);

  if (!linea) {
    notFound();
  }

  return (
    <>
      <SiteHeader site={siteConfig} />
      <main id="contenido-principal" className="min-h-screen pb-8 sm:pb-12 lg:pb-14">
        <section className="bg-[#f4f6f8] py-8 sm:py-10 lg:py-12">
          <PageContainer className="space-y-8 sm:space-y-10">
            <LineaDetailHero linea={linea} />
            <LineaProductGrid linea={linea} />
          </PageContainer>
        </section>
      </main>
      <SiteFooter site={siteConfig} />
    </>
  );
}

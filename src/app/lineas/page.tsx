import { PageContainer, SiteFooter, SiteHeader } from "@/components/layout";
import { LineasBrowser } from "@/components/lineas/lineas-browser";
import { siteConfig } from "@/config/site";
import { lineasCarouselSlides } from "@/data/lineas-carousel";
import { demoLineas } from "@/data/lineas";
import { LineasHeroCarousel } from "@/components/lineas/lineas-hero-carousel";

export default function LineasPage() {
  return (
    <>
      <SiteHeader site={siteConfig} />
      <main id="contenido-principal" className="min-h-screen pb-8 sm:pb-12 lg:pb-14">
        <LineasHeroCarousel slides={lineasCarouselSlides} />
        <section className="bg-[#f4f6f8] py-8 sm:py-10 lg:py-12">
          <PageContainer>
            <LineasBrowser lineas={demoLineas} />
          </PageContainer>
        </section>
      </main>
      <SiteFooter site={siteConfig} />
    </>
  );
}

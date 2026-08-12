import { HeroTimeMachine } from "@/components/hero/hero-time-machine";
import { PageContainer, SiteFooter, SiteHeader } from "@/components/layout";
import { CatalogSearch } from "@/components/search/catalog-search";
import {
  AboutSection,
  ContactSection,
  HomeHighlightsSection,
  ProductsSection,
  ProjectsSection,
  ServicesSection,
} from "@/components/sections";
import { heroSlides } from "@/data/hero-slides";
import { siteConfig } from "@/config/site";
import { homeHighlights } from "@/data/home-highlights";

export default function Home() {
  return (
    <>
      <SiteHeader site={siteConfig} />
      <main id="contenido-principal" className="min-h-screen pb-8 sm:pb-12 lg:pb-14">
        <HeroTimeMachine id="inicio" slides={heroSlides} />
        <div className="section-shell section-shell-light">
          <PageContainer className="py-8 sm:py-10 lg:py-12">
            <HomeHighlightsSection highlights={homeHighlights} />
          </PageContainer>
        </div>
        <div className="section-shell section-shell-white">
          <PageContainer className="py-8 sm:py-10 lg:py-12">
            <CatalogSearch />
          </PageContainer>
        </div>
        <div className="section-shell section-shell-soft">
          <PageContainer className="py-8 sm:py-10 lg:py-12">
            <ProjectsSection />
          </PageContainer>
        </div>
        <div className="section-shell section-shell-white">
          <PageContainer className="py-8 sm:py-10 lg:py-12">
            <AboutSection />
          </PageContainer>
        </div>
        <div className="section-shell section-shell-light">
          <PageContainer className="py-8 sm:py-10 lg:py-12">
            <ServicesSection />
          </PageContainer>
        </div>
        <div className="section-shell section-shell-deep">
          <PageContainer className="py-8 sm:py-10 lg:py-12">
            <ProductsSection />
          </PageContainer>
        </div>
        <div className="section-shell section-shell-light">
          <PageContainer className="py-8 sm:py-10 lg:py-12">
            <ContactSection />
          </PageContainer>
        </div>
      </main>
      <SiteFooter site={siteConfig} />
    </>
  );
}

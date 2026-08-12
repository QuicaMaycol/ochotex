"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { PageContainer } from "@/components/layout/page-container";
import { MenuIcon } from "@/components/navigation/header-icons";
import { MainNav } from "@/components/navigation/main-nav";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { SearchTrigger } from "@/components/search/search-trigger";
import { Button } from "@/components/ui/button";
import type { SiteConfig } from "@/config/site";
import { cx } from "@/lib/utils/cx";

type SiteHeaderProps = {
  site: SiteConfig;
};

const homeSectionIds = ["inicio", "nosotros", "servicios", "productos", "contacto"] as const;
const introPreviewEventName = "8tex:intro-preview";

export function SiteHeader({ site }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>(pathname === "/" ? "inicio" : "");
  const activeIds = useMemo(() => new Set<string>(homeSectionIds), []);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    function resolveActiveSection() {
      if (window.scrollY < 24) {
        setActiveId("inicio");
        return;
      }

      const probeY = 84 + window.innerHeight * 0.24;
      let nextActiveId = "inicio";

      for (const id of homeSectionIds) {
        const section = document.getElementById(id);
        if (!section) {
          continue;
        }

        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY) {
          nextActiveId = id;
        } else {
          break;
        }
      }

      setActiveId(nextActiveId);
    }

    resolveActiveSection();
    window.addEventListener("scroll", resolveActiveSection, { passive: true });
    window.addEventListener("resize", resolveActiveSection);

    return () => {
      window.removeEventListener("scroll", resolveActiveSection);
      window.removeEventListener("resize", resolveActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    function handleHashChange() {
      const hashId = window.location.hash.replace("#", "");
      if (hashId && activeIds.has(hashId)) {
        setActiveId(hashId);
      } else if (pathname === "/") {
        setActiveId("inicio");
      } else {
        setActiveId("");
      }
    }

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [activeIds, pathname]);

  function previewIntro() {
    window.dispatchEvent(new Event(introPreviewEventName));
  }

  function goToContact() {
    router.push("/#contacto");
  }

  return (
    <header
      className={cx(
        "sticky top-0 z-50 border-b transition duration-200",
        isScrolled
          ? "border-border bg-background/96 shadow-[var(--shadow-header)] backdrop-blur-sm"
          : "border-transparent bg-background/92",
      )}
    >
      <PageContainer className="relative">
        <div className="flex min-h-[var(--header-height)] items-center justify-between gap-3">
          <Link
            href={pathname === "/" ? "/#inicio" : "/"}
            aria-label="8tex Peru, volver al inicio"
            className="inline-flex min-h-11 shrink-0 items-center rounded-[var(--radius-pill)] py-2 focus-visible:rounded-[var(--radius-pill)]"
          >
            <BrandLogo
              className="w-[6.7rem] sm:w-[7.5rem]"
              imageClassName={cx(
                "drop-shadow-[0_2px_8px_rgba(15,31,42,0.12)]",
                isScrolled ? "" : "drop-shadow-[0_3px_12px_rgba(15,31,42,0.08)]",
              )}
              sizes="(max-width: 640px) 107px, 120px"
              priority
            />
          </Link>

          <div className="hidden min-[880px]:flex min-[880px]:items-center min-[880px]:gap-3">
            <MainNav activeId={activeId} items={site.navigation.main} onItemSelect={setActiveId} />
            <Button variant="secondary" onClick={previewIntro}>
              Ver inicio
            </Button>
            <SearchTrigger />
            <Button icon=">" onClick={goToContact}>
              {site.actions.contactLabel}
            </Button>
          </div>

          <div className="flex items-center gap-2 min-[880px]:hidden">
            <button
              type="button"
              onClick={previewIntro}
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-pill)] border border-border bg-white/85 px-3 py-2 text-sm font-medium text-foreground shadow-sm hover:border-primary/25 hover:bg-surface focus-visible:rounded-[var(--radius-pill)]"
            >
              Ver inicio
            </button>
            <SearchTrigger compact />
            <button
              type="button"
              aria-label={menuOpen ? "Cerrar menu principal" : "Abrir menu principal"}
              aria-expanded={menuOpen}
              aria-controls="menu-movil-principal"
              onClick={() => setMenuOpen((value) => !value)}
              className={cx(
                "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-white/85 text-foreground shadow-sm",
                "hover:border-primary/25 hover:bg-surface focus-visible:rounded-full",
              )}
            >
              <MenuIcon className="h-5 w-5" open={menuOpen} />
            </button>
          </div>
        </div>

        <MobileMenu
          activeId={activeId}
          items={site.navigation.main}
          menuId="menu-movil-principal"
          onClose={() => setMenuOpen(false)}
          onItemSelect={setActiveId}
          open={menuOpen}
          primaryActionHref="/#contacto"
          primaryActionLabel={site.actions.contactLabel}
        />
      </PageContainer>
    </header>
  );
}

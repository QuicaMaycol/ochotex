import { apiConfig } from "@/config/api";
import { mainNavigation } from "@/data/navigation";

export type SiteConfig = {
  publicName: string;
  technicalName: string;
  description: string;
  navigation: {
    main: typeof mainNavigation;
  };
  actions: {
    contactLabel: string;
    searchLabel: string;
  };
  contact: {
    note: string;
  };
  api: {
    baseUrl: string;
  };
};

export const siteConfig: SiteConfig = {
  publicName: "Ochotex",
  technicalName: "Sis8tex",
  description:
    "Experiencia web inicial de Ochotex para presentar telas, servicios y atencion comercial.",
  navigation: {
    main: mainNavigation,
  },
  actions: {
    contactLabel: "Contactanos",
    searchLabel: "Buscar",
  },
  contact: {
    note: "Pendiente de confirmacion por parte de Ochotex.",
  },
  api: {
    baseUrl: apiConfig.publicUrl,
  },
};

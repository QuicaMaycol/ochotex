import type { Metadata } from "next";
import localFont from "next/font/local";

import { DailyBrandIntro } from "@/components/intro/daily-brand-intro";

import "./globals.css";

// Nota tecnica: Segoe UI y Bahnschrift siguen pendientes de verificacion de licencia antes de distribuirse como fuentes web.
const bodyFont = localFont({
  src: "../assets/fonts/segoe-ui.ttf",
  variable: "--font-body",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const displayFont = localFont({
  src: "../assets/fonts/bahnschrift.ttf",
  variable: "--font-display",
  display: "swap",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "8tex Peru",
  description: "Explora la propuesta visual y el catalogo demostrativo de 8tex Peru.",
};

const brandIntroBootstrapScript = `(function(){try{var key="8tex_intro_last_seen";var now=new Date();var today=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");var lastSeen=window.localStorage.getItem(key);document.documentElement.setAttribute("data-brand-intro",lastSeen===today?"skip":"show");}catch(e){document.documentElement.setAttribute("data-brand-intro","skip");}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-brand-intro="show" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: brandIntroBootstrapScript }} />
      </head>
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        <a className="skip-link" href="#contenido-principal">
          Saltar al contenido
        </a>
        <DailyBrandIntro />
        {children}
      </body>
    </html>
  );
}

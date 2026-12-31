import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./chrome.css";
import "./hero.css";
import "./projects.css";
import "./dialog.css";
import "./about.css";
import "./bio.css";
import "./contact.css";
import "./art.css";
import "./art-projects.css";
import { site } from "@/data/site";
import { basePath } from "@/lib/asset";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const origin = new URL(rawSiteUrl).origin;
// Funciona tanto em usuario.github.io quanto em usuario.github.io/nome-do-repo.
const siteUrl = `${origin}${basePath}`;
const ogImageUrl = `${siteUrl}/og-v3.png`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: `${site.name} — Portfólio`,
  description:
    "Portfólio de Victor Alves de Almeida, desenvolvedor backend com projetos em Python, Java, JavaScript, TypeScript, APIs REST e Next.js. Formado em Segurança da Informação pela Fatec Ourinhos.",
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [
    "Victor Alves de Almeida",
    "portfólio",
    "desenvolvimento de software",
    "desenvolvedor backend",
    "backend",
    "frontend",
    "full-stack",
    "APIs REST",
    "Python",
    "Java",
    "JavaScript",
    "TypeScript",
    "Spring Framework",
    "Spring Boot",
    "Next.js",
    "SQL",
    "Docker",
    "Git",
    "ETL",
    "AWS",
    "Segurança da Informação",
    "Fatec Ourinhos",
    "Currículo Lattes",
    "GitHub Pages",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: `${site.name} — Portfólio`,
    title: `${site.name} — Portfólio`,
    description:
      "Projetos de backend, dados e frontend de Victor Alves de Almeida: pipeline ETL em Python, microsserviços em Java, dashboards em Excel e interfaces em Next.js.",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Victor Alves de Almeida — portfólio de desenvolvimento de software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Portfólio`,
    description:
      "Projetos de backend, dados e frontend de Victor Alves de Almeida: pipeline ETL em Python, microsserviços em Java, dashboards em Excel e interfaces em Next.js.",
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#D3D3D3" },
    { media: "(prefers-color-scheme: dark)", color: "#021B2E" },
  ],
};

// Tema escuro (nebulosa azul/esmeralda) e PT-BR são os padrões; o armazenamento
// só ativa o tema claro ("light") ou o inglês ("en") antes da hidratação.
const initScript = `(function(){var t="dark",l="pt";try{var s=localStorage.getItem("victor-theme");if(s==="light"){t="light";}var g=localStorage.getItem("victor-lang");if(g==="en"){l="en";}}catch(e){}if("IntersectionObserver" in window){document.documentElement.classList.add("js");}document.documentElement.dataset.theme=t;document.documentElement.dataset.lang=l;if(l==="en"){document.documentElement.lang="en";}})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        {children}
      </body>
    </html>
  );
}

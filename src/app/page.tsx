"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProjectsSection from "@/components/ProjectsSection";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Bio from "@/components/Bio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LocaleEffects from "@/components/LocaleEffects";
import { useI18n } from "@/i18n/useI18n";

export default function HomePage() {
  const { t } = useI18n();

  return (
    <>
      <LocaleEffects />
      <a className="skip-link" href="#conteudo">
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Marquee />
        <ProjectsSection />
        <About />
        <Stack />
        <Bio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

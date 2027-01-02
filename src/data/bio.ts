import type { Locale } from "@/i18n/config";

export interface BioLanguage {
  name: string;
  level: string;
}

export interface BioEducation {
  title: string;
  meta: string;
  text: string;
}

export interface BioContent {
  headline: string;
  summary: string[];
  skills: string[];
  languages: BioLanguage[];
  education: BioEducation;
  learning: string[];
  interests: string[];
}

// Resumo baseado nas informações públicas do perfil no LinkedIn
// (https://www.linkedin.com/in/victoralvesdealmeida/) e no currículo Lattes.
export const bioContent: Record<Locale, BioContent> = {
  pt: {
    headline: "Formado em Tecnologia em Segurança da Informação pela Fatec Ourinhos.",
    summary: [
      "Desenvolvo projetos de software com foco em backend: APIs REST, integração entre serviços, regras de negócio e análise de dados. Essa combinação aparece no pipeline ETL, nos microsserviços em Java e nos dashboards.",
      "Antes de escrever código, procuro entender o fluxo completo: entrada, processamento, saída e onde o sistema pode falhar. Isso vale para um pipeline de dados, uma API ou uma página simples. Também procuro registrar o motivo de cada decisão técnica.",
      "Hoje estudo JavaScript, TypeScript e Java, com foco em Arquitetura: Integração e desenvolvimento de APIs e em IA & Produtividade: Codex, DeepSeek, OpenCode e Antigravity, usando o Orca (Agent IDE) para trabalhar com agentes de código em paralelo.",
    ],
    skills: [
      "Java",
      "Python",
      "JavaScript",
      "Spring Framework",
      "APIs REST",
      "Git",
      "GitHub",
      "Antigravity",
      "OpenCode",
      "Orca Agent IDE",
    ],
    languages: [
      { name: "Português", level: "Nativo ou bilíngue" },
      { name: "Inglês", level: "Conhecimento profissional limitado" },
    ],
    education: {
      title: "Tecnologia em Segurança da Informação",
      meta: "Fatec Ourinhos · 2021 — 2025",
      text: "TCC: guia para a construção de um servidor de controle parental, reunindo infraestrutura, redes e segurança.",
    },
    learning: [
      "JavaScript, TypeScript e Java em projetos e trilhas de estudo",
      "Arquitetura: Integração e desenvolvimento de APIs",
      "IA & Produtividade: Codex, DeepSeek, OpenCode e Antigravity",
      "Orca (Agent IDE) para orquestrar agentes de código em paralelo",
      "Git e GitHub no versionamento dos projetos",
    ],
    interests: [
      "Linguagens: JavaScript, TypeScript e Java",
      "Arquitetura: Integração e desenvolvimento de APIs",
      "IA & Produtividade: Codex, DeepSeek, OpenCode e Antigravity",
      "Agent IDE: Orca",
      "Agente de código: OpenCode",
    ],
  },
  en: {
    headline: "Graduate in Information Security Technology from Fatec Ourinhos.",
    summary: [
      "I build software projects focused on backend: REST APIs, service integration, business rules and data analysis. That mix shows up in the ETL pipeline, the Java microservices and the dashboards.",
      "Before writing code, I try to understand the whole flow: input, processing, output and where the system can fail. That applies to a data pipeline, an API or a simple page. I also try to record the reasoning behind each technical decision.",
      "Today I'm studying JavaScript, TypeScript and Java, focusing on Architecture: API integration and development and on AI & Productivity: Codex, DeepSeek, OpenCode and Antigravity, using Orca (Agent IDE) to work with parallel coding agents.",
    ],
    skills: [
      "Java",
      "Python",
      "JavaScript",
      "Spring Framework",
      "REST APIs",
      "Git",
      "GitHub",
      "Antigravity",
      "OpenCode",
      "Orca Agent IDE",
    ],
    languages: [
      { name: "Portuguese", level: "Native or bilingual" },
      { name: "English", level: "Limited working proficiency" },
    ],
    education: {
      title: "Information Security Technology",
      meta: "Fatec Ourinhos · 2021 — 2025",
      text: "Capstone project: a guide to building a parental control server, combining infrastructure, networking and security.",
    },
    learning: [
      "JavaScript, TypeScript and Java in projects and study tracks",
      "Architecture: API integration and development",
      "AI & Productivity: Codex, DeepSeek, OpenCode and Antigravity",
      "Orca (Agent IDE) for running parallel coding agents",
      "Git and GitHub for versioning projects",
    ],
    interests: [
      "Languages: JavaScript, TypeScript and Java",
      "Architecture: API integration and development",
      "AI & Productivity: Codex, DeepSeek, OpenCode and Antigravity",
      "Agent IDE: Orca",
      "Coding agent: OpenCode",
    ],
  },
};

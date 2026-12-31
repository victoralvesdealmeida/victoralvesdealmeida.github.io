# Portfólio — Victor Alves de Almeida

Portfólio pessoal de front-end estático, feito com Next.js (App Router), TypeScript e CSS puro. O conteúdo é baseado em projetos e estudos reais publicados no GitHub ([victoralvesdealmeida](https://github.com/victoralvesdealmeida)): Pipeline ETL de GPUs NVIDIA, microsserviços Java com Docker, dashboard de vendas do Xbox em Excel, trilha `pre-leetcode-js`, estudos de POO e design patterns em Java, relatório de custos AWS, TypeScript com Bun, exercícios de programação e um prompt mentor de IA. A formação e os cursos vêm do currículo Lattes ([lattes.cnpq.br/8069747960050056](https://lattes.cnpq.br/8069747960050056)), e a seção Bio resume as informações públicas do perfil no LinkedIn ([victoralvesdealmeida](https://www.linkedin.com/in/victoralvesdealmeida/)). O site está disponível em português (PT-BR) e inglês (EN).

## Stack do site

- **Next.js 16** com `output: "export"` — o build gera arquivos estáticos em `out/`.
- **React 19** e **TypeScript 5.9**.
- **CSS puro** (sem framework de UI), com variáveis para os temas escuro e claro (o claro usa cinza neutro `#D3D3D3` como base), container queries nas prévias dos projetos e suporte a `prefers-reduced-motion`.
- **Fontsource local** (Bricolage Grotesque, Instrument Sans e JetBrains Mono), sem requisições a fontes externas.
- **lucide-react** para ícones de interface; ícones de marcas (GitHub e LinkedIn) em SVG próprio.
- Tema claro/escuro com persistência em `localStorage` (chave `victor-theme`) e script inline para evitar flash no carregamento.
- Idioma PT-BR/EN com persistência em `localStorage` (chave `victor-lang`), atributo `data-lang` no `<html>`, dicionários tipados em `src/i18n/` e HTML estático inicial em PT-BR. A troca traduz interface, navegação, estudos de caso, rodapé, página 404 e os textos das prévias ilustradas, além de atualizar `<html lang>`, título e metadados.
- Destaque em verde para TypeScript, Java, JavaScript, POO/OOP, APIs REST/REST APIs, Git, GitHub, GitHub Actions, VS Code, IntelliJ IDEA e Markdown nas seções Stack e Bio, no rodapé e no marquee.

## Rodando localmente

Requisitos: Node.js 20.9 ou superior (testado com Node 26) e npm.

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

Outros scripts:

```bash
npm run lint       # ESLint (configuração do Next.js)
npm run typecheck  # TypeScript sem emitir arquivos
npm run build      # exportação estática em out/
npm run preview    # serve a pasta out/ localmente
```

Para testar o build como se estivesse em um repositório de projeto do GitHub Pages (`usuario.github.io/nome-do-repo`):

```bash
# PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/nome-do-repo"; $env:NEXT_PUBLIC_SITE_URL="https://usuario.github.io/nome-do-repo"; npm run build
```

```bash
# bash
NEXT_PUBLIC_BASE_PATH=/nome-do-repo NEXT_PUBLIC_SITE_URL=https://usuario.github.io/nome-do-repo npm run build
```

## Deploy no GitHub Pages

O workflow pronto está em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Ele roda a cada push na branch `main`, faz o build com `NEXT_PUBLIC_BASE_PATH` e `NEXT_PUBLIC_SITE_URL` calculados pelo `actions/configure-pages` e publica a pasta `out/` com `actions/deploy-pages`.

Este projeto é publicado como site de usuário em **https://victoralvesdealmeida.github.io/**, a partir do repositório [victoralvesdealmeida.github.io](https://github.com/victoralvesdealmeida/victoralvesdealmeida.github.io).

Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**. Cada push na branch `main` inicia o build e a publicação. Também é possível executar o workflow manualmente em **Actions → Deploy no GitHub Pages → Run workflow**.

O build local gera a pasta `out/`, que pode ser servida por qualquer servidor de arquivos estáticos. A pasta é gerada novamente no workflow e não precisa ser versionada.
## Estrutura

```
src/
  app/
    layout.tsx            # fontes, metadados/OG, scripts de tema e idioma
    page.tsx              # composição da página
    not-found.tsx         # página 404 estática (conteúdo traduzível)
    globals.css           # tokens, reset, botões, utilitários e .tech-key
    chrome.css            # header, menu mobile, toggles de idioma e tema, reveal, 404
    hero.css              # hero, terminal, selo giratório, estatísticas, marquee
    projects.css          # grade e cartões de projeto
    dialog.css            # estudo de caso em <dialog> nativo
    about.css             # seção escura (Sobre, formação, princípios, radar) e Stack
    bio.css               # seção Bio e cartão de bio no contato
    contact.css           # bloco de contato e rodapé
    art.css               # prévias em CSS: ETL e pre-leetcode-js
    art-projects.css      # prévias em CSS dos demais projetos do GitHub
    icon.svg              # favicon
  components/             # Header, Hero, ProjectsSection, Bio, CaseStudyDialog, TechText, etc.
  data/
    site.ts               # dados pessoais, links e navegação (PT-BR/EN)
    projects.ts           # estudos de caso dos dez cartões de projeto (PT-BR)
    projects.en.ts        # versão em inglês dos mesmos dez estudos de caso
    bio.ts                # perfil (formação, competências, idiomas, aprendizado, interesses) em PT-BR e EN
  i18n/
    config.ts             # locales, chave de armazenamento e códigos de idioma
    ui.ts                 # textos da interface em PT-BR e EN
    art.ts                # textos das prévias ilustradas em PT-BR e EN
    dictionaries.ts       # dicionários consolidados por idioma
    useI18n.ts            # estado de idioma (data-lang, localStorage e observador)
  lib/
    asset.ts              # helper de caminhos com basePath
    tech.ts               # termos destacados em verde (PT-BR e equivalentes EN)
    useDocumentTitle.ts   # sincroniza o título da aba com o idioma ativo
public/
  og-v3.png                  # imagem de compartilhamento (1200×630)
.github/workflows/deploy.yml
```

## Conteúdo e transparência

- **Pipeline ETL — GPUs NVIDIA**: projeto autoral em Python/POO, com 6 GPUs analisadas, preço médio de R$ 2.816,67, benchmark médio de 126,7 e saídas em JSON, Markdown e log. O estudo de caso traz o link do repositório público.
- **Microsserviços Java com Docker**: estudo de arquitetura com Spring Boot 3 e Spring Cloud — service discovery com Eureka (`:8761`), API Gateway (`:8080`), auth (`:8081`), pedido (`:8082`) e pagamento (`:8083`), `docker-compose.yml` e `build-all.sh`. É apresentado como protótipo em fase inicial: os controllers guardam dados em memória, o compose referencia Dockerfiles não versionados e há imports/configuração pendentes de revisão para compilar e subir os serviços.
- **Dashboard de Vendas — Xbox**: planilha Excel com 4 abas (`Assets`, `Bases`, `Cálculos`, `Dashboard`), tabela de 295 assinantes, 3 planos (Core, Standard e Ultimate), tabelas dinâmicas, gráfico de barras e 4 perguntas de negócio sobre faturamento, renovação automática, EA Play e Minecraft Season Pass. Os números exibidos na prévia (295 assinantes, 7.633 de valor total, 3.571 de faturamento anual, 1.350 de EA Play e 1.800 de Minecraft) saem da própria planilha.
- **pre-leetcode-js**: trilha autoral de 50 exercícios em JavaScript divididos em 5 módulos, com runner próprio (testes e complexidade ciclomática), Vitest e ESLint. O portfólio não afirma que a trilha foi concluída.
- **Sistema de Gestão de Funcionários**: desafio DIO de POO em Java com `Funcionario` abstrata, `Gerente`, `Desenvolvedor`, `Estagiario` e `FolhaPagamentoService`. O total de R$ 18.850 e os nomes exibidos na prévia são os dados fictícios de exemplo do `Main.java`; nenhum CPF ou data de nascimento do código é reproduzido no site.
- **Simulador de API — Design Patterns**: desafio DIO em um único arquivo Java (`SimularAPI.java`), executado pelo terminal, aplicando Singleton, Strategy, Factory, Observer, Chain of Responsibility e Builder em consultas aos projetos fictícios Apollo, Orion, Zeus e Hermes.
- **Redução de Custos com AWS**: relatório textual do desafio DIO sobre a empresa fictícia Abstergo Industries, propondo EC2, S3 e Cost Explorer. Não há código nem provisionamento real; o texto do repositório credita a realização a Geovanna Gulia Bressani, e o estudo de caso registra essa atribuição.
- **TypeScript Essencial**: projeto de estudos em Bun/TypeScript com `tsconfig` estrito e os primeiros scripts da aula inicial (tipos, reatribuição e saída no console).
- **Atividades de Programação**: cartão único que reúne dois repositórios de exercícios — `Atividades-de-Programacao` (31 arquivos: 23 JavaScript, 3 Python e 5 HTML) e `Atividade-DIO-Operadores-Litros-por-KM-` (calculadora de custo de viagem).
- **Mentor de Aprendizado**: template de prompt em texto com 9 seções para uma IA atuar como mentor, com lista de exercícios, dica obrigatória, mínimo de 10 questões por tema e fontes confiáveis.
- **Formação**: graduação em Segurança da Informação pela Fatec Ourinhos (2021–2025), com TCC sobre um servidor de controle parental; cursos complementares em Java & Cloud, Ciência de Dados com Python, AWS Academy, Cisco e outros, conforme o currículo Lattes.
- **Repositórios e projetos fora do portfólio**: `Maratona-Java-Virado-no-Jiraya` não foi incluído; o repositório de perfil `victoralvesdealmeida` também fica de fora, assim como os forks sem commits próprios (`pre-leetcode-ts`, `partituras-mcp` e `tech-skills-br`).
- **Bio e LinkedIn**: a seção Bio (entre Stack e Contato) reúne formação acadêmica (com o tema do TCC), competências principais (Java, Python, JavaScript, Spring Framework, APIs REST, Git e GitHub), idiomas, aprendizado atual (JavaScript, TypeScript e Java; Arquitetura: Integração e desenvolvimento de APIs; IA & Produtividade: Codex, DeepSeek e OpenCode) e interesses, com base no perfil público do LinkedIn e no currículo Lattes. O cartão de bio no bloco de contato traz um resumo curto e aponta para a seção Bio. A seção Bio não exibe cidade, foco de carreira, certificações nem botão para o LinkedIn; a seção Experiência e dados pessoais de contato do export não são reproduzidos no site.
- **Contato**: o bloco de contato direciona para o LinkedIn como fonte de mais informações de contato e trajetória profissional; o cartão de bio fica abaixo do Lattes e acima da nota de conversa.

## Acessibilidade e detalhes

- Link “Pular para o conteúdo”, foco visível, navegação com `aria-current`, `aria-expanded` no menu mobile e rótulos descritivos.
- Estudo de caso em `<dialog>` nativo: fecha com `Esc` ou clique fora, bloqueia o scroll da página e permite navegar entre os projetos pelas setas do rodapé do modal.
- Botão de copiar e-mail com fallback para navegadores sem Clipboard API e aviso via `aria-live`.
- Botão de idioma com rótulo descritivo, opções `PT-BR`/`EN` marcadas com `lang` próprio e atualização de `<html lang>` e metadados ao alternar.
- Sem JavaScript, o HTML estático continua completo em PT-BR, com os dez projetos, a seção Bio e o cartão de bio no contato visíveis.
- Animações e transições respeitam `prefers-reduced-motion`.

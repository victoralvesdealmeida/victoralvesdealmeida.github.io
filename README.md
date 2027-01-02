<div align="center">

# Victor Alves de Almeida

### Portfólio de desenvolvimento de software

Projetos, estudos e experiências práticas em backend, dados e desenvolvimento web.

[**Acessar o portfólio**](https://victoralvesdealmeida.github.io/) · [GitHub](https://github.com/victoralvesdealmeida) · [LinkedIn](https://www.linkedin.com/in/victoralvesdealmeida/) · [Lattes](https://lattes.cnpq.br/8069747960050056)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-053B50?logo=react&logoColor=38E4FF)
![TypeScript](https://img.shields.io/badge/TypeScript-5-053B50?logo=typescript&logoColor=38E4FF)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-publicado-00A878?logo=github&logoColor=white)

[![Prévia do portfólio](./public/og-v3.png)](https://victoralvesdealmeida.github.io/)

</div>

## Visão geral

Este repositório contém o código-fonte do meu portfólio pessoal. O site reúne estudos de caso com contexto, abordagem, tecnologias e links para os materiais de origem. Também apresenta minha formação, competências e canais de contato.

O projeto usa Next.js com exportação estática e é publicado no GitHub Pages. A interface está disponível em português e inglês, com tema escuro e opção de tema claro.

## Recursos

- Navegação responsiva entre Início, Projetos, Sobre, Stack, Bio e Contato.
- Hero com acesso rápido aos projetos, **GitHub** e **LinkedIn**.
- Dez cartões de estudos de caso com detalhes em janelas de diálogo e navegação entre projetos.
- Quatro projetos integrados a **APIs FastAPI + Swagger** hospedadas no Render, com status ao vivo (`API Online • Ao vivo` / `Conectando à API…` / `Dados de referência`), botões diretos para `/docs` e tabelas em tempo real dentro dos estudos de caso.
- Prévia de terminal e ilustrações de projetos feitas com CSS e SVG.
- Seção **Agora no radar** destacando estudos em JavaScript, TypeScript, Java, Python (Flask e FastAPI), APIs e ferramentas de IA.
- Preferências de idioma (PT-BR / EN) e tema (escuro / claro) salvas no navegador com `localStorage`, com animação deslizante nos toggles.
- Formulário de contato integrado ao Formspree e links para GitHub, LinkedIn e Lattes.
- Metadados Open Graph e Twitter com imagem de compartilhamento de 1200 × 630.
- Foco visível, navegação por teclado e respeito à preferência de movimento reduzido.

## Tecnologias

| Área | Ferramentas |
| --- | --- |
| Aplicação | Next.js 16, React 19 e TypeScript 5 |
| Interface | CSS, SVG e Lucide React |
| APIs & Swagger | FastAPI, Uvicorn e Render (Swagger UI em `/docs`) |
| Tipografia | Bricolage Grotesque, Instrument Sans e JetBrains Mono via Fontsource |
| Ambiente & IA | Orca (Agent IDE), Antigravity, OpenCode, Codex e DeepSeek |
| Verificação | ESLint e TypeScript |
| Publicação | GitHub Actions e GitHub Pages |

## Projetos e estudos

Os links levam aos materiais de origem. Os cartões combinam projetos, exercícios e documentos de estudo. Quatro projetos contam com API interativa no Swagger publicada no Render (no plano gratuito pode haver alguns segundos de inicialização na primeira requisição).

| Estudo | Conteúdo | API / Swagger |
| --- | --- | --- |
| [Pipeline ETL — GPUs NVIDIA](https://github.com/victoralvesdealmeida/Desafio-DIO-Crie-Seu-Proprio-Pipeline-de-ETL) | Pipeline em Python para transformar dados de GPUs e gerar relatórios, com API FastAPI integrada ao portfólio. | [Swagger](https://desafio-dio-crie-seu-proprio-pipeline-de.onrender.com/docs) |
| [Microsserviços Java com Docker](https://github.com/victoralvesdealmeida/Desafio-DIO-Microsservicos-Java-com-Docker) | Estudo de descoberta de serviços, gateway e APIs com Spring Boot (requer ajustes nos arquivos Docker/Compose originais). Possui API FastAPI que espelha os controllers REST em memória. | [Swagger](https://api-microsservicos-java.onrender.com/docs) |
| [Dashboard de Vendas — Xbox](https://github.com/victoralvesdealmeida/Desafio-DIO-Criando-um-Dashboard-de-Vendas-do-Xbox-com-Excel) | Planilha de análise de vendas e assinaturas no Excel. | — |
| [Pré-LeetCode](https://github.com/victoralvesdealmeida/pre-leetcode-js) | Trilha de algoritmos e estruturas de dados. O repositório atualmente documenta a versão em TypeScript. | — |
| [Gestão de Funcionários](https://github.com/victoralvesdealmeida/Desafio-DIO-SISTEMA-DE-GESTAO-DE-FUNCIONARIOS-POO) | Exercício de orientação a objetos em Java com cálculo de folha, acompanhado de API FastAPI para cadastro e folha de pagamento. | [Swagger](https://api-gestao-funcionarios.onrender.com/docs) |
| [Simulador de API](https://github.com/victoralvesdealmeida/Desafio-DIO-SimuladorAPI.java) | Simulador em Java com seis padrões de projeto, acompanhado de API FastAPI com histórico de Observer e trilha de validação. | [Swagger](https://api-simulador-design-patterns.onrender.com/docs) |
| [Redução de Custos com AWS](https://github.com/victoralvesdealmeida/Desafio-DIO-Reducao-dos-Custos-em-Farmacias-com-AWS) | Relatório de estudo sobre EC2, S3 e Cost Explorer. O documento credita a realização a Geovanna Gulia Bressani. | — |
| [TypeScript Essencial](https://github.com/victoralvesdealmeida/typescript-essencial) | Primeiros estudos de tipagem e execução com Bun. | — |
| [Atividades de Programação](https://github.com/victoralvesdealmeida/Atividades-de-Programacao)<br>[Operadores](https://github.com/victoralvesdealmeida/Atividade-DIO-Operadores-Litros-por-KM-) | Exercícios de lógica em JavaScript, Python e HTML e uma calculadora de custo de viagem. | — |
| [Mentor de Aprendizado](https://github.com/victoralvesdealmeida/Instrucoes-Para-IA-PROMPT-Para-Instrucoes-Para-IA-Avaliador-e-Mentor-de-Aprendizagem) | Modelo de prompt para orientar exercícios e revisão de respostas com IA. | — |

> O cartão de Pré-LeetCode no site ainda usa a descrição em JavaScript. O README do repositório vinculado já apresenta a trilha em TypeScript.

## Executar localmente

Use Node.js 20.9 ou superior e npm. O workflow de publicação usa Node.js 22.

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run lint` | Executa o ESLint. |
| `npm run typecheck` | Verifica os tipos com TypeScript. |
| `npm run build` | Gera a exportação estática em `out/`. |
| `npm run preview` | Serve `out/` localmente com `npx serve@latest`. Execute o build antes. |

## Publicação

O workflow [Deploy no GitHub Pages](./.github/workflows/deploy.yml) executa a cada push em `main` ou por acionamento manual. Ele instala as dependências, gera o site e publica `out/` no GitHub Pages.

O repositório `victoralvesdealmeida.github.io` publica o site na raiz de [victoralvesdealmeida.github.io](https://victoralvesdealmeida.github.io/). O caminho base e a URL são fornecidos pelo workflow por meio de `NEXT_PUBLIC_BASE_PATH` e `NEXT_PUBLIC_SITE_URL`.

Para testar uma exportação com a URL pública no PowerShell

```powershell
$env:NEXT_PUBLIC_SITE_URL="https://victoralvesdealmeida.github.io"
npm run build
```

Em outro repositório de projeto, configure também `NEXT_PUBLIC_BASE_PATH` com o prefixo, por exemplo `/nome-do-repo`, e use a URL completa em `NEXT_PUBLIC_SITE_URL`. Em **Settings → Pages**, a origem de publicação deve ser **GitHub Actions**.

## Estrutura

```text
src/
  app/           Páginas, metadados, ícone e estilos
  components/    Navegação, terminal, cartões, diálogos e formulário
  data/          Dados do perfil e estudos de caso em português e inglês
  i18n/          Traduções e estado de idioma
  lib/           Caminhos de assets, clientes/hooks das APIs no Render, destaques e título da página
public/          Imagens de compartilhamento
.github/workflows/  Publicação no GitHub Pages
```

## Contato

Conheça meus projetos no [GitHub](https://github.com/victoralvesdealmeida) ou conecte-se comigo no [LinkedIn](https://www.linkedin.com/in/victoralvesdealmeida/).

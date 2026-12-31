import type { Locale } from "@/i18n/config";
import { projectsEn } from "./projects.en";

export type ProjectId =
  | "etl-gpus"
  | "microservicos-java"
  | "dashboard-xbox"
  | "pre-leetcode-js"
  | "gestao-funcionarios"
  | "simulador-api"
  | "reducao-custos-aws"
  | "typescript-essencial"
  | "atividades-programacao"
  | "mentor-ia";

export type ProjectStatusTone = "done" | "progress" | "evolving" | "lab";

export interface ProjectFact {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: ProjectId;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  statusTone: ProjectStatusTone;
  summary: string;
  context: string;
  approach: string;
  highlights: string[];
  learnings: string[];
  facts: ProjectFact[];
  stack: string[];
  links: ProjectLink[];
  note?: string;
  featured?: boolean;
  wide?: boolean;
}

const github = "https://github.com/victoralvesdealmeida";

export const projects: Project[] = [
  {
    id: "etl-gpus",
    index: "01",
    title: "Pipeline ETL — GPUs NVIDIA",
    subtitle: "Dados de hardware, do extract ao relatório",
    category: "Dados & Python",
    year: "2025",
    status: "Concluído",
    statusTone: "done",
    featured: true,
    summary:
      "Pipeline ETL em Python que organiza dados de GPUs NVIDIA em categorias, alertas de preço e VRAM, recomendações de uso e relatórios em Markdown e JSON.",
    context:
      "Proposta da trilha de Python da DIO: uma base com especificações e preços de GPUs NVIDIA precisava virar comparação e recomendação, não só uma tabela na tela. Usei o exercício para praticar lógica, orientação a objetos e o fluxo de Engenharia de Dados.",
    approach:
      "Separei o processo na classe PipelineETLGPU, com métodos para Extract, Transform e Load. Na etapa de transformação, cada GPU ganha categoria por benchmark, texto de custo-benefício, sugestões de uso e alertas de VRAM ou preço. No final, o pipeline grava um JSON processado, gera um relatório em Markdown e registra cada etapa em log.",
    highlights: [
      "Extract, Transform e Load em métodos separados, dentro de PipelineETLGPU",
      "Regras de negócio para categoria, custo-benefício, recomendações e alertas",
      "Métricas agregadas: total de GPUs, preço médio, benchmark médio, máximo e mínimo",
      "Saídas em JSON e Markdown, com logging da execução em arquivo",
    ],
    learnings: [
      "Separar responsabilidades deixou o pipeline mais fácil de testar e alterar",
      "Regras de negócio transformaram dados brutos em recomendações legíveis",
      "Logs e relatórios ajudam a rastrear a execução depois",
    ],
    facts: [
      { value: "6", label: "GPUs analisadas" },
      { value: "R$ 2.816,67", label: "preço médio" },
      { value: "126,7", label: "benchmark médio" },
    ],
    stack: ["Python", "POO", "ETL", "JSON", "Markdown", "Logging"],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/Desafio-DIO-Crie-Seu-Proprio-Pipeline-de-ETL`,
      },
    ],
  },
  {
    id: "microservicos-java",
    index: "02",
    title: "Microsserviços Java com Docker",
    subtitle: "Spring Boot, Eureka e API Gateway em cinco serviços",
    category: "Backend & Cloud",
    year: "2026",
    status: "Concluído",
    statusTone: "done",
    wide: true,
    summary:
      "Arquitetura distribuída em Java e Spring Boot para estudar separação de serviços: descoberta com Eureka, API Gateway e módulos de autenticação, pedidos e pagamentos orquestrados via Docker Compose.",
    context:
      "O ponto de partida era entender o que muda ao sair de uma aplicação única para vários serviços. O desafio da DIO pedia registro, descoberta e roteamento entre componentes escritos em Java e empacotados com Docker.",
    approach:
      "Cada serviço tem POM, arquivo de configuração e classe principal Spring Boot próprios. O service-discovery sobe o Eureka na porta 8761; o api-gateway usa Spring Cloud Gateway com discovery locator; auth, pedido e pagamento expõem controllers REST em portas separadas. O docker-compose.yml declara os cinco serviços na rede microservices-net, e o build-all.sh encadeia o build Maven dos cinco módulos.",
    highlights: [
      "Cinco serviços Spring Boot: discovery, gateway, auth, pedido e pagamento",
      "Eureka para registro e Spring Cloud Gateway com discovery locator",
      "Controllers REST para login, pedidos e pagamentos com dados em memória",
      "docker-compose.yml com rede bridge e script build-all.sh para os cinco módulos",
    ],
    learnings: [
      "Entender o papel do service discovery e do gateway no roteamento",
      "Separar configuração, build e porta de cada serviço",
      "Reconhecer o que falta para produção: persistência, Dockerfiles versionados, revisão de imports e configuração, além de testes",
    ],
    facts: [
      { value: "5", label: "serviços Spring Boot" },
      { value: "3", label: "controllers REST" },
      { value: "8761", label: "porta do service discovery" },
    ],
    stack: [
      "Java 17",
      "Spring Boot 3",
      "Spring Cloud",
      "Eureka",
      "API Gateway",
      "Docker",
      "Maven",
    ],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/Desafio-DIO-Microsservicos-Java-com-Docker`,
      },
    ],
    note: "Estudo da DIO em que os controllers guardam dados em memória; o docker-compose.yml aponta para Dockerfiles que não estão versionados e há imports e configurações pendentes antes de compilar e subir os serviços.",
  },
  {
    id: "dashboard-xbox",
    index: "03",
    title: "Dashboard de Vendas — Xbox",
    subtitle: "Assinaturas do Game Pass analisadas no Excel",
    category: "Dados & BI",
    year: "2026",
    status: "Concluído",
    statusTone: "done",
    summary:
      "Dashboard em Excel com 295 assinantes do Xbox Game Pass, montado para responder quanto entra de faturamento, como está a renovação automática e qual o peso de EA Play e Minecraft Season Pass nas vendas.",
    context:
      "A base do desafio da DIO tinha assinantes, planos, tipo de assinatura, renovação automática, serviços extras e cupons espalhados em colunas. O trabalho era decidir quais indicadores responderiam às perguntas de negócio e montar uma leitura visual disso no Excel.",
    approach:
      "Separei a planilha em quatro abas: Assets, com paleta, logos e ícones; Bases, com os 295 assinantes; Cálculos, com as perguntas de negócio, tabelas dinâmicas e gráfico; e Dashboard, com a visão final. As tabelas dinâmicas agregam faturamento por renovação, vendas de EA Play e Minecraft Season Pass, e um gráfico de barras ajuda na comparação.",
    highlights: [
      "Base com 295 assinantes e 13 colunas de dados",
      "Tabelas dinâmicas para faturamento anual, EA Play e Minecraft Season Pass",
      "Quatro perguntas de negócio respondidas na aba de cálculos",
      "Paleta e identidade visual do Xbox organizadas na aba Assets",
    ],
    learnings: [
      "Organizar a análise em camadas (base, cálculos e dashboard) facilitou a conferência dos números",
      "Tabelas dinâmicas responderam às perguntas de negócio sem retrabalho manual",
      "A padronização visual deixou os indicadores mais fáceis de comparar",
    ],
    facts: [
      { value: "295", label: "assinantes na base" },
      { value: "3", label: "planos analisados" },
      { value: "4", label: "abas no arquivo" },
    ],
    stack: ["Excel", "Tabelas dinâmicas", "Gráficos", "Dashboard", "Análise de dados"],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/Desafio-DIO-Criando-um-Dashboard-de-Vendas-do-Xbox-com-Excel`,
      },
    ],
  },
  {
    id: "pre-leetcode-js",
    index: "04",
    title: "pre-leetcode-js",
    subtitle: "Fundamentos de JavaScript antes dos algoritmos",
    category: "Estudos & Algoritmos",
    year: "2026",
    status: "Protótipo",
    statusTone: "evolving",
    summary:
      "Trilha própria de JavaScript com 50 exercícios sobre métodos de array e callbacks, teoria em Markdown e testes com Vitest que mostram resultados e complexidade ciclomática.",
    context:
      "Antes de partir para problemas de algoritmo, quis fechar lacunas nos métodos de array e callbacks. Em vez de só assistir aulas, montei uma trilha com exercícios progressivos, critérios claros e feedback automático.",
    approach:
      "O projeto tem cinco módulos com dez exercícios cada: métodos de array, callbacks, map, filter e reduce. Cada exercício traz enunciado, exemplos, restrições e complexidade esperada. Um script próprio lê o progresso, executa o arquivo atual e mostra uma tabela de resultados; a infraestrutura usa Vitest, ESLint e cobertura de testes.",
    highlights: [
      "5 módulos progressivos com 10 exercícios cada",
      "Runner próprio que exibe tabela de testes e alerta de complexidade ciclomática",
      "Testes com Vitest, cobertura e lint com ESLint",
      "Teoria escrita em Markdown e progresso documentado",
    ],
    learnings: [
      "Dividir o estudo em etapas menores e medir o progresso com testes",
      "Cobrir casos comuns e extremos antes de considerar um exercício pronto",
      "Entender por que o método funciona, não só passar no teste",
    ],
    facts: [
      { value: "50", label: "exercícios estruturados" },
      { value: "5", label: "módulos progressivos" },
      { value: "8/8", label: "testes no exercício atual" },
    ],
    stack: ["JavaScript", "Node.js", "Vitest", "ESLint", "Git"],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/pre-leetcode-js`,
      },
    ],
  },
  {
    id: "gestao-funcionarios",
    index: "05",
    title: "Sistema de Gestão de Funcionários",
    subtitle: "Cálculo de folha com herança, polimorfismo e encapsulamento",
    category: "Backend & Java",
    year: "2026",
    status: "Concluído",
    statusTone: "done",
    summary:
      "Programa Java que calcula folha de pagamento para gerente, desenvolvedor e estagiário usando herança e polimorfismo, com salário base, bônus e horas extras em cada cargo.",
    context:
      "Os quatro pilares da orientação a objetos (abstração, encapsulamento, herança e polimorfismo) costumam ficar só na definição. Usei este desafio da DIO para aplicá-los em um cálculo de folha de pagamento com regras diferentes por cargo.",
    approach:
      "A classe abstrata Funcionario guarda os atributos privados e define os métodos calcularSalario() e calcularBonus(). Gerente, Desenvolvedor e Estagiario estendem a base com regras próprias: o gerente recebe bônus por projeto; o desenvolvedor tem adicional de 10% acima dos 25 anos e ganho por hora extra; o estagiário recebe R$ 150 de bônus mais o pagamento pelas horas trabalhadas. FolhaPagamentoService percorre a lista de forma polimórfica e imprime cargo, bônus e total.",
    highlights: [
      "Funcionario abstrato com atributos encapsulados e métodos abstratos",
      "Gerente, Desenvolvedor e Estagiario com regras próprias de bônus",
      "Sobrecarga em FolhaPagamentoService para lista ou funcionário único",
      "Main.java executável, com atualização de dados no fim",
    ],
    learnings: [
      "Polimorfismo deixou o processamento da folha independente do cargo",
      "Encapsular o cálculo em cada subclasse evitou condicionais gigantes",
      "toString() e LocalDate ajudaram a apresentar os dados calculados",
    ],
    facts: [
      { value: "3", label: "cargos modelados" },
      { value: "4", label: "pilares de POO" },
      { value: "R$ 18.850", label: "total no exemplo" },
    ],
    stack: ["Java", "POO", "Herança", "Polimorfismo", "LocalDate"],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/Desafio-DIO-SISTEMA-DE-GESTAO-DE-FUNCIONARIOS-POO`,
      },
    ],
  },
  {
    id: "simulador-api",
    index: "06",
    title: "Simulador de API — Design Patterns",
    subtitle: "Seis padrões de projeto em um terminal Java",
    category: "Backend & Java",
    year: "2026",
    status: "Concluído",
    statusTone: "done",
    summary:
      "Simulador de API em Java, executado no terminal, que responde a consultas de projetos fictícios e aplica seis padrões de projeto: Singleton, Strategy, Factory, Observer, Chain of Responsibility e Builder.",
    context:
      "Padrões de projeto são fáceis de confundir quando aparecem só em diagramas. Neste desafio da DIO, usei um sistema simples de consulta a projetos para ver onde cada padrão resolve um problema concreto de responsabilidade e fluxo.",
    approach:
      "O programa mantém um mapa de projetos criados por ProjetoFactory. A validação passa por uma cadeia de validadores (entrada vazia e projeto existente), o Observer registra cada consulta, o Strategy escolhe entre resposta de sucesso e erro, o Builder monta o texto formatado e o Singleton garante uma única instância do servidor. O loop do terminal aceita nomes como Apollo, Orion, Zeus e Hermes.",
    highlights: [
      "6 padrões: Singleton, Strategy, Factory, Observer, Chain of Responsibility e Builder",
      "Cadeia de validação para entrada vazia e projeto inexistente",
      "Resposta formatada com título, status e rodapé via Builder",
      "Loop interativo de consulta com quatro projetos e comando para sair",
    ],
    learnings: [
      "Padrões resolvem problemas concretos de organização e responsabilidade",
      "Strategy e Chain separam validação, decisão e formatação",
      "Um projeto pequeno consegue demonstrar vários padrões sem perder legibilidade",
    ],
    facts: [
      { value: "6", label: "padrões de projeto" },
      { value: "4", label: "projetos de exemplo" },
      { value: "0", label: "dependências externas" },
    ],
    stack: ["Java", "Design Patterns", "POO", "Terminal", "Scanner"],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/Desafio-DIO-SimuladorAPI.java`,
      },
    ],
    note: "Estudo de padrões de projeto concentrado em um único arquivo Java, executado pelo terminal.",
  },
  {
    id: "reducao-custos-aws",
    index: "07",
    title: "Redução de Custos com AWS",
    subtitle: "Relatório de estudo com EC2, S3 e Cost Explorer",
    category: "Cloud & Custos",
    year: "2025",
    status: "Concluído",
    statusTone: "done",
    summary:
      "Relatório de estudo do desafio da DIO com três serviços AWS: Amazon EC2, Amazon S3 e AWS Cost Explorer. A proposta mostra como usá-los para reduzir custos operacionais em uma empresa fictícia.",
    context:
      "O exercício da DIO pedia escolher três serviços AWS, justificar cada escolha e organizar uma proposta de redução de custos em etapas. Sem provisionar infraestrutura real, o entregável era um relatório técnico com problema, justificativa e resultado esperado.",
    approach:
      "A partir da empresa fictícia Abstergo Industries, o relatório descreve o problema de custos e três frentes: ajuste da capacidade computacional com EC2, armazenamento e backup de baixo custo com S3 e acompanhamento de gastos com o Cost Explorer. No fim entram o resultado esperado, a conclusão e os anexos.",
    highlights: [
      "Amazon EC2 para ajustar a capacidade computacional sob demanda",
      "Amazon S3 para armazenamento e backup com menor custo",
      "AWS Cost Explorer para acompanhar gastos e evitar desperdício",
      "Texto organizado em introdução, descrição do projeto, conclusão e anexos",
    ],
    learnings: [
      "Ligar cada serviço de nuvem a um problema de negócio",
      "Avaliar custo e capacidade sob demanda antes de escolher o serviço",
      "Comunicar uma proposta técnica em formato de relatório",
    ],
    facts: [
      { value: "EC2", label: "computação sob demanda" },
      { value: "S3", label: "armazenamento e backup" },
      { value: "Cost Explorer", label: "monitoramento de custos" },
    ],
    stack: ["AWS", "EC2", "S3", "Cost Explorer", "Cloud", "Relatório"],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/Desafio-DIO-Reducao-dos-Custos-em-Farmacias-com-AWS`,
      },
    ],
    note: "O repositório guarda apenas o relatório em texto do desafio DIO. O próprio documento credita a realização a Geovanna Gulia Bressani; não há código nem provisionamento real de infraestrutura.",
  },
  {
    id: "typescript-essencial",
    index: "08",
    title: "TypeScript Essencial",
    subtitle: "Primeiros tipos, variáveis e checagem com Bun",
    category: "Estudos & Fundamentos",
    year: "2026",
    status: "Em andamento",
    statusTone: "progress",
    summary:
      "Repositório com os primeiros scripts do curso TypeScript Essencial: anotações de tipo, reatribuição de variáveis e checagem com Bun em um projeto mínimo.",
    context:
      "Na primeira aula de TypeScript Essencial, a ideia era montar o ambiente mínimo com Bun e escrever os primeiros arquivos .ts. O foco era perceber o que a checagem de tipos aponta antes mesmo de executar o código.",
    approach:
      "Criei o projeto meu-primeiro-projeto com bun init e ativei o tsconfig estrito (strict, noUncheckedIndexedAccess e noImplicitOverride). Os arquivos testam tipagem explícita de string e number, reatribuição de variáveis, saída no console e a diferença entre saudacao.ts e o saudacao.js gerado. O script typecheck roda bun check.",
    highlights: [
      "Projeto Bun com script typecheck rodando bun check",
      "tsconfig estrito com noUncheckedIndexedAccess e noImplicitOverride",
      "Primeiros arquivos .ts: origem, saudacao e verificacao",
      "Comparação entre o arquivo .ts e o .js gerado",
    ],
    learnings: [
      "Tipagem explícita deixa a intenção do código mais visível",
      "O tsconfig estrito aponta erros antes da execução",
      "Bun resolve instalação, execução e checagem no mesmo fluxo",
    ],
    facts: [
      { value: "4", label: "arquivos TypeScript" },
      { value: "TS 7", label: "versão em peerDependencies" },
      { value: "strict", label: "modo do tsconfig" },
    ],
    stack: ["TypeScript", "Bun", "tsconfig", "Node.js"],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/typescript-essencial`,
      },
    ],
    note: "Repositório de exercícios da primeira aula (projeto typescript-essencial-aula-1.1).",
  },
  {
    id: "atividades-programacao",
    index: "09",
    title: "Atividades de Programação",
    subtitle: "Exercícios de lógica em JavaScript, Python e HTML",
    category: "Estudos & Fundamentos",
    year: "2025",
    status: "Concluído",
    statusTone: "done",
    summary:
      "Coletânea de exercícios de lógica e sintaxe em JavaScript, Python e HTML. Inclui calculadora, tabela verdade, funções, loops, arrays de objetos, cálculo de IMC e uma calculadora de custo de viagem.",
    context:
      "Nos primeiros meses de programação, fui juntando exercícios de cursos e desafios em um só repositório. A ideia era rever sintaxe com problemas variados, de operadores e condicionais até funções, objetos e manipulação de dados.",
    approach:
      "O repositório reúne 31 arquivos em três pastas (JAVASCRIPT, PYTHON e HTML) e um desafio separado que calcula o custo de uma viagem a partir do preço do combustível, do consumo por quilômetro e da distância. Os scripts passam por calculadora com prompt e while, tabela verdade, callbacks, média de temperaturas, cadastro de contatos e livros e cálculo de IMC com classificações.",
    highlights: [
      "31 arquivos entre JavaScript (23), Python (3) e HTML (5)",
      "Calculadora com repetição, funções, callbacks e arrays de objetos",
      "Tabela verdade, condicionais, switch e loops",
      "Desafio extra: custo de viagem no repositório Operadores (Litros por KM)",
    ],
    learnings: [
      "Repetir sintaxe em problemas pequenos e variados ajudou a fixar o básico",
      "Comparar a mesma lógica em JavaScript e Python esclareceu diferenças entre as duas linguagens",
      "Código no terminal e no navegador exige cuidados diferentes",
    ],
    facts: [
      { value: "31", label: "arquivos de exercícios" },
      { value: "3", label: "tecnologias" },
      { value: "2", label: "repositórios" },
    ],
    stack: ["JavaScript", "Python", "HTML", "Lógica", "Git"],
    links: [
      {
        label: "Atividades de Programação",
        href: `${github}/Atividades-de-Programacao`,
      },
      {
        label: "Operadores (Litros por KM)",
        href: `${github}/Atividade-DIO-Operadores-Litros-por-KM-`,
      },
    ],
    note: "Coletânea de exercícios de estudo; reúne o repositório Atividades de Programação e o desafio Operadores (Litros por KM).",
  },
  {
    id: "mentor-ia",
    index: "10",
    title: "Mentor de Aprendizado",
    subtitle: "Um prompt para usar a IA como tutor",
    category: "Prompts & IA",
    year: "2025",
    status: "Experimento",
    statusTone: "lab",
    summary:
      "Template de prompt para usar uma IA como tutor: ela monta listas de exercícios, dá uma dica conceitual sem entregar a resposta, corrige cada tentativa e indica fontes confiáveis.",
    context:
      "A maioria dos prompts pede a resposta pronta. Neste experimento de prompt engineering, escrevi regras para a IA conduzir um ciclo de estudo: propor exercícios, dar pistas e corrigir depois que o aluno tenta resolver.",
    approach:
      "O prompt define o papel da IA, o formato obrigatório (lista de exercícios, não simulado), no mínimo 10 questões por tema, uma dica conceitual por questão e a espera pela resposta antes da correção. O único trecho editável é o bloco 'Minhas informações de aprendizado', com assunto, nível, objetivo, contexto e dificuldade; o README mostra como preencher.",
    highlights: [
      "Papel de mentor, avaliador e orientador descrito em 9 seções",
      "Formato de lista com alternativas e dica conceitual obrigatória",
      "Mínimo de 10 questões consecutivas por micro-tópico",
      "Bloco de personalização de assunto, nível e objetivo documentado no README",
    ],
    learnings: [
      "Instruções explícitas reduzem respostas prontas e obrigam a IA a esperar o raciocínio",
      "Separar regras fixas de dados editáveis deixa o prompt reutilizável",
      "Restrições claras tornam o comportamento da IA mais previsível",
    ],
    facts: [
      { value: "9", label: "seções de regras" },
      { value: "10+", label: "questões por tema" },
      { value: "1", label: "bloco personalizável" },
    ],
    stack: ["Prompt Engineering", "IA", "Markdown", "Educação"],
    links: [
      {
        label: "Ver repositório no GitHub",
        href: `${github}/Instrucoes-Para-IA-PROMPT-Para-Instrucoes-Para-IA-Avaliador-e-Mentor-de-Aprendizagem`,
      },
    ],
    note: "Template em texto; o README indica personalizar apenas o bloco de informações de aprendizado.",
  },
];

export function getProjects(locale: Locale): Project[] {
  return locale === "en" ? projectsEn : projects;
}

export function getProjectIndex(id: ProjectId, list: Project[] = projects): number {
  const index = list.findIndex((project) => project.id === id);
  return index === -1 ? 0 : index;
}

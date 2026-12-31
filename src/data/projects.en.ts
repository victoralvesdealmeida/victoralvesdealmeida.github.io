import type { Project } from "./projects";

const github = "https://github.com/victoralvesdealmeida";

export const projectsEn: Project[] = [
  {
    id: "etl-gpus",
    index: "01",
    title: "ETL Pipeline — NVIDIA GPUs",
    subtitle: "Hardware data from extract to report",
    category: "Data & Python",
    year: "2025",
    status: "Completed",
    statusTone: "done",
    featured: true,
    summary:
      "Python ETL pipeline that organizes NVIDIA GPU data into categories, price and VRAM alerts, usage recommendations and Markdown and JSON reports.",
    context:
      "A Python track challenge from DIO: a dataset of NVIDIA GPU specs and prices needed to become comparison and recommendations, not just a table on screen. I used the exercise to practice logic, object orientation and the Data Engineering flow.",
    approach:
      "I split the process into the PipelineETLGPU class, with methods for Extract, Transform and Load. During transformation, each GPU gets a benchmark-based category, a value-for-money message, usage recommendations and VRAM or price alerts. At the end, the pipeline writes a processed JSON file, generates a Markdown report and logs every step.",
    highlights: [
      "Extract, Transform and Load in separate methods inside PipelineETLGPU",
      "Business rules for category, value for money, recommendations and alerts",
      "Aggregated metrics: total GPUs, average price, average benchmark, maximum and minimum",
      "JSON and Markdown outputs, with execution logging to a file",
    ],
    learnings: [
      "Separating responsibilities made the pipeline easier to test and change",
      "Business rules turned raw data into readable recommendations",
      "Logs and reports help trace an execution afterward",
    ],
    facts: [
      { value: "6", label: "GPUs analyzed" },
      { value: "R$ 2,816.67", label: "average price" },
      { value: "126.7", label: "average benchmark" },
    ],
    stack: ["Python", "OOP", "ETL", "JSON", "Markdown", "Logging"],
    links: [
      {
        label: "View repository on GitHub",
        href: `${github}/Desafio-DIO-Crie-Seu-Proprio-Pipeline-de-ETL`,
      },
    ],
  },
  {
    id: "microservicos-java",
    index: "02",
    title: "Java Microservices with Docker",
    subtitle: "Spring Boot, Eureka and API Gateway across five services",
    category: "Backend & Cloud",
    year: "2026",
    status: "Completed",
    statusTone: "done",
    wide: true,
    summary:
      "Distributed architecture in Java and Spring Boot for studying service separation: Eureka discovery, an API Gateway and authentication, order and payment modules orchestrated with Docker Compose.",
    context:
      "The starting point was understanding what changes when a single application becomes several services. The DIO challenge asked for registration, discovery and routing across Java components packaged with Docker.",
    approach:
      "Each service has its own POM, configuration file and Spring Boot main class. service-discovery starts Eureka on port 8761; api-gateway uses Spring Cloud Gateway with discovery locator; the auth, order and payment services expose REST controllers on separate ports. docker-compose.yml declares the five services on the microservices-net network, and build-all.sh chains the Maven build of all five modules.",
    highlights: [
      "Five Spring Boot services: discovery, gateway, auth, order and payment",
      "Eureka for registration and Spring Cloud Gateway with discovery locator",
      "REST controllers for login, orders and payments with in-memory data",
      "docker-compose.yml with a bridge network and build-all.sh script for the five modules",
    ],
    learnings: [
      "Understanding the role of service discovery and the gateway in routing",
      "Separating configuration, build and port for each service",
      "Recognizing what is still missing for production: persistence, versioned Dockerfiles, a review of imports and configuration, plus tests",
    ],
    facts: [
      { value: "5", label: "Spring Boot services" },
      { value: "3", label: "REST controllers" },
      { value: "8761", label: "service discovery port" },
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
        label: "View repository on GitHub",
        href: `${github}/Desafio-DIO-Microsservicos-Java-com-Docker`,
      },
    ],
    note: "DIO study whose controllers keep data in memory; docker-compose.yml points to Dockerfiles that are not versioned, and imports and configuration still need review before the services can compile and start.",
  },
  {
    id: "dashboard-xbox",
    index: "03",
    title: "Sales Dashboard — Xbox",
    subtitle: "Game Pass subscriptions analyzed in Excel",
    category: "Data & BI",
    year: "2026",
    status: "Completed",
    statusTone: "done",
    summary:
      "Excel dashboard built from 295 Xbox Game Pass subscribers to answer how much revenue comes in, how auto-renewal behaves and how much EA Play and Minecraft Season Pass contribute to sales.",
    context:
      "The DIO challenge dataset had subscribers, plans, subscription type, auto-renewal, add-on services and coupons spread across columns. The job was to decide which indicators would answer the business questions and build a clear visual reading of them in Excel.",
    approach:
      "I split the spreadsheet into four tabs: Assets, with palette, logos and icons; Bases, with the 295 subscribers; Cálculos, with business questions, pivot tables and a chart; and Dashboard, with the final view. Pivot tables aggregate revenue by renewal, EA Play sales and Minecraft Season Pass sales, and a bar chart helps with comparison.",
    highlights: [
      "Dataset with 295 subscribers and 13 data columns",
      "Pivot tables for annual revenue, EA Play and Minecraft Season Pass",
      "Four business questions answered in the calculations tab",
      "Xbox visual identity and palette organized in the Assets tab",
    ],
    learnings: [
      "Structuring analysis in layers (dataset, calculations and dashboard) made numbers easier to check",
      "Pivot tables answered business questions without manual rework",
      "A consistent visual standard made indicators easier to compare",
    ],
    facts: [
      { value: "295", label: "subscribers in the dataset" },
      { value: "3", label: "plans analyzed" },
      { value: "4", label: "tabs in the workbook" },
    ],
    stack: ["Excel", "Pivot tables", "Charts", "Dashboard", "Data analysis"],
    links: [
      {
        label: "View repository on GitHub",
        href: `${github}/Desafio-DIO-Criando-um-Dashboard-de-Vendas-do-Xbox-com-Excel`,
      },
    ],
  },
  {
    id: "pre-leetcode-js",
    index: "04",
    title: "pre-leetcode-js",
    subtitle: "JavaScript fundamentals before algorithms",
    category: "Studies & Algorithms",
    year: "2026",
    status: "Prototype",
    statusTone: "evolving",
    summary:
      "Personal JavaScript track with 50 exercises on array methods and callbacks, theory in Markdown and Vitest tests that report results and cyclomatic complexity.",
    context:
      "Before moving on to algorithm problems, I wanted to close gaps in array methods and callbacks. Instead of only watching lessons, I put together a track with progressive exercises, clear criteria and automatic feedback.",
    approach:
      "The project has five modules with ten exercises each: array methods, callbacks, map, filter and reduce. Each exercise includes a statement, examples, constraints and expected complexity. A custom script reads progress, runs the current file and displays a results table; the infrastructure uses Vitest, ESLint and test coverage.",
    highlights: [
      "5 progressive modules with 10 exercises each",
      "Custom runner that displays a test table and flags cyclomatic complexity",
      "Tests with Vitest, coverage and linting with ESLint",
      "Theory written in Markdown and documented progress",
    ],
    learnings: [
      "Breaking the study into smaller steps and measuring progress with tests",
      "Covering common and edge cases before calling an exercise done",
      "Understanding why a method works instead of just passing the test",
    ],
    facts: [
      { value: "50", label: "structured exercises" },
      { value: "5", label: "progressive modules" },
      { value: "8/8", label: "tests in the current exercise" },
    ],
    stack: ["JavaScript", "Node.js", "Vitest", "ESLint", "Git"],
    links: [
      {
        label: "View repository on GitHub",
        href: `${github}/pre-leetcode-js`,
      },
    ],
  },
  {
    id: "gestao-funcionarios",
    index: "05",
    title: "Employee Management System",
    subtitle: "Payroll calculations with inheritance, polymorphism and encapsulation",
    category: "Backend & Java",
    year: "2026",
    status: "Completed",
    statusTone: "done",
    summary:
      "Java program that calculates payroll for managers, developers and interns using inheritance and polymorphism, with base salary, bonus and overtime rules for each role.",
    context:
      "The four pillars of object orientation (abstraction, encapsulation, inheritance and polymorphism) often stay at the definition level. I used this DIO challenge to apply them to a payroll calculation with different rules per role.",
    approach:
      "The abstract class Funcionario holds private attributes and defines the calcularSalario() and calcularBonus() methods. Gerente, Desenvolvedor and Estagiario extend the base with their own rules: managers get a project bonus; developers get a 10% add-on over age 25 plus overtime pay; interns get a R$ 150 bonus plus pay for hours worked. FolhaPagamentoService iterates over the list polymorphically and prints role, bonus and total.",
    highlights: [
      "Abstract Funcionario with encapsulated attributes and abstract methods",
      "Gerente, Desenvolvedor and Estagiario with their own bonus rules",
      "Overloading in FolhaPagamentoService for a list or a single employee",
      "Runnable Main.java example with data updates at the end",
    ],
    learnings: [
      "Polymorphism made payroll processing independent from the role",
      "Encapsulating the calculation in each subclass avoided giant conditionals",
      "toString() and LocalDate helped present the calculated data",
    ],
    facts: [
      { value: "3", label: "roles modeled" },
      { value: "4", label: "OOP pillars" },
      { value: "R$ 18,850", label: "total in the example" },
    ],
    stack: ["Java", "OOP", "Inheritance", "Polymorphism", "LocalDate"],
    links: [
      {
        label: "View repository on GitHub",
        href: `${github}/Desafio-DIO-SISTEMA-DE-GESTAO-DE-FUNCIONARIOS-POO`,
      },
    ],
  },
  {
    id: "simulador-api",
    index: "06",
    title: "API Simulator — Design Patterns",
    subtitle: "Six design patterns in a Java terminal",
    category: "Backend & Java",
    year: "2026",
    status: "Completed",
    statusTone: "done",
    summary:
      "Java API simulator run in the terminal that answers queries about fictional projects and applies six design patterns: Singleton, Strategy, Factory, Observer, Chain of Responsibility and Builder.",
    context:
      "Design patterns are easy to mix up when they only appear in diagrams. In this DIO challenge, I used a simple project lookup system to see where each pattern solves a concrete responsibility or flow problem.",
    approach:
      "The program keeps a map of projects created by ProjetoFactory. Validation goes through a chain of validators (empty input, then existing project), Observer records each query, Strategy chooses between success and error responses, Builder assembles the formatted text and Singleton guarantees a single instance of the server. The terminal loop accepts names such as Apollo, Orion, Zeus and Hermes.",
    highlights: [
      "6 patterns: Singleton, Strategy, Factory, Observer, Chain of Responsibility and Builder",
      "Validation chain for empty input and nonexistent project",
      "Formatted response with title, status and footer via Builder",
      "Interactive query loop with four projects and a command to exit",
    ],
    learnings: [
      "Patterns solve concrete organization and responsibility problems",
      "Strategy and Chain separate validation, decision and formatting",
      "A small project can demonstrate several patterns without losing readability",
    ],
    facts: [
      { value: "6", label: "design patterns" },
      { value: "4", label: "example projects" },
      { value: "0", label: "external dependencies" },
    ],
    stack: ["Java", "Design Patterns", "OOP", "Terminal", "Scanner"],
    links: [
      {
        label: "View repository on GitHub",
        href: `${github}/Desafio-DIO-SimuladorAPI.java`,
      },
    ],
    note: "Design pattern study concentrated in a single Java file, run from the terminal.",
  },
  {
    id: "reducao-custos-aws",
    index: "07",
    title: "Cost Reduction with AWS",
    subtitle: "Study report with EC2, S3 and Cost Explorer",
    category: "Cloud & Costs",
    year: "2025",
    status: "Completed",
    statusTone: "done",
    summary:
      "Study report for the DIO challenge covering three AWS services: Amazon EC2, Amazon S3 and AWS Cost Explorer. The proposal shows how to use them to reduce operating costs at a fictional company.",
    context:
      "The DIO exercise asked for three AWS services, a justification for each choice and a cost-reduction proposal organized in steps. With no real infrastructure to provision, the deliverable was a technical report covering the problem, reasoning and expected result.",
    approach:
      "Starting from the fictional company Abstergo Industries, the report describes the cost problem and three fronts: compute capacity adjustment with EC2, low-cost storage and backup with S3, and spending monitoring with Cost Explorer. Expected results, conclusion and attachments close the document.",
    highlights: [
      "Amazon EC2 to adjust compute capacity on demand",
      "Amazon S3 for lower-cost storage and backup",
      "AWS Cost Explorer to track spending and avoid waste",
      "Text organized into introduction, project description, conclusion and attachments",
    ],
    learnings: [
      "Linking each cloud service to a business problem",
      "Evaluating cost and on-demand capacity before choosing a service",
      "Communicating a technical proposal in report format",
    ],
    facts: [
      { value: "EC2", label: "on-demand compute" },
      { value: "S3", label: "storage and backup" },
      { value: "Cost Explorer", label: "cost monitoring" },
    ],
    stack: ["AWS", "EC2", "S3", "Cost Explorer", "Cloud", "Report"],
    links: [
      {
        label: "View repository on GitHub",
        href: `${github}/Desafio-DIO-Reducao-dos-Custos-em-Farmacias-com-AWS`,
      },
    ],
    note: "The repository only holds the text report for the DIO challenge. The document itself credits Geovanna Gulia Bressani as the author; there is no code or real infrastructure provisioning.",
  },
  {
    id: "typescript-essencial",
    index: "08",
    title: "TypeScript Essentials",
    subtitle: "First types, variables and checking with Bun",
    category: "Studies & Fundamentals",
    year: "2026",
    status: "In progress",
    statusTone: "progress",
    summary:
      "Repository with the first scripts from the TypeScript Essentials course: type annotations, variable reassignment and type checking with Bun in a minimal project.",
    context:
      "In the first TypeScript Essentials class, the goal was to set up a minimal Bun environment and write the first .ts files. The focus was noticing what type checking catches before the code even runs.",
    approach:
      "I created the meu-primeiro-projeto project with bun init and enabled a strict tsconfig (strict, noUncheckedIndexedAccess and noImplicitOverride). The files explore explicit string and number typing, variable reassignment, console output and the difference between saudacao.ts and the generated saudacao.js. The typecheck script runs bun check.",
    highlights: [
      "Bun project with a typecheck script running bun check",
      "Strict tsconfig with noUncheckedIndexedAccess and noImplicitOverride",
      "First .ts files: origem, saudacao and verificacao",
      "Comparison between the .ts file and the generated .js",
    ],
    learnings: [
      "Explicit typing makes the intent of the code easier to see",
      "Strict tsconfig points out errors before execution",
      "Bun handles installation, execution and checking in the same flow",
    ],
    facts: [
      { value: "4", label: "TypeScript files" },
      { value: "TS 7", label: "peerDependencies version" },
      { value: "strict", label: "tsconfig mode" },
    ],
    stack: ["TypeScript", "Bun", "tsconfig", "Node.js"],
    links: [
      {
        label: "View repository on GitHub",
        href: `${github}/typescript-essencial`,
      },
    ],
    note: "Exercise repository from the first class (typescript-essencial-aula-1.1 project).",
  },
  {
    id: "atividades-programacao",
    index: "09",
    title: "Programming Activities",
    subtitle: "Logic exercises in JavaScript, Python and HTML",
    category: "Studies & Fundamentals",
    year: "2025",
    status: "Completed",
    statusTone: "done",
    summary:
      "Collection of logic and syntax exercises in JavaScript, Python and HTML. It includes a calculator, truth table, functions, loops, arrays of objects, BMI calculation and a travel cost calculator.",
    context:
      "In my first months of programming, I kept gathering exercises from courses and challenges into one repository. The idea was to revisit syntax through varied problems, from operators and conditionals to functions, objects and data handling.",
    approach:
      "The repository holds 31 files across three folders (JAVASCRIPT, PYTHON and HTML) plus a separate challenge that calculates the cost of a trip from fuel price, consumption per kilometer and distance. The scripts range from a calculator with prompt and while to a truth table, callbacks, average temperatures, contact and book registries and BMI with classifications.",
    highlights: [
      "31 files across JavaScript (23), Python (3) and HTML (5)",
      "Calculator with loops, functions, callbacks and arrays of objects",
      "Truth table, conditionals, switch and loops",
      "Extra challenge: travel cost in the Operadores (Litros por KM) repository",
    ],
    learnings: [
      "Repeating syntax in small, varied problems helped make the basics stick",
      "Comparing the same logic in JavaScript and Python clarified differences between the languages",
      "Code in the terminal and in the browser requires different care",
    ],
    facts: [
      { value: "31", label: "exercise files" },
      { value: "3", label: "technologies" },
      { value: "2", label: "repositories" },
    ],
    stack: ["JavaScript", "Python", "HTML", "Logic", "Git"],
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
    note: "Exercise collection for study; combines the Atividades de Programação repository and the Operadores (Litros por KM) challenge.",
  },
  {
    id: "mentor-ia",
    index: "10",
    title: "Learning Mentor",
    subtitle: "A prompt to use AI as a tutor",
    category: "Prompts & AI",
    year: "2025",
    status: "Experiment",
    statusTone: "lab",
    summary:
      "Prompt template for using an AI as a tutor: it builds exercise lists, gives a conceptual hint without handing over the answer, corrects each attempt and points to reliable sources.",
    context:
      "Most prompts ask for a ready-made answer. In this prompt engineering experiment, I wrote rules for the AI to lead a study cycle: propose exercises, give hints and correct the work only after the student tries.",
    approach:
      "The prompt defines the AI's role, the mandatory format (exercise list, not a mock exam), at least 10 questions per topic, one conceptual hint per question and a wait for the answer before correcting. The only editable part is the 'Minhas informações de aprendizado' block, with subject, level, goal, context and difficulty; the README explains how to fill it in.",
    highlights: [
      "Mentor, evaluator and guide role described in 9 sections",
      "Exercise list format with alternatives and a mandatory conceptual hint",
      "At least 10 consecutive questions per micro-topic",
      "Customization block for subject, level and goal documented in the README",
    ],
    learnings: [
      "Explicit instructions reduce ready-made answers and make the AI wait for reasoning",
      "Separating fixed rules from editable data makes the prompt reusable",
      "Clear constraints make AI behavior more predictable",
    ],
    facts: [
      { value: "9", label: "rule sections" },
      { value: "10+", label: "questions per topic" },
      { value: "1", label: "customizable block" },
    ],
    stack: ["Prompt Engineering", "AI", "Markdown", "Education"],
    links: [
      {
        label: "View repository on GitHub",
        href: `${github}/Instrucoes-Para-IA-PROMPT-Para-Instrucoes-Para-IA-Avaliador-e-Mentor-de-Aprendizagem`,
      },
    ],
    note: "Text template; the README says to customize only the learning information block.",
  },
];

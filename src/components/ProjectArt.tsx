import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { ProjectId } from "@/data/projects";
import type { ArtCopy } from "@/i18n/art";
import type { Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/useI18n";
import { formatEtlNumber, formatEtlPrice, type EtlGpuData } from "@/lib/etlGpuApi";

type ArtProps = { copy: ArtCopy; etl?: EtlGpuData | null; locale?: Locale };

/* -------------------------------------------------------------------------- */
/*                              Pipeline ETL (01)                             */
/* -------------------------------------------------------------------------- */

const etlBars = [
  { name: "1660S", value: 70, tone: "secondary", hot: false },
  { name: "2060", value: 85, tone: "secondary", hot: false },
  { name: "3060", value: 100, tone: "mid", hot: false },
  { name: "4060", value: 125, tone: "highlight", hot: false },
  { name: "3070", value: 130, tone: "highlight", hot: false },
  { name: "4090", value: 250, tone: "accent", hot: true },
] as const;

function EtlArt({ copy, etl, locale = "pt" }: ArtProps) {
  const bars = etl
    ? [...etl.gpus].sort((a, b) => a.benchmark - b.benchmark).slice(-6).map((gpu, index, all) => ({
        name: gpu.modelo.replace(/^(RTX|GTX)\s+/i, ""),
        value: gpu.benchmark,
        tone: index === all.length - 1 ? "accent" : index < 2 ? "secondary" : "highlight",
        hot: index === all.length - 1,
      }))
    : etlBars;
  const maxBenchmark = Math.max(1, ...bars.map((bar) => bar.value));

  return (
    <div className="art art-etl">
      <div className="art-etl__top">
        <div className="art-etl__brand">
          <span className="art-etl__pulse" />
          <strong>etl_gpus_nvidia</strong>
          <span className="art-etl__ver">v1.0</span>
        </div>
        <div className="art-etl__pipeline">
          <span>EXTRACT</span>
          <i>→</i>
          <span>TRANSFORM</span>
          <i>→</i>
          <span>LOAD</span>
        </div>
      </div>

      <div className="art-etl__metrics">
        <div>
          <small>{copy.etl.gpusAnalyzed}</small>
          <strong>{etl ? formatEtlNumber(etl.metrics.total_gpus, locale, 0) : "6"}</strong>
        </div>
        <div>
          <small>{copy.etl.averagePrice}</small>
          <strong>{etl ? formatEtlPrice(etl.metrics.preco_medio, locale, 0) : copy.etl.averagePriceValue}</strong>
        </div>
        <div>
          <small>{copy.etl.averageBenchmark}</small>
          <strong>{etl ? formatEtlNumber(etl.metrics.benchmark_medio, locale) : copy.etl.averageBenchmarkValue}</strong>
        </div>
      </div>

      <div className="art-etl__chart">
        <div className="art-etl__chart-head">
          <span>{copy.etl.chartTitle}</span>
          <span>{copy.etl.chartSubtitle}</span>
        </div>
        <div className="art-etl__bars">
          {bars.map((bar, index) => (
            <div className="art-etl__col" key={bar.name}>
              <span className="art-etl__val">{bar.value}</span>
              <div className="art-etl__track">
                <span
                  className={`art-etl__bar art-etl__bar--${bar.tone} ${bar.hot ? "is-hot" : ""}`}
                  style={
                    {
                      height: `${(bar.value / maxBenchmark) * 100}%`,
                      animationDelay: `${index * 90}ms`,
                    } as CSSProperties
                  }
                />
              </div>
              <span className="art-etl__name">{bar.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="art-etl__log">
        <span className="art-etl__ok">●</span>
        <span>
          <b>LOAD</b> <span className="art-etl__dim">→</span> gpus_nvidia_processadas.json
        </span>
        <span className="art-etl__log-end">{copy.etl.finished}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                          Microsserviços Java (02)                          */
/* -------------------------------------------------------------------------- */

function MicroArt({ copy }: ArtProps) {
  return (
    <div className="art art-micro">
      <div className="art-micro__bar">
        <span className="art-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="art-micro__file">
          <i className="ico">YML</i>
          docker-compose.yml
        </span>
        <span className="art-micro__badge">
          <b>5</b> {copy.micro.services}
        </span>
      </div>

      <div className="art-micro__canvas">
        <div className="art-micro__gateway">
          <span>api-gateway</span>
          <b>:8080</b>
        </div>
        <div className="art-micro__trunk" />
        <div className="art-micro__services">
          <div className="art-micro__service art-micro__service--1">
            <small>auth-service</small>
            <strong>
              <i />
              :8081
            </strong>
          </div>
          <div className="art-micro__service art-micro__service--2">
            <small>pedido-service</small>
            <strong>
              <i />
              :8082
            </strong>
          </div>
          <div className="art-micro__service art-micro__service--3">
            <small>pagamento-service</small>
            <strong>
              <i />
              :8083
            </strong>
          </div>
        </div>
        <div className="art-micro__trunk" />
        <div className="art-micro__eureka">
          <span className="art-micro__pulse" />
          eureka · service-discovery <b>:8761</b>
        </div>
      </div>

      <div className="art-micro__log">
        <span className="art-micro__ok">$</span>
        <span>./build-all.sh</span>
        <span className="art-micro__log-end">{copy.micro.build}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                           Dashboard Xbox (03)                              */
/* -------------------------------------------------------------------------- */

const xboxPlans = [
  { name: "Core", value: 101, tone: "core", bar: "82%" },
  { name: "Standard", value: 96, tone: "standard", bar: "78%" },
  { name: "Ultimate", value: 98, tone: "ultimate", bar: "80%" },
] as const;

function XboxArt({ copy }: ArtProps) {
  return (
    <div className="art art-xbox">
      <div className="art-xbox__head">
        <div>
          <span className="art-xbox__kicker">XBOX GAME PASS · EXCEL</span>
          <h4>Subscriptions Sales</h4>
        </div>
        <span className="art-xbox__pill">
          <i />
          {copy.xbox.subscribers}
        </span>
      </div>

      <div className="art-xbox__kpis">
        <div>
          <small>{copy.xbox.totalValue}</small>
          <strong>{copy.xbox.totalValueNumber}</strong>
        </div>
        <div>
          <small>{copy.xbox.annualRevenue}</small>
          <strong>{copy.xbox.annualRevenueNumber}</strong>
        </div>
        <div>
          <small>{copy.xbox.plans}</small>
          <strong>3</strong>
        </div>
      </div>

      <div className="art-xbox__chart">
        <div className="art-xbox__chart-head">
          <span>{copy.xbox.chartTitle}</span>
          <span>{copy.xbox.chartSubtitle}</span>
        </div>
        <div className="art-xbox__bars">
          {xboxPlans.map((plan, index) => (
            <div
              className={`art-xbox__col art-xbox__col--${plan.tone}`}
              key={plan.name}
              style={
                {
                  "--bar": plan.bar,
                  animationDelay: `${index * 90}ms`,
                } as CSSProperties
              }
            >
              <div className="art-xbox__plot">
                <b>{plan.value}</b>
                <span className="art-xbox__bar" />
              </div>
              <small>{plan.name}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="art-xbox__foot">
        <span>EA Play · 1.350</span>
        <span>Minecraft · 1.800</span>
        <span className="art-xbox__ok">{copy.xbox.dashboardTabs}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             pre-leetcode-js (04)                           */
/* -------------------------------------------------------------------------- */

function buildCodeLines(copy: ArtCopy["preLeetcode"]): ReactNode[] {
  return [
    <>
      <span className="c-kw">export function</span> <span className="c-fn">removerDoFim</span>
      <span className="c-p">(</span>
      <span className="c-var">itens</span>
      <span className="c-p">) {"{"}</span>
    </>,
    <>
      {"  "}
      <span className="c-kw">return</span> <span className="c-var">itens</span>
      <span className="c-p">.</span>
      <span className="c-fn">pop</span>
      <span className="c-p">();</span>
    </>,
    <span className="c-p" key="brace">
      {"}"}
    </span>,
    <Fragment key="blank">{" "}</Fragment>,
    <span className="c-cm" key="comment">
      {copy.comment}
    </span>,
    <>
      <span className="c-fn">resultado</span>
      <span className="c-p">(</span>
      <span className="c-str">&quot;{copy.codeResult}&quot;</span>
      <span className="c-p">,</span>
    </>,
    <>
      {"  "}
      <span className="c-str">[&quot;{copy.itemBread}&quot;]</span>
      <span className="c-p">,</span> <span className="c-fn">removerDoFim</span>
      <span className="c-p">(</span>
      <span className="c-str">
        [&quot;{copy.itemBread}&quot;, &quot;{copy.itemMilk}&quot;]
      </span>
      <span className="c-p">));</span>
    </>,
  ];
}

function PreLeetcodeArt({ copy }: ArtProps) {
  const local = copy.preLeetcode;
  return (
    <div className="art art-code">
      <div className="art-code__window">
        <div className="art-code__bar">
          <span className="art-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="art-code__file">
            <i className="js">JS</i>
            removerDoFim.js
          </span>
          <span className="art-code__badge">
            <b>{local.exercisesCount}</b> {local.exercisesLabel}
          </span>
        </div>

        <pre className="art-code__editor" aria-hidden="true">
          <code>
            {buildCodeLines(local).map((line, index) => (
              <span className="art-code__line" key={index}>
                {line}
              </span>
            ))}
          </code>
        </pre>

        <div className="art-code__tests">
          <div className="art-code__test">
            <span className="pass">PASS</span>
            <span>{local.test1}</span>
            <b>{local.test1Value}</b>
          </div>
          <div className="art-code__test">
            <span className="pass">PASS</span>
            <span>{local.test2}</span>
            <b>{local.test2Value}</b>
          </div>
          <div className="art-code__summary">
            <span className="pass">{local.summary}</span>
            <span>
              <b>8/8</b> {local.passed}
            </span>
            <span className="art-code__ccn">CCN 1 · OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                        Gestão de Funcionários (05)                         */
/* -------------------------------------------------------------------------- */

const folhaBase = [
  {
    initial: "G",
    tone: "ger",
    name: "João Silva",
    value: "R$ 9.500",
  },
  {
    initial: "D",
    tone: "dev",
    name: "Maria Santos",
    value: "R$ 6.000",
  },
  {
    initial: "E",
    tone: "est",
    name: "Pedro Oliveira",
    value: "R$ 3.350",
  },
] as const;

function FolhaArt({ copy }: ArtProps) {
  const local = copy.folha;
  return (
    <div className="art art-folha">
      <div className="art-folha__head">
        <span>FolhaPagamentoService.java</span>
        <span className="art-folha__badge">{local.badge}</span>
      </div>

      <div className="art-folha__rows">
        {folhaBase.map((row, index) => (
          <div className={`art-folha__row art-folha__row--${row.tone}`} key={row.initial}>
            <span className="art-folha__avatar">{row.initial}</span>
            <div className="art-folha__info">
              <strong>
                {row.name} · {local.roles[index] ?? ""}
              </strong>
              <small>{local.details[index] ?? ""}</small>
            </div>
            <div className="art-folha__value">
              <b>{local.rowValues[index] ?? row.value}</b>
              <small>{local.finalSalary}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="art-folha__total">
        <span>{local.total}</span>
        <strong>{local.totalValue}</strong>
      </div>

      <div className="art-folha__pills">
        {local.pills.map((pill) => (
          <span key={pill}>{pill}</span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                           Simulador API (06)                               */
/* -------------------------------------------------------------------------- */

const patternChips = [
  "Singleton",
  "Strategy",
  "Factory",
  "Observer",
  "Chain of Responsibility",
  "Builder",
] as const;

function PatternsArt({ copy }: ArtProps) {
  return (
    <div className="art art-patterns">
      <div className="art-patterns__win">
        <div className="art-patterns__bar">
          <span className="art-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="art-patterns__file">SimularAPI.java</span>
          <span className="art-patterns__lang">JAVA</span>
        </div>

        <div className="art-patterns__term">
          <p>
            <span className="art-patterns__cmd">$</span> java SimuladorAPI
          </p>
          <p>
            <span className="art-patterns__dim">&gt; {copy.patterns.prompt}</span>{" "}
            <b>Apollo</b>
          </p>
          <div className="art-patterns__out">
            <p>{copy.patterns.header}</p>
            <p>
              <b>{copy.patterns.status}</b> {copy.patterns.statusValue}
            </p>
            <p>=================</p>
            <p className="art-patterns__log">{copy.patterns.log}</p>
          </div>
        </div>
      </div>

      <div className="art-patterns__chips">
        {patternChips.map((pattern, index) => (
          <span className="art-patterns__chip" key={pattern}>
            <i>{String(index + 1).padStart(2, "0")}</i>
            {pattern}
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                         Redução de Custos AWS (07)                         */
/* -------------------------------------------------------------------------- */

const awsBase = [
  { num: "01", name: "Amazon EC2" },
  { num: "02", name: "Amazon S3" },
  { num: "03", name: "AWS Cost Explorer" },
] as const;

function AwsArt({ copy }: ArtProps) {
  return (
    <div className="art art-aws">
      <div className="art-aws__head">
        <div>
          <span className="art-aws__kicker">{copy.aws.kicker}</span>
          <h4>Abstergo Industries</h4>
        </div>
        <span className="art-aws__date">{copy.aws.date}</span>
      </div>

      <div className="art-aws__steps">
        {awsBase.map((step, index) => (
          <div className="art-aws__step" key={step.num}>
            <span className="art-aws__num">{step.num}</span>
            <div className="art-aws__step-info">
              <strong>{step.name}</strong>
              <small>{copy.aws.steps[index]?.detail}</small>
            </div>
            <span className="art-aws__tag">{copy.aws.steps[index]?.tag}</span>
          </div>
        ))}
      </div>

      <div className="art-aws__foot">
        <span>{copy.aws.services}</span>
        <span>{copy.aws.stages}</span>
        <span className="art-aws__save">{copy.aws.savings}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                          TypeScript Essencial (08)                         */
/* -------------------------------------------------------------------------- */

function TsArt({ copy }: ArtProps) {
  return (
    <div className="art art-ts">
      <div className="art-ts__bar">
        <span className="art-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="art-ts__file">
          <i className="ts">TS</i>
          origem.ts
        </span>
        <span className="art-ts__badge">
          <b>bun</b> typecheck
        </span>
      </div>

      <pre className="art-ts__editor" aria-hidden="true">
        <code>
          <span className="art-ts__line">
            <span className="ts-cm">{copy.ts.comment}</span>
          </span>
          <span className="art-ts__line">
            <span className="ts-kw">let</span> <span className="ts-var">{copy.ts.varLanguage}</span>
            <span className="ts-p">:</span> <span className="ts-type">string</span>{" "}
            <span className="ts-p">=</span> <span className="ts-str">&quot;TypeScript&quot;</span>
            <span className="ts-p">;</span>
          </span>
          <span className="art-ts__line">
            <span className="ts-kw">let</span> <span className="ts-var">{copy.ts.varYear}</span>
            <span className="ts-p">:</span> <span className="ts-type">number</span>{" "}
            <span className="ts-p">=</span> <span className="ts-num">2012</span>
            <span className="ts-p">;</span>
          </span>
          <span className="art-ts__line"> </span>
          <span className="art-ts__line">
            <span className="ts-fn">console</span>
            <span className="ts-p">.</span>
            <span className="ts-fn">log</span>
            <span className="ts-p">(</span>
            <span className="ts-var">{copy.ts.varLanguage}</span>
            <span className="ts-p">);</span>
          </span>
          <span className="art-ts__line">
            <span className="ts-fn">console</span>
            <span className="ts-p">.</span>
            <span className="ts-fn">log</span>
            <span className="ts-p">(</span>
            <span className="ts-var">{copy.ts.varYear}</span>
            <span className="ts-p">);</span>
          </span>
        </code>
      </pre>

      <div className="art-ts__term">
        <span className="art-ts__cmd">$ bun run origem.ts</span>
        <span className="art-ts__out">TypeScript</span>
        <span className="art-ts__out">2012</span>
        <span className="art-ts__ok">{copy.ts.ok}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                        Atividades de Programação (09)                      */
/* -------------------------------------------------------------------------- */

const atividadesFolders = [
  { tag: "JS", tone: "js", count: "23" },
  { tag: "PY", tone: "py", count: "3" },
  { tag: "HTML", tone: "html", count: "5" },
] as const;

function AtividadesArt({ copy }: ArtProps) {
  return (
    <div className="art art-ativi">
      <div className="art-ativi__head">
        <div>
          <span className="art-ativi__kicker">{copy.atividades.kicker}</span>
          <h4>{copy.atividades.title}</h4>
        </div>
        <span className="art-ativi__sum">{copy.atividades.files}</span>
      </div>

      <div className="art-ativi__grid">
        {atividadesFolders.map((folder, index) => (
          <div className={`art-ativi__card art-ativi__card--${folder.tone}`} key={folder.tag}>
            <span className="art-ativi__tag">{folder.tag}</span>
            <strong>{folder.count}</strong>
            <small>{copy.atividades.labels[index] ?? ""}</small>
          </div>
        ))}
      </div>

      <div className="art-ativi__snippet">
        <code>
          <span className="s-kw">const</span> {copy.atividades.snippetVar} ={" "}
          <span className="s-num">5.79</span>
        </code>
        <span className="art-ativi__out">{copy.atividades.snippetOut}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                           Mentor de Aprendizado (10)                       */
/* -------------------------------------------------------------------------- */

function MentorArt({ copy }: ArtProps) {
  return (
    <div className="art art-mentor">
      <div className="art-mentor__head">
        <span className="art-mentor__kicker">
          <i />
          {copy.mentor.kicker}
        </span>
        <span className="art-mentor__count">{copy.mentor.sections}</span>
      </div>

      <div className="art-mentor__doc">
        {copy.mentor.rules.map((rule, index) => (
          <div className="art-mentor__rule" key={rule.label}>
            <b>{String(index + 1).padStart(2, "0")}</b>
            <strong>{rule.label}</strong>
            <span>{rule.text}</span>
          </div>
        ))}
      </div>

      <div className="art-mentor__prompt">
        <span>{copy.mentor.topic}</span> <b>{copy.mentor.topicPlaceholder}</b>
        <span>{copy.mentor.level}</span> <b>{copy.mentor.levelPlaceholder}</b>
        <i className="art-mentor__caret" />
      </div>

      <div className="art-mentor__chips">
        {copy.mentor.chips.map((chip) => (
          <span key={chip}>{chip}</span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

const artById: Record<ProjectId, (props: ArtProps) => ReactNode> = {
  "etl-gpus": EtlArt,
  "microservicos-java": MicroArt,
  "dashboard-xbox": XboxArt,
  "pre-leetcode-js": PreLeetcodeArt,
  "gestao-funcionarios": FolhaArt,
  "simulador-api": PatternsArt,
  "reducao-custos-aws": AwsArt,
  "typescript-essencial": TsArt,
  "atividades-programacao": AtividadesArt,
  "mentor-ia": MentorArt,
};

export default function ProjectArt({ id, etl }: { id: ProjectId; etl?: EtlGpuData | null }) {
  const { t, locale } = useI18n();
  const Art = artById[id];
  return (
    <div className={`project-art project-art--${id}${etl ? " is-live" : ""}`} aria-hidden="true">
      <Art copy={t.art} etl={etl} locale={locale} />
    </div>
  );
}

"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getProjects } from "@/data/projects";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/useI18n";
import { GitHubMark, LinkedInMark } from "./icons";

function TerminalLine({ command }: { command: string }) {
  return (
    <div className="terminal__line">
      <span className="terminal__user">victor@dev</span>
      <span className="terminal__dim">:</span>
      <span className="terminal__path">~</span>
      <span className="terminal__dim">$</span> <span className="terminal__cmd">{command}</span>
    </div>
  );
}

export default function Hero() {
  const { locale, t } = useI18n();
  const copy = t.hero;
  const projects = getProjects(locale);

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__decor" aria-hidden="true">
        <span className="hero__blob" />
        <span className="hero__cross hero__cross--one">+</span>
        <span className="hero__cross hero__cross--two">+</span>
        <span className="hero__ring" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">
            <span className="pulse-dot" aria-hidden="true" />
            {copy.kickerBefore} <strong>{copy.kickerName}</strong>
          </p>

          <h1 id="hero-title" className="hero__title">
            {copy.titleBefore}{" "}
            <span className="marker">
              {copy.titleMarker}
              <svg
                className="marker__stroke"
                viewBox="0 0 300 22"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M4 15C64 8 136 6 296 11" />
              </svg>
            </span>
            {copy.titleAfter}
          </h1>

          <p className="hero__lead">
            {copy.leadBefore} <strong>{copy.leadName}</strong>
            {copy.leadAfter}
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projetos">
              {copy.ctaProjects}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a
              className="btn btn--ghost"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubMark width={17} height={17} />
              GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              className="btn btn--ghost"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInMark width={16} height={16} />
              LinkedIn
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero__meta" aria-label={copy.metaAria}>
            <li>
              <span className="dot dot--accent" aria-hidden="true" />
              <span>{copy.metaTransition}</span>
            </li>
            <li>
              <span className="dot dot--highlight" aria-hidden="true" />
              <span>{copy.metaFocus}</span>
            </li>
            <li>
              <span className="dot dot--accent" aria-hidden="true" />
              <span>{copy.metaArchitecture}</span>
            </li>
            <li>
              <span className="dot dot--highlight" aria-hidden="true" />
              <span>{copy.metaProductivity}</span>
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__terminal-wrap">
            <div className="terminal">
              <div className="terminal__bar">
                <span className="terminal__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="terminal__title">{copy.terminalTitle}</span>
                <span className="terminal__badge">zsh</span>
              </div>

              <div className="terminal__body" role="img" aria-label={copy.terminalAria}>
                <TerminalLine command="whoami" />
                <div className="terminal__out terminal__out--name">{copy.terminalName}</div>

                <TerminalLine command={copy.terminalLanguagesCommand} />
                <div className="terminal__out">
                  <span className="t-highlight">{copy.terminalFocusJs}</span>
                  <span className="terminal__dim"> · </span>
                  <span className="t-secondary">{copy.terminalFocusTs}</span>
                  <span className="terminal__dim"> · </span>
                  <span className="t-accent">{copy.terminalFocusJava}</span>
                </div>

                <TerminalLine command={copy.terminalFilesCommand} />
                <div className="terminal__out terminal__out--files">
                  {projects.map((project) => (
                    <span key={project.id}>{project.id}/</span>
                  ))}
                </div>

                <TerminalLine command={copy.terminalRunCommand} />
                <div className="terminal__out terminal__dim">{copy.terminalRunTitle}</div>
                <div className="terminal__out terminal__out--study">
                  <span>
                    {copy.terminalStudyingBefore}
                    {copy.terminalStudyingLanguages}
                    <span className="terminal__caret" aria-hidden="true" />
                  </span>
                  <span className="terminal__dim">{copy.terminalStudyingArchitecture}</span>
                  <span className="terminal__dim">{copy.terminalStudyingProductivity}</span>
                </div>
              </div>

              <div className="terminal__status" aria-hidden="true">
                <span>
                  <i className="terminal__status-dot" /> main*
                </span>
                <span>UTF-8</span>
                <span>LF</span>
                <span className="terminal__status-right">Next.js · static export</span>
              </div>
            </div>

            <div className="rotor" aria-hidden="true">
              <svg className="rotor__ring" viewBox="0 0 140 140">
                <defs>
                  <path
                    id="rotor-circle"
                    d="M70,70 m-51,0 a51,51 0 1,1 102,0 a51,51 0 1,1 -102,0"
                  />
                </defs>
                <circle cx="70" cy="70" r="66" />
                <text>
                  <textPath href="#rotor-circle" startOffset="0">
                    {copy.rotorText}
                  </textPath>
                </text>
              </svg>
              <span className="rotor__arrow">
                <ArrowUpRight size={24} strokeWidth={2.4} />
              </span>
            </div>

            <div className="focus-card" aria-hidden="true">
              <span className="focus-card__label">{copy.focusLabel}</span>
              <strong>{copy.focusTitle}</strong>
              <span className="focus-card__sub">{copy.focusSub}</span>
              <span className="focus-card__meter">
                <i className="is-on" />
                <i className="is-on" />
                <i className="is-on" />
                <i />
                <i />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="hero__stats">
          {copy.stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

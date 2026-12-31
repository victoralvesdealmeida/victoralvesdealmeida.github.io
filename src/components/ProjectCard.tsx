"use client";

import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { useI18n } from "@/i18n/useI18n";
import { ETL_API_DOCS, getEtlFacts, type EtlGpuData } from "@/lib/etlGpuApi";
import ProjectArt from "./ProjectArt";

interface ProjectCardProps {
  project: Project;
  onOpen: () => void;
  reverse?: boolean;
  etl?: EtlGpuData | null;
  etlStatus?: "loading" | "online" | "fallback";
}

export default function ProjectCard({ project, onOpen, reverse = false, etl = null, etlStatus = "loading" }: ProjectCardProps) {
  const { t, locale } = useI18n();
  const copy = t.projects.card;
  const isEtl = project.id === "etl-gpus";
  const facts = isEtl ? getEtlFacts(project.facts, etl, locale) : project.facts;
  const isWide = Boolean(project.featured || project.wide);
  const isFeatured = Boolean(project.featured);

  const classes = [
    "project-card",
    isWide ? "project-card--wide" : "",
    isFeatured ? "project-card--featured" : "",
    isEtl && etl ? "is-api-live" : "",
    reverse ? "project-card--reverse" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes}>
      <div className="project-card__media">
        <ProjectArt id={project.id} etl={isEtl ? etl : null} />
      </div>

      <div className="project-card__body">
        <div className="project-card__top">
          <span className="project-card__index">
            {project.index} <i>/</i> {project.category}
          </span>
          <span className="project-card__year">{project.year}</span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__summary">{project.summary}</p>

        {isWide ? (
          <div className="project-card__facts" aria-label={copy.factsAria}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        ) : null}

        {isEtl ? (
          <div className="project-card__api">
            <a className="btn btn--ghost project-card__api-link" href={ETL_API_DOCS} target="_blank" rel="noopener noreferrer">
              {t.projects.etl.swagger} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <span className={`etl-api-status${etlStatus === "online" ? "" : " is-reference"}`} role="status">
              {etlStatus === "online" ? t.projects.etl.online : etlStatus === "loading" ? t.projects.etl.loading : t.projects.etl.fallback}
            </span>
          </div>
        ) : null}

        <div className="project-card__bottom">
          <div className="project-card__stack" aria-label={copy.stackAria}>
            {project.stack.slice(0, isWide ? 6 : 4).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
            {!isWide && project.stack.length > 4 ? (
              <span className="is-more">+{project.stack.length - 4}</span>
            ) : null}
          </div>

          <div className="project-card__footer">
            <span className={`status-pill status-pill--${project.statusTone}`}>
              <i aria-hidden="true" />
              {project.status}
            </span>
            <span className="project-card__cta">
              {copy.viewCase}
              <span className="project-card__cta-arrow" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="project-card__hit"
        onClick={onOpen}
        aria-label={copy.openAria.replace("{title}", project.title)}
      />
    </article>
  );
}

"use client";

import { useState } from "react";
import { getProjects, type Project, type ProjectId } from "@/data/projects";
import { useI18n } from "@/i18n/useI18n";
import { getProjectApiStatus } from "@/lib/projectApis";
import { useEtlGpuData } from "@/lib/useEtlGpuData";
import { useProjectApisData } from "@/lib/useProjectApisData";
import CaseStudyDialog from "./CaseStudyDialog";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function ProjectsSection() {
  const { locale, t } = useI18n();
  const { data: etl, status: etlStatus } = useEtlGpuData();
  const extraApis = useProjectApisData();
  const copy = t.projects;
  const list = getProjects(locale);
  const featured = list.find((project) => project.featured) ?? list[0];
  const secondary = list.filter((project) => !project.featured);
  const [activeId, setActiveId] = useState<ProjectId | null>(null);
  const activeProject: Project | null = list.find((project) => project.id === activeId) ?? null;

  return (
    <section id="projetos" className="projects section" aria-labelledby="projects-title">
      <div className="container">
        <Reveal>
          <SectionHead
            index="01"
            label={copy.label}
            titleId="projects-title"
            title={
              <>
                {copy.titleBefore}
                <span className="marker marker--small">{copy.titleMarker}</span>
                {copy.titleAfter}
              </>
            }
          />
        </Reveal>

        <Reveal className="projects__featured" delay={80}>
          <ProjectCard
            project={featured}
            etl={featured.id === "etl-gpus" ? etl : null}
            apiStatus={getProjectApiStatus(featured.id, etlStatus, extraApis)}
            onOpen={() => setActiveId(featured.id)}
          />
        </Reveal>

        <div className="projects__grid">
          {secondary.map((project, index) => (
            <Reveal
              key={project.id}
              className={`projects__cell${project.wide ? " projects__cell--wide" : ""}`}
              delay={project.wide ? 80 : (index % 2) * 90}
            >
              <ProjectCard
                project={project}
                etl={project.id === "etl-gpus" ? etl : null}
                apiStatus={getProjectApiStatus(project.id, etlStatus, extraApis)}
                reverse={Boolean(project.wide)}
                onOpen={() => setActiveId(project.id)}
              />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="projects__foot">
            <span aria-hidden="true">✦</span>
            {copy.foot}
          </p>
        </Reveal>
      </div>

      <CaseStudyDialog
        project={activeProject}
        etl={etl}
        extraApis={extraApis}
        onClose={() => setActiveId(null)}
        onNavigate={(id) => setActiveId(id)}
      />
    </section>
  );
}

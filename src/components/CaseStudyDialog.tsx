"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { getProjectIndex, getProjects, type Project } from "@/data/projects";
import { useI18n } from "@/i18n/useI18n";
import { formatEtlNumber, formatEtlPrice, getEtlFacts, type EtlGpuData } from "@/lib/etlGpuApi";
import { getPayrollFacts, getProjectApiDocs, type ExtraApisData } from "@/lib/projectApis";
import ProjectArt from "./ProjectArt";

interface CaseStudyDialogProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (id: Project["id"]) => void;
  etl: EtlGpuData | null;
  extraApis: ExtraApisData;
}

export default function CaseStudyDialog({ project, onClose, onNavigate, etl, extraApis }: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { locale, t } = useI18n();
  const copy = t.projects.dialog;
  const tables = t.projects.apiTables;
  const list = getProjects(locale);
  const isOpen = project !== null;
  const projectEtl = project?.id === "etl-gpus" ? etl : null;
  const projectServices = project?.id === "microservicos-java" ? extraApis.microservicos.data : null;
  const projectPayroll = project?.id === "gestao-funcionarios" ? extraApis.funcionarios.data : null;
  const projectPatterns = project?.id === "simulador-api" ? extraApis.simulador.data : null;
  const apiDocsUrl = project ? getProjectApiDocs(project.id) : null;
  const facts = project
    ? project.id === "etl-gpus"
      ? getEtlFacts(project.facts, projectEtl, locale)
      : project.id === "gestao-funcionarios"
        ? getPayrollFacts(project.facts, projectPayroll, locale)
        : project.facts
    : [];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("modal-open");
    } else if (!isOpen && dialog.open) {
      dialog.close();
      document.documentElement.classList.remove("modal-open");
    }
  }, [isOpen]);

  useEffect(() => {
    if (project) {
      scrollRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [project]);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove("modal-open");
    };
  }, []);

  function handleNativeClose() {
    document.documentElement.classList.remove("modal-open");
    onClose();
  }

  function handleBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      dialogRef.current?.close();
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !dialog.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !dialog.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  const currentIndex = project ? getProjectIndex(project.id, list) : 0;
  const total = list.length;
  const previous = list[(currentIndex - 1 + total) % total];
  const next = list[(currentIndex + 1) % total];

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-title"
      onClose={handleNativeClose}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
    >
      {project ? (
        <div className="case-dialog__panel">
          <button
            type="button"
            className="case-dialog__close"
            onClick={() => dialogRef.current?.close()}
            aria-label={copy.closeAria}
          >
            <X size={22} aria-hidden="true" />
          </button>

          <div className="case-dialog__scroll" ref={scrollRef}>
            <div className="case-dialog__hero">
              <p className="case-dialog__index">
                {copy.caseLabel} <span>{project.index}</span> / {String(total).padStart(2, "0")}
              </p>
              <p className="case-dialog__kicker">
                {project.category} <i>•</i> {project.year}
              </p>
              <h2 id="case-title" className="case-dialog__title">
                {project.title}
              </h2>
              <p className="case-dialog__subtitle">{project.subtitle}</p>

              <div className="case-dialog__art">
                <ProjectArt id={project.id} etl={projectEtl} />
              </div>
            </div>

            <div className="case-dialog__content">
              <div className="case-dialog__meta">
                <div>
                  <small>{copy.status}</small>
                  <strong>
                    <span
                      className={`status-dot status-dot--${project.statusTone}`}
                      aria-hidden="true"
                    />
                    {project.status}
                  </strong>
                </div>
                <div>
                  <small>{copy.category}</small>
                  <strong>{project.category}</strong>
                </div>
                <div>
                  <small>{copy.stack}</small>
                  <strong>
                    <span className="case-dialog__meta-stack">{project.stack.join(" · ")}</span>
                  </strong>
                </div>
              </div>

              <div className="case-dialog__facts">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <strong>{fact.value}</strong>
                    <span>{fact.label}</span>
                  </div>
                ))}
              </div>

              {projectEtl ? (
                <section className="case-dialog__gpu-data">
                  <span className="etl-api-status" role="status">{t.projects.etl.online}</span>
                  <h3>{t.projects.etl.gpuList}</h3>
                  <div className="case-dialog__gpu-table">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">{t.projects.etl.model}</th>
                          <th scope="col">{t.projects.etl.vram}</th>
                          <th scope="col">{t.projects.etl.price}</th>
                          <th scope="col">{t.projects.etl.benchmark}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectEtl.gpus.map((gpu, index) => (
                          <tr key={`${gpu.modelo}-${index}`}>
                            <th scope="row">{gpu.modelo}</th>
                            <td>{formatEtlNumber(gpu.vram_gb, locale)} GB</td>
                            <td>{formatEtlPrice(gpu.preco, locale)}</td>
                            <td>{formatEtlNumber(gpu.benchmark, locale)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ) : null}

              {projectServices ? (
                <section className="case-dialog__gpu-data">
                  <span className="etl-api-status" role="status">{t.projects.etl.online}</span>
                  <h3>{tables.servicesTitle}</h3>
                  <div className="case-dialog__gpu-table">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">{tables.service}</th>
                          <th scope="col">{tables.tech}</th>
                          <th scope="col">{tables.port}</th>
                          <th scope="col">{tables.status}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectServices.services.map((service) => (
                          <tr key={service.name}>
                            <th scope="row">{service.name}</th>
                            <td>{service.tech}</td>
                            <td>{service.port}</td>
                            <td>{service.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ) : null}

              {projectPayroll ? (
                <section className="case-dialog__gpu-data">
                  <span className="etl-api-status" role="status">{t.projects.etl.online}</span>
                  <h3>{tables.payrollTitle}</h3>
                  <div className="case-dialog__gpu-table">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">{tables.employee}</th>
                          <th scope="col">{tables.role}</th>
                          <th scope="col">{tables.bonus}</th>
                          <th scope="col">{tables.finalSalary}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectPayroll.detalhes.map((item) => (
                          <tr key={item.id}>
                            <th scope="row">{item.nome}</th>
                            <td>{item.cargo}</td>
                            <td>{formatEtlPrice(item.bonus, locale)}</td>
                            <td>{formatEtlPrice(item.salario_calculado, locale)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ) : null}

              {projectPatterns ? (
                <section className="case-dialog__gpu-data">
                  <span className="etl-api-status" role="status">{t.projects.etl.online}</span>
                  <h3>{tables.patternsTitle}</h3>
                  <div className="case-dialog__gpu-table">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">{tables.pattern}</th>
                          <th scope="col">{tables.className}</th>
                          <th scope="col">{tables.description}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectPatterns.patterns.map((pattern) => (
                          <tr key={pattern.pattern}>
                            <th scope="row">{pattern.pattern}</th>
                            <td>{pattern.className}</td>
                            <td>{pattern.role}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ) : null}

              <div className="case-dialog__cols">
                <section>
                  <h3>{copy.challenge}</h3>
                  <p>{project.context}</p>
                </section>
                <section>
                  <h3>{copy.approach}</h3>
                  <p>{project.approach}</p>
                </section>
              </div>

              <div className="case-dialog__cols case-dialog__cols--lists">
                <section>
                  <h3>{copy.highlights}</h3>
                  <ul>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3>{copy.learnings}</h3>
                  <ul>
                    {project.learnings.map((learning) => (
                      <li key={learning}>{learning}</li>
                    ))}
                  </ul>
                </section>
              </div>

              {project.note ? <p className="case-dialog__note">{project.note}</p> : null}

              <div className="case-dialog__actions">
                {apiDocsUrl ? (
                  <a className="btn btn--primary" href={apiDocsUrl} target="_blank" rel="noopener noreferrer">
                    {t.projects.etl.swagger} <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ) : null}
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    className="btn btn--primary"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ))}
                {project.links.length === 0 ? (
                  <span className="case-dialog__local">
                    <i aria-hidden="true" />
                    {copy.local}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <nav className="case-dialog__nav" aria-label={copy.navAria}>
            <button
              type="button"
              className="case-nav-btn"
              onClick={() => onNavigate(previous.id)}
              aria-label={copy.previousAria.replace("{title}", previous.title)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span>
                <small>{copy.previous}</small>
                <b>{previous.title}</b>
              </span>
            </button>
            <button
              type="button"
              className="case-nav-btn case-nav-btn--next"
              onClick={() => onNavigate(next.id)}
              aria-label={copy.nextAria.replace("{title}", next.title)}
            >
              <span>
                <small>{copy.next}</small>
                <b>{next.title}</b>
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </nav>
        </div>
      ) : null}
    </dialog>
  );
}

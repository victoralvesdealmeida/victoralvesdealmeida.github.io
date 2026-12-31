"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { getProjectIndex, getProjects, type Project } from "@/data/projects";
import { useI18n } from "@/i18n/useI18n";
import ProjectArt from "./ProjectArt";

interface CaseStudyDialogProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (id: Project["id"]) => void;
}

export default function CaseStudyDialog({ project, onClose, onNavigate }: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { locale, t } = useI18n();
  const copy = t.projects.dialog;
  const list = getProjects(locale);
  const isOpen = project !== null;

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
                <ProjectArt id={project.id} />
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
                {project.facts.map((fact) => (
                  <div key={fact.label}>
                    <strong>{fact.value}</strong>
                    <span>{fact.label}</span>
                  </div>
                ))}
              </div>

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

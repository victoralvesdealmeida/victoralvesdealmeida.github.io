"use client";

import { ArrowUpRight, Code2, Cpu, FileText, FlaskConical, TestTube2 } from "lucide-react";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/useI18n";
import Reveal from "./Reveal";

const nowIcons = [Cpu, FlaskConical, FileText, Code2];

export default function About() {
  const { t } = useI18n();
  const copy = t.about;

  return (
    <section id="sobre" className="about section" aria-labelledby="about-title">
      <div className="about__decor" aria-hidden="true">
        <span className="about__glow" />
        <span className="about__giant">V.</span>
      </div>

      <div className="container about__inner">
        <div className="about__top">
          <Reveal className="about__intro">
            <p className="eyebrow">
              <span className="eyebrow__index">02</span>
              <span className="eyebrow__line" aria-hidden="true" />
              <span>{copy.label}</span>
            </p>
            <h2 id="about-title" className="about__title">
              {copy.titleLine1}
              <br />
              {copy.titleLine2Before}
              <span>{copy.titleLine2Highlight}</span>
              {copy.titleLine2After}
            </h2>
          </Reveal>

          <Reveal className="about__copy" delay={100}>
            <p className="about__lead">{copy.lead}</p>
            <p>{copy.pLinkedin}</p>
            <p>{copy.pMethod}</p>
            <p>{copy.pTcc}</p>
            <p>{copy.pToday}</p>
          </Reveal>
        </div>

        <Reveal className="education" delay={60}>
          <div className="education__head">
            <span className="education__label">
              <span className="education__plus" aria-hidden="true">
                +
              </span>
              {copy.educationLabel}
            </span>
            <div className="education__links">
              <a
                className="education__link"
                href={site.lattes}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.lattesLink}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                className="education__link"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.linkedinLink}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="education__grid">
            {copy.education.map((item) => (
              <div className="education__item" key={item.title}>
                <small>{item.label}</small>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="principles">
          {copy.principles.map((principle, index) => (
            <Reveal key={principle.number} className="principle" delay={index * 70}>
              <span className="principle__number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="now" delay={80}>
          <div className="now__head">
            <span className="now__label">
              <i className="pulse-dot" aria-hidden="true" />
              {copy.nowLabel}
            </span>
            <TestTube2 size={20} aria-hidden="true" />
          </div>
          <div className="now__grid">
            {copy.radar.map((item, index) => {
              const Icon = nowIcons[index] ?? Cpu;
              return (
                <div className="now__item" key={item.label}>
                  <span className="now__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div>
                    <small>{item.label}</small>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

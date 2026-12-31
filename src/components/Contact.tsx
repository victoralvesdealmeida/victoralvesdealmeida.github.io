"use client";

import { ArrowUpRight, GraduationCap, UserRound } from "lucide-react";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/useI18n";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import { AsteriskMark, GitHubMark, LinkedInMark } from "./icons";

export default function Contact() {
  const { t } = useI18n();
  const copy = t.contact;

  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <div className="contact__decor" aria-hidden="true">
        <AsteriskMark className="contact__asterisk" />
        <span className="contact__ring" />
      </div>

      <div className="container contact__grid">
        <Reveal className="contact__copy">
          <p className="eyebrow">
            <span className="eyebrow__index">05</span>
            <span className="eyebrow__line" aria-hidden="true" />
            <span>{copy.label}</span>
          </p>
          <h2 id="contact-title" className="contact__title">
            {copy.titleLine1}
            <br />
            {copy.titleLine2Before}
            <span>{copy.titleLine2Highlight}</span>
            {copy.titleLine2After}
          </h2>
          <p className="contact__text">{copy.text}</p>
        </Reveal>

        <Reveal className="contact__cards" delay={110}>
          <a
            className="contact-card"
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-card__icon" aria-hidden="true">
              <GitHubMark width={22} height={22} />
            </span>
            <span className="contact-card__body">
              <small>GitHub</small>
              <strong>{site.githubLabel}</strong>
              <span>{copy.githubDesc}</span>
            </span>
            <span className="contact-card__arrow" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          </a>

          <a
            className="contact-card"
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-card__icon" aria-hidden="true">
              <LinkedInMark width={21} height={21} />
            </span>
            <span className="contact-card__body">
              <small>LinkedIn</small>
              <strong>{site.linkedinLabel}</strong>
              <span>{copy.linkedinDesc}</span>
            </span>
            <span className="contact-card__arrow" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          </a>

          <a
            className="contact-card"
            href={site.lattes}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-card__icon" aria-hidden="true">
              <GraduationCap size={22} />
            </span>
            <span className="contact-card__body">
              <small>{copy.lattesLabel}</small>
              <strong>{site.lattesLabel}</strong>
              <span>{copy.lattesDesc}</span>
            </span>
            <span className="contact-card__arrow" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          </a>

          <div className="contact-card contact-card--bio">
            <span className="contact-card__icon" aria-hidden="true">
              <UserRound size={22} />
            </span>
            <div className="contact-card__body">
              <small>{copy.bioLabel}</small>
              <strong>{site.name}</strong>
              <p className="contact-card__bio-text">{copy.bioDesc}</p>
              <div className="contact-card__bio-links">
                <a href="#bio">{copy.bioLink}</a>
              </div>
            </div>
          </div>

          <div className="contact-card contact-card--note">
            <span className="contact-card__note-mark" aria-hidden="true">
              ✦
            </span>
            <p>{copy.note}</p>
          </div>
        </Reveal>
      </div>

      <div className="container contact__form-wrap">
        <Reveal delay={160}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

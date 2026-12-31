"use client";

import {
  BookOpen,
  Braces,
  Compass,
  GraduationCap,
  Languages,
  UserRound,
} from "lucide-react";
import { bioContent } from "@/data/bio";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/useI18n";
import { isHighlightTech } from "@/lib/tech";
import Reveal from "./Reveal";
import TechText from "./TechText";

export default function Bio() {
  const { locale, t } = useI18n();
  const copy = t.bio;
  const bio = bioContent[locale];

  return (
    <section id="bio" className="bio section" aria-labelledby="bio-title">
      <div className="bio__decor" aria-hidden="true">
        <span className="bio__glow" />
        <span className="bio__ring" />
      </div>

      <div className="container">
        <div className="bio__grid">
          <Reveal className="bio-card bio-card--main" delay={80}>
            <h2 className="eyebrow eyebrow--heading" id="bio-title">
              <span className="eyebrow__index">04</span>
              <span className="eyebrow__line" aria-hidden="true" />
              <span>{copy.label}</span>
            </h2>
            <div className="bio-card__head">
              <span className="bio-card__avatar" aria-hidden="true">
                <UserRound size={26} strokeWidth={2} />
              </span>
              <div>
                <small>{copy.profileKicker}</small>
                <strong>{site.name}</strong>
              </div>
            </div>

            <p className="bio-card__headline">
              <TechText text={bio.headline} />
            </p>
            <div className="bio-card__summary">
              {bio.summary.map((paragraph) => (
                <p key={paragraph}>
                  <TechText text={paragraph} />
                </p>
              ))}
            </div>
          </Reveal>

          <div className="bio__side">
            <Reveal className="bio-card" delay={140}>
              <span className="bio-block__label">
                <Braces size={14} aria-hidden="true" />
                {copy.skillsLabel}
              </span>
              <ul className="bio-chips">
                {bio.skills.map((skill) => (
                  <li key={skill} className={isHighlightTech(skill) ? "is-key" : undefined}>
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="bio-card" delay={200}>
              <span className="bio-block__label">
                <Languages size={14} aria-hidden="true" />
                {copy.languagesLabel}
              </span>
              <ul className="bio-langs">
                {bio.languages.map((language) => (
                  <li key={language.name}>
                    <strong>{language.name}</strong>
                    <span>{language.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="bio__details">
          <Reveal className="bio-card bio-detail" delay={140}>
            <span className="bio-block__label">
              <GraduationCap size={14} aria-hidden="true" />
              {copy.educationLabel}
            </span>
            <strong className="bio-detail__title">
              <TechText text={bio.education.title} />
            </strong>
            <span className="bio-detail__meta">{bio.education.meta}</span>
            <p className="bio-detail__text">
              <TechText text={bio.education.text} />
            </p>
          </Reveal>

          <Reveal className="bio-card bio-detail" delay={200}>
            <span className="bio-block__label">
              <BookOpen size={14} aria-hidden="true" />
              {copy.studyingLabel}
            </span>
            <ul className="bio-list">
              {bio.learning.map((item) => (
                <li key={item}>
                  <TechText text={item} />
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="bio-card bio-detail" delay={260}>
            <span className="bio-block__label">
              <Compass size={14} aria-hidden="true" />
              {copy.interestsLabel}
            </span>
            <ul className="bio-list">
              {bio.interests.map((item) => (
                <li key={item}>
                  <TechText text={item} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

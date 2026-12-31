"use client";

import { Braces, Database, Palette, Wrench } from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { isHighlightTech } from "@/lib/tech";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const groupIcons = [Braces, Database, Palette, Wrench];
const groupAccents = ["accent", "highlight", "secondary", "ice"];

export default function Stack() {
  const { t } = useI18n();
  const copy = t.stack;

  return (
    <section id="stack" className="stack section" aria-labelledby="stack-title">
      <div className="container">
        <Reveal>
          <SectionHead
            index="03"
            label={copy.label}
            titleId="stack-title"
            title={
              <>
                {copy.titleBefore}
                <span className="marker marker--small">{copy.titleMarker}</span>
                {copy.titleAfter}
              </>
            }
          />
        </Reveal>

        <div className="stack__grid">
          {copy.groups.map((group, index) => {
            const Icon = groupIcons[index] ?? Braces;
            const accent = groupAccents[index] ?? "accent";
            return (
              <Reveal key={group.title} delay={index * 70}>
                <article className={`stack-card stack-card--${accent}`}>
                  <div className="stack-card__top">
                    <span className="stack-card__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={2} />
                    </span>
                    <span className="stack-card__number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul
                    className="stack-card__tags"
                    aria-label={copy.groupAria.replace("{name}", group.title)}
                  >
                    {group.items.map((item) => {
                      const classes = [
                        item.studying ? "is-studying" : "",
                        isHighlightTech(item.name) ? "is-key" : "",
                      ]
                        .filter(Boolean)
                        .join(" ");
                      return (
                        <li
                          key={item.name}
                          className={classes || undefined}
                          title={item.studying ? copy.studyingTitle : undefined}
                        >
                          {item.name}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <p className="stack__legend">{copy.legend}</p>
        </Reveal>
      </div>
    </section>
  );
}

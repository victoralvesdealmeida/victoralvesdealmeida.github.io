"use client";

import { useI18n } from "@/i18n/useI18n";
import { isHighlightTech } from "@/lib/tech";

export default function Marquee() {
  const { t } = useI18n();

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {t.marquee.items.map((item, index) => (
              <span className="marquee__item" key={`${copy}-${item}`}>
                <span className={isHighlightTech(item) ? "tech-key" : undefined}>{item}</span>
                <span className={`marquee__star ${index % 2 === 1 ? "is-alt" : ""}`}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

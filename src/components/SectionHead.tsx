import type { ReactNode } from "react";

interface SectionHeadProps {
  index: string;
  label: string;
  title?: ReactNode;
  titleId?: string;
}

export default function SectionHead({ index, label, title, titleId }: SectionHeadProps) {
  if (!title) {
    return (
      <div className="section-head">
        <div className="section-head__main">
          <h2 className="eyebrow eyebrow--heading" id={titleId}>
            <span className="eyebrow__index">{index}</span>
            <span className="eyebrow__line" aria-hidden="true" />
            <span>{label}</span>
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="section-head">
      <div className="section-head__main">
        <p className="eyebrow">
          <span className="eyebrow__index">{index}</span>
          <span className="eyebrow__line" aria-hidden="true" />
          <span>{label}</span>
        </p>
        <h2 className="section-head__title" id={titleId}>
          {title}
        </h2>
      </div>
    </div>
  );
}

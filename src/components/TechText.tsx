import { Fragment, type ReactNode } from "react";
import { TECH_PATTERN_SOURCE } from "@/lib/tech";

export default function TechText({ text }: { text: string }) {
  const regex = new RegExp(TECH_PATTERN_SOURCE, "g");
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <Fragment key={`text-${lastIndex}`}>{text.slice(lastIndex, match.index)}</Fragment>,
      );
    }
    parts.push(
      <span className="tech-key" key={`tech-${match.index}`}>
        {match[0]}
      </span>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (parts.length === 0) return <>{text}</>;
  if (lastIndex < text.length) {
    parts.push(<Fragment key={`text-${lastIndex}`}>{text.slice(lastIndex)}</Fragment>);
  }

  return <>{parts}</>;
}

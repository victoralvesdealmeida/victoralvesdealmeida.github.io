// Tecnologias destacadas em verde no site inteiro (PT e equivalentes em EN).
export const HIGHLIGHT_TECHS = [
  "TypeScript",
  "JavaScript",
  "Java",
  "POO",
  "OOP",
  "APIs REST",
  "REST APIs",
  "GitHub Actions",
  "GitHub",
  "Git",
  "VS Code",
  "IntelliJ IDEA",
  "Orca",
  "OpenCode",
  "Antigravity",
  "Markdown",
] as const;

export function isHighlightTech(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return HIGHLIGHT_TECHS.some((tech) => {
    const candidate = tech.toLowerCase();
    return normalized === candidate || normalized.startsWith(`${candidate} `);
  });
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Termos mais longos primeiro para que "GitHub Actions" não seja partido em "GitHub".
export const TECH_PATTERN_SOURCE = `\\b(?:${[...HIGHLIGHT_TECHS]
  .sort((a, b) => b.length - a.length)
  .map(escapeRegExp)
  .join("|")})\\b`;

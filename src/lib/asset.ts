const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** basePath normalizado para funcionar tanto em usuario.github.io quanto em /nome-do-repo. */
export const basePath = rawBasePath === "/" ? "" : rawBasePath.replace(/\/+$/, "");

/** Prefixa caminhos de arquivos de public/ com o basePath do GitHub Pages. */
export function asset(path: string): string {
  if (!path.startsWith("/")) {
    return `${basePath}/${path}`;
  }
  return `${basePath}${path}`;
}

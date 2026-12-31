import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

/**
 * No GitHub Pages, um site de projeto é publicado em /nome-do-repositorio.
 * O workflow de deploy define NEXT_PUBLIC_BASE_PATH com esse valor.
 * Para o repositório especial usuario.github.io, o valor fica vazio.
 */
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const basePath = rawBasePath === "/" ? "" : rawBasePath.replace(/\/+$/, "");

/**
 * Em desenvolvimento o Next bloqueia os recursos do dev server quando o site
 * é aberto por 127.0.0.1 ou pelo IP da rede local (ex.: no celular), o que
 * deixa a página sem hidratação e esconde as seções animadas. Liberar os
 * endereços locais mantém o site funcionando nesses acessos.
 */
const localOrigins = Object.values(networkInterfaces())
  .flatMap((entries) => entries ?? [])
  .filter((entry) => entry.family === "IPv4" && !entry.internal)
  .map((entry) => entry.address);

const devOrigins = Array.from(new Set(["127.0.0.1", ...localOrigins]));

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  allowedDevOrigins: devOrigins,
  images: {
    unoptimized: true,
  },
  basePath: basePath || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;

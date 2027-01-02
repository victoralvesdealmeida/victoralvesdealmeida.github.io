import type { ProjectFact, ProjectId } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { ETL_API_DOCS, ETL_API_URL, formatEtlPrice } from "./etlGpuApi";

export type ApiStatus = "loading" | "online" | "fallback";

export const MICROSERVICOS_API_URL = "https://api-microsservicos-java.onrender.com";
export const FUNCIONARIOS_API_URL = "https://api-gestao-funcionarios.onrender.com";
export const SIMULADOR_API_URL = "https://api-simulador-design-patterns.onrender.com";

export const PROJECT_API_DOCS: Partial<Record<ProjectId, string>> = {
  "etl-gpus": ETL_API_DOCS,
  "microservicos-java": `${MICROSERVICOS_API_URL}/docs`,
  "gestao-funcionarios": `${FUNCIONARIOS_API_URL}/docs`,
  "simulador-api": `${SIMULADOR_API_URL}/docs`,
};

export const PROJECT_API_URLS = {
  "etl-gpus": ETL_API_URL,
  "microservicos-java": MICROSERVICOS_API_URL,
  "gestao-funcionarios": FUNCIONARIOS_API_URL,
  "simulador-api": SIMULADOR_API_URL,
} as const;

export function getProjectApiDocs(projectId: ProjectId): string | null {
  return PROJECT_API_DOCS[projectId] ?? null;
}

export interface MicroserviceInfo {
  name: string;
  tech: string;
  port: number;
  status: string;
}

export interface MicroservicesData {
  registry: string;
  total: number;
  services: MicroserviceInfo[];
}

export interface PayrollItem {
  id: number;
  nome: string;
  cargo: string;
  salario_base: number;
  bonus: number;
  salario_calculado: number;
}

export interface PayrollData {
  data: string;
  total_funcionarios: number;
  total_bonus: number;
  total_folha: number;
  detalhes: PayrollItem[];
}

export interface PatternInfo {
  pattern: string;
  className: string;
  role: string;
}

export interface PatternsData {
  singletonInstance: string;
  total: number;
  patterns: PatternInfo[];
}

export interface ExtraApisData {
  microservicos: { data: MicroservicesData | null; status: ApiStatus };
  funcionarios: { data: PayrollData | null; status: ApiStatus };
  simulador: { data: PatternsData | null; status: ApiStatus };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function parseMicroservicesData(raw: unknown): MicroservicesData | null {
  if (!isRecord(raw) || !isString(raw.registry) || !isNumber(raw.total) || !Array.isArray(raw.services)) {
    return null;
  }
  const services = raw.services.filter(
    (item): item is MicroserviceInfo =>
      isRecord(item) && isString(item.name) && isString(item.tech) && isNumber(item.port) && isString(item.status),
  );
  if (services.length === 0) return null;
  return { registry: raw.registry, total: raw.total, services };
}

export function parsePayrollData(raw: unknown): PayrollData | null {
  if (
    !isRecord(raw) ||
    !isString(raw.data) ||
    !isNumber(raw.total_funcionarios) ||
    !isNumber(raw.total_bonus) ||
    !isNumber(raw.total_folha) ||
    !Array.isArray(raw.detalhes)
  ) {
    return null;
  }
  const detalhes = raw.detalhes.filter(
    (item): item is PayrollItem =>
      isRecord(item) &&
      isNumber(item.id) &&
      isString(item.nome) &&
      isString(item.cargo) &&
      isNumber(item.salario_base) &&
      isNumber(item.bonus) &&
      isNumber(item.salario_calculado),
  );
  return {
    data: raw.data,
    total_funcionarios: raw.total_funcionarios,
    total_bonus: raw.total_bonus,
    total_folha: raw.total_folha,
    detalhes,
  };
}

export function parsePatternsData(raw: unknown): PatternsData | null {
  if (!isRecord(raw) || !isString(raw.singletonInstance) || !isNumber(raw.total) || !Array.isArray(raw.patterns)) {
    return null;
  }
  const patterns = raw.patterns.filter(
    (item): item is PatternInfo =>
      isRecord(item) && isString(item.pattern) && isString(item.className) && isString(item.role),
  );
  if (patterns.length === 0) return null;
  return { singletonInstance: raw.singletonInstance, total: raw.total, patterns };
}

export function getPayrollFacts(fallback: ProjectFact[], data: PayrollData | null, locale: Locale): ProjectFact[] {
  if (!data) return fallback;
  return fallback.map((fact, index) => {
    if (index === 2) {
      return {
        ...fact,
        value: formatEtlPrice(data.total_folha, locale, data.total_folha % 1 === 0 ? 0 : 2),
      };
    }
    return fact;
  });
}

export function getProjectApiStatus(
  projectId: ProjectId,
  etlStatus: ApiStatus,
  extra: ExtraApisData,
): ApiStatus {
  switch (projectId) {
    case "etl-gpus":
      return etlStatus;
    case "microservicos-java":
      return extra.microservicos.status;
    case "gestao-funcionarios":
      return extra.funcionarios.status;
    case "simulador-api":
      return extra.simulador.status;
    default:
      return "fallback";
  }
}

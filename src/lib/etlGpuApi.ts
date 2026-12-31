import type { Locale } from "@/i18n/config";
import type { ProjectFact } from "@/data/projects";

export const ETL_API_URL = "https://desafio-dio-crie-seu-proprio-pipeline-de.onrender.com";
export const ETL_API_DOCS = `${ETL_API_URL}/docs`;

export interface EtlGpu {
  modelo: string;
  vram_gb: number;
  preco: number;
  benchmark: number;
}

export interface EtlGpuData {
  gpus: EtlGpu[];
  metrics: {
    total_gpus: number;
    preco_medio: number;
    benchmark_medio: number;
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isGpu(value: unknown): value is EtlGpu {
  return isRecord(value) && typeof value.modelo === "string" &&
    isNumber(value.vram_gb) && isNumber(value.preco) && isNumber(value.benchmark);
}

export function parseEtlGpuData(gpusResponse: unknown, metrics: unknown): EtlGpuData | null {
  if (!isRecord(gpusResponse) || !Array.isArray(gpusResponse.gpus) ||
    !gpusResponse.gpus.every(isGpu) || !isRecord(metrics) ||
    !isNumber(metrics.total_gpus) || !isNumber(metrics.preco_medio) ||
    !isNumber(metrics.benchmark_medio)) return null;

  return {
    gpus: gpusResponse.gpus,
    metrics: {
      total_gpus: metrics.total_gpus,
      preco_medio: metrics.preco_medio,
      benchmark_medio: metrics.benchmark_medio,
    },
  };
}

export function formatEtlNumber(value: number, locale: Locale, digits = 1) {
  return new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", {
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatEtlPrice(value: number, locale: Locale, digits = 2) {
  return new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function getEtlFacts(fallback: ProjectFact[], data: EtlGpuData | null, locale: Locale): ProjectFact[] {
  if (!data) return fallback;
  return fallback.map((fact, index) => ({
    ...fact,
    value: [
      formatEtlNumber(data.metrics.total_gpus, locale, 0),
      formatEtlPrice(data.metrics.preco_medio, locale),
      formatEtlNumber(data.metrics.benchmark_medio, locale),
    ][index] ?? fact.value,
  }));
}

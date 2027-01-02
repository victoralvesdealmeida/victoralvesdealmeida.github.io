"use client";

import { useEffect, useState } from "react";
import {
  FUNCIONARIOS_API_URL,
  MICROSERVICOS_API_URL,
  parseMicroservicesData,
  parsePatternsData,
  parsePayrollData,
  SIMULADOR_API_URL,
  type ExtraApisData,
} from "./projectApis";

const INITIAL_STATE: ExtraApisData = {
  microservicos: { data: null, status: "loading" },
  funcionarios: { data: null, status: "loading" },
  simulador: { data: null, status: "loading" },
};

export function useProjectApisData(): ExtraApisData {
  const [state, setState] = useState<ExtraApisData>(INITIAL_STATE);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 120_000);
    let active = true;

    async function fetchEndpoint<T>(
      key: keyof ExtraApisData,
      url: string,
      parser: (raw: unknown) => T | null,
    ) {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("API unavailable");
        const json = (await response.json()) as unknown;
        const parsed = parser(json);
        if (active) {
          setState((prev) => ({
            ...prev,
            [key]: { data: parsed, status: parsed ? "online" : "fallback" },
          }));
        }
      } catch {
        if (active) {
          setState((prev) => ({
            ...prev,
            [key]: { data: null, status: "fallback" },
          }));
        }
      }
    }

    void Promise.all([
      fetchEndpoint("microservicos", `${MICROSERVICOS_API_URL}/api/services`, parseMicroservicesData),
      fetchEndpoint("funcionarios", `${FUNCIONARIOS_API_URL}/api/folha`, parsePayrollData),
      fetchEndpoint("simulador", `${SIMULADOR_API_URL}/api/patterns`, parsePatternsData),
    ]).finally(() => {
      window.clearTimeout(timeout);
    });

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return state;
}

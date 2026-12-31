"use client";

import { useEffect, useState } from "react";
import { ETL_API_URL, parseEtlGpuData, type EtlGpuData } from "./etlGpuApi";

export function useEtlGpuData() {
  const [data, setData] = useState<EtlGpuData | null>(null);
  const [status, setStatus] = useState<"loading" | "online" | "fallback">("loading");

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 120_000);
    let active = true;

    async function load() {
      try {
        const [gpus, metrics] = await Promise.all(["/gpus", "/metricas"].map((path) =>
          fetch(`${ETL_API_URL}${path}`, { signal: controller.signal }).then((response) => {
            if (!response.ok) throw new Error("API unavailable");
            return response.json() as Promise<unknown>;
          }),
        ));
        const result = parseEtlGpuData(gpus, metrics);
        if (active) {
          if (result) setData(result);
          setStatus(result ? "online" : "fallback");
        }
      } catch {
        if (active) setStatus("fallback");
      } finally {
        window.clearTimeout(timeout);
        controller.abort();
      }
    }

    void load();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return { data, status };
}

import { contractSha256, demoPath } from "./contract.mjs";

export async function getDemo(origin = globalThis.location.origin, fetcher = fetch) {
  const response = await fetcher(new URL(demoPath, origin), { cache: "no-store" });
  if (!response.ok) throw new Error(`Serviço indisponível (HTTP ${response.status}).`);
  const report = await response.json();
  if (report.contractSha256 !== contractSha256 || report.dataset?.synthetic !== true) {
    throw new Error("A demonstração está indisponível para esta versão da bancada.");
  }
  return report;
}

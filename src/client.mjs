import { contractSha256, demoPath } from "./contract.mjs";

export class DemoError extends Error {
  constructor(code, message, status) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

export async function getDemo(origin = globalThis.location.origin, fetcher = fetch) {
  const response = await fetcher(new URL(demoPath, origin), { cache: "no-store" });
  if (!response.ok) {
    throw new DemoError("httpError", `Serviço indisponível (HTTP ${response.status}).`, response.status);
  }
  const report = await response.json();
  if (report.contractSha256 !== contractSha256 || report.dataset?.synthetic !== true) {
    throw new DemoError("contractError", "A demonstração está indisponível para esta versão da bancada.");
  }
  return report;
}

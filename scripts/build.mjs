import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("contracts/demo-v1.openapi.json", root));
const { paths, info } = JSON.parse(source);
const route = Object.keys(paths).find((path) => paths[path].get?.operationId === "getDemo");
if (!route?.startsWith("/api/v1/") || !info.version.startsWith("1.")) {
  throw new Error("Snapshot incompatível com o cliente v1.");
}
const contractSha256 = createHash("sha256").update(source).digest("hex");
const dist = new URL("dist/", root);
await mkdir(dist, { recursive: true });
await writeFile(new URL("contract.mjs", dist),
  `export const demoPath = ${JSON.stringify(route)};\nexport const contractSha256 = "${contractSha256}";\n`);
for (const file of ["index.html", "style.css", "app.mjs", "client.mjs", "_headers"]) {
  await copyFile(new URL(`src/${file}`, root), new URL(file, dist));
}

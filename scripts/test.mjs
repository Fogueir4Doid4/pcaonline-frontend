import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getDemo } from "../dist/client.mjs";
import { contractSha256, demoPath } from "../dist/contract.mjs";

const snapshot = await readFile(new URL("../contracts/demo-v1.openapi.json", import.meta.url));
const origin = "https://demo.invalid";

test("cliente usa a operação e o digest do snapshot v1", async () => {
  assert.equal(contractSha256, createHash("sha256").update(snapshot).digest("hex"));
  assert.equal(JSON.parse(snapshot).paths[demoPath].get.operationId, "getDemo");
  const report = { contractSha256, dataset: { synthetic: true } };
  assert.deepEqual(await getDemo(origin, (url) => {
    assert.equal(url.origin, origin);
    assert.equal(url.pathname, demoPath);
    return Response.json(report);
  }), report);
});

test("cliente recusa contrato divergente, dataset não sintético e falha HTTP", async () => {
  for (const report of [{ contractSha256: "wrong" }, { contractSha256, dataset: { synthetic: false } }]) {
    await assert.rejects(getDemo(origin, () => Response.json(report)), /indisponível/);
  }
  await assert.rejects(getDemo(origin, () => new Response(null, { status: 503 })), /503/);
});

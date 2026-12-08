import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getDemo } from "../dist/client.mjs";
import { contractSha256, demoPath } from "../dist/contract.mjs";

import { chooseLocale, translate } from "../dist/i18n.mjs";
import { messages } from "../dist/messages.mjs";
import * as pt from "../dist/guide/pt.mjs";
import * as en from "../dist/guide/en.mjs";
import * as es from "../dist/guide/es.mjs";
import curves from "../dist/guide/curves.mjs";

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
  await assert.rejects(getDemo(origin, () => new Response(null, { status: 503 })), { code: "httpError", status: 503 });
});

test("idioma salvo tem precedência sobre o navegador e português cobre idiomas desconhecidos", () => {
  assert.equal(chooseLocale("en", ["es-MX"]), "en");
  assert.equal(chooseLocale(null, ["de-DE", "es-419", "en-GB"]), "es");
  assert.equal(chooseLocale("xx", ["en-GB", "pt-BR"]), "en");
  assert.equal(chooseLocale(null, ["pt-PT"]), "pt-BR");
  assert.equal(chooseLocale("xx", ["fr-FR"]), "pt-BR");
  assert.equal(chooseLocale(null), "pt-BR");
});

test("textos estáticos e mensagens dinâmicas têm cobertura nos três idiomas", async () => {
  const html = await Promise.all(["index.html", "guia.html"].map((file) =>
    readFile(new URL(`../dist/${file}`, import.meta.url), "utf8")));
  const keys = html.flatMap((page) =>
    [...page.matchAll(/\bdata-(?:i18n(?:-label)?|label)="([^"]+)"/g)].map((match) => match[1]));
  const tokens = (value) => value.match(/\{\w+\}/g)?.sort() ?? [];

  for (const [locale, catalog] of Object.entries(messages)) {
    assert.deepEqual(Object.keys(catalog), Object.keys(messages["pt-BR"]), locale);
    for (const key of keys) assert.ok(catalog[key], `${locale}: ${key}`);
    for (const [key, value] of Object.entries(catalog)) {
      assert.ok(value.trim(), `${locale}: ${key}`);
      assert.deepEqual(tokens(value), tokens(messages["pt-BR"][key]), `${locale}: ${key}`);
    }
  }

  assert.equal(translate("en", "report", { rows: 12, columns: 5 }), "Result loaded · 12 samples × 5 variables");
  assert.equal(translate("es", "httpError", { status: 503 }), "Servicio no disponible (HTTP 503).");
});

test("todos os idiomas do guia preservam tópicos, parâmetros, navegação e dados sintéticos", () => {
  const anchors = (body) => [...body.matchAll(/href="([^"]+)"/g)].map((match) => match[1]).sort();
  const topics = new Set([...Object.keys(pt.chapters), ...Object.keys(pt.methods)]);
  assert.equal(Object.keys(pt.chapters).length, 10);
  assert.equal(Object.keys(pt.methods).length, 20);
  assert.deepEqual(Object.keys(curves.methods), Object.keys(pt.methods));
  for (const guide of [pt, en, es]) {
    for (const section of ["groups", "chapters", "methods", "projection", "methodNotes"]) {
      assert.deepEqual(Object.keys(guide[section]), Object.keys(pt[section]));
    }
    for (const [id, chapter] of Object.entries(guide.chapters)) {
      assert.ok(chapter.title && chapter.menu && chapter.body && guide.groups[chapter.group], id);
      assert.deepEqual(anchors(chapter.body), anchors(pt.chapters[id].body), id);
      for (const href of anchors(chapter.body)) if (href.startsWith("#")) assert.ok(topics.has(href.slice(1)), href);
    }
    assert.match(guide.chapters.modelo.body, /data-projection-example/);
    for (const [id, method] of Object.entries(guide.methods)) {
      assert.ok(method.title && method.principle && method.application && method.reading && method.caution, id);
      assert.ok(guide.groups[method.group], id);
      assert.equal(method.parameters.length, pt.methods[id].parameters.length, id);
      for (const [index, [, value]] of method.parameters.entries()) {
        if (typeof value === "number") assert.equal(value, pt.methods[id].parameters[index][1], id);
      }
    }
  }
  for (const series of [curves.bruto, curves.bipolar, ...Object.values(curves.methods)]) {
    assert.equal(series.length, 3);
    for (const row of series) {
      assert.equal(row.length, curves.x.length);
      assert.ok(row.every(Number.isFinite));
    }
  }
});

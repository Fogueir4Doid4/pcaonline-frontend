import { initializeLanguage } from "./i18n.mjs";
import * as pt from "./guide/pt.mjs";
import * as en from "./guide/en.mjs";
import * as es from "./guide/es.mjs";
import curves from "./guide/curves.mjs";
import { curveSeries, plot, projectionSeries } from "./guide/plot.mjs";

const guides = { "pt-BR": pt, en, es };
const byId = (id) => document.getElementById(id);
const article = byId("guide-article");
const index = byId("guide-index");
const topicSelect = byId("guide-topic");
const charts = new Map();
const observer = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const draw = charts.get(target);
    if (draw) draw();
  }
});
let guide, t, number, axisNumber, topic;
let projectionChoice = "perfil";

function buildIndex() {
  index.replaceChildren();
  topicSelect.replaceChildren();
  for (const [key, name] of Object.entries(guide.groups)) {
    const group = document.createElement("section");
    const heading = document.createElement("h3");
    const options = document.createElement("optgroup");
    heading.textContent = options.label = name;
    group.append(heading);
    for (const [id, content] of Object.entries({ ...guide.chapters, ...guide.methods })) {
      if (content.group !== key) continue;
      const label = content.menu ?? content.title;
      const link = document.createElement("a");
      link.href = `#${id}`;
      link.textContent = label;
      group.append(link);
      options.append(new Option(label, id));
    }
    index.append(group);
    topicSelect.append(options);
  }
}

function observePlot(canvas, label, options) {
  canvas.setAttribute("aria-label", label);
  const draw = () => plot(canvas, { ...options(), number: axisNumber });
  charts.set(canvas, draw);
  observer.observe(canvas);
  return draw;
}

function renderProjection(container) {
  const example = byId("projection-template").content.cloneNode(true);
  const picker = example.querySelector("select");
  const text = example.querySelector(".guide-projection-reading");
  const canvas = example.querySelector("canvas");
  example.querySelector("figcaption").textContent = guide.projection.title;
  example.querySelector("p").textContent = guide.projection.description;
  example.querySelector("label").textContent = guide.projection.choose;
  picker.options[0].textContent = guide.projection.profile;
  picker.options[1].textContent = guide.projection.deviation;
  picker.value = projectionChoice;
  container.replaceWith(example);

  const draw = observePlot(canvas, t("projection"), () => ({
    series: projectionSeries(projectionChoice === "perfil"),
    labels: { x: t("bandA"), y: t("bandB") },
    xRange: [0, 5],
    yRange: [0, 9],
    equalScale: true,
  }));
  const describe = () => {
    text.textContent = t(projectionChoice === "perfil" ? "exampleProfile" : "exampleDeviation");
  };
  picker.addEventListener("change", () => {
    projectionChoice = picker.value;
    describe();
    draw();
  });
  describe();
}

function renderMethod(method, id) {
  const fragment = byId("method-template").content.cloneNode(true);
  for (const element of fragment.querySelectorAll("[data-method]")) {
    element.textContent = method[element.dataset.method];
  }
  for (const element of fragment.querySelectorAll("[data-note]")) {
    element.textContent = guide.methodNotes[element.dataset.note];
  }
  for (const element of fragment.querySelectorAll("[data-label]")) {
    element.textContent = t(element.dataset.label);
  }

  fragment.querySelector(".guide-parameters").hidden = !method.parameters.length;
  const parameters = fragment.querySelector("dl");
  for (const [name, value, description] of method.parameters) {
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = `${name} · ${typeof value === "number" ? number.format(value) : value}`;
    detail.textContent = description;
    parameters.append(term, detail);
  }

  const [before, after] = fragment.querySelectorAll("canvas");
  article.append(fragment);
  const rows = id === "abs" ? curves.bipolar : curves.bruto;
  for (const [canvas, values, label, signal] of [
    [before, rows, "before", "rawSignal"],
    [after, curves.methods[id], "after", "treatedSignal"],
  ]) {
    const flat = values.flat();
    observePlot(canvas, t(label), () => ({
      series: curveSeries(curves.x, values),
      labels: { x: t("axis"), y: t(signal) },
      xRange: [curves.x[0], curves.x.at(-1)],
      yRange: [Math.min(...flat), Math.max(...flat)],
    }));
  }
}

function openTopic({ navigate = false, preserve = false } = {}) {
  const hash = location.hash.slice(1);
  const next = hash === "conteudo" && topic ? topic : hash;
  const chapter = Object.hasOwn(guide.chapters, next) ? guide.chapters[next] : undefined;
  const method = Object.hasOwn(guide.methods, next) ? guide.methods[next] : undefined;
  const content = chapter ?? method ?? guide.chapters.modelo;
  const openDetails = preserve ? [...article.querySelectorAll("details")].map(({ open }) => open) : [];
  topic = chapter || method ? next : "modelo";
  topicSelect.value = topic;
  for (const link of index.querySelectorAll("a")) {
    if (link.hash === `#${topic}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }

  observer.disconnect();
  charts.clear();
  const heading = document.createElement("h1");
  heading.textContent = content.title;
  heading.tabIndex = -1;
  article.replaceChildren(heading);
  if (method) {
    renderMethod(method, topic);
  } else {
    // Chapter markup comes exclusively from the shipped editorial catalogs.
    const body = document.createElement("template");
    body.innerHTML = content.body;
    article.append(body.content);
    const example = article.querySelector("[data-projection-example]");
    if (example) renderProjection(example);
    article.querySelectorAll("details").forEach((details, position) => {
      if (openDetails[position] !== undefined) details.open = openDetails[position];
    });
  }
  if (topic !== "leituras") {
    const footer = document.createElement("footer");
    const link = document.createElement("a");
    link.href = "#leituras";
    link.textContent = t("references");
    footer.append(link);
    article.append(footer);
  }
  document.title = `${content.title} · ${t("guide")}`;
  if (navigate && hash !== "conteudo") {
    if (document.activeElement !== topicSelect) heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

topicSelect.addEventListener("change", () => { location.hash = topicSelect.value; });
window.addEventListener("hashchange", () => {
  if (location.hash !== "#conteudo") openTopic({ navigate: true });
});
initializeLanguage((locale, translate) => {
  guide = guides[locale];
  t = translate;
  number = new Intl.NumberFormat(locale, { maximumFractionDigits: 6 });
  axisNumber = new Intl.NumberFormat(locale, { maximumSignificantDigits: 4 });
  buildIndex();
  openTopic({ preserve: true });
  topicSelect.closest("label").hidden = false;
});

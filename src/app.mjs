import { DemoError, getDemo } from "./client.mjs";
import { initializeLanguage } from "./i18n.mjs";

const byId = (id) => document.getElementById(id);
const tabs = [...document.querySelectorAll(".tabs a[href^='#']")];
const sections = tabs.map((tab) => byId(tab.hash.slice(1)));
const select = byId("sample");
const status = byId("status");
const reload = byId("reload");
let pct, number, t;
let report;
let failure;
let loading = true;

function showStage(moveFocus = false) {
  const current = sections.find((section) => "#" + section.id === location.hash) ?? byId("explorar");
  for (const [index, section] of sections.entries()) {
    section.hidden = section !== current;
    if (section === current) tabs[index].setAttribute("aria-current", "step");
    else tabs[index].removeAttribute("aria-current");
  }
  if (moveFocus && location.hash !== "#conteudo") {
    const heading = current.querySelector("h1");
    heading.tabIndex = -1;
    heading.focus();
  }
}

function renderVariance(values) {
  let accumulated = 0;
  byId("variance").replaceChildren(...values.map((value, index) => {
    accumulated += value;
    const row = document.createElement("div");
    const label = document.createElement("dt");
    const plot = document.createElement("dd");
    const meter = document.createElement("meter");
    label.textContent = `PC${index + 1} · ${pct.format(value)}`;
    meter.setAttribute("aria-label", t("meter", { pc: `PC${index + 1}` }));
    meter.value = value;
    plot.append(meter, document.createTextNode(t("accumulated", { percent: pct.format(accumulated) })));
    row.append(label, plot);
    return row;
  }));
}

function showSample() {
  const sample = report?.samples.find(({ id }) => id === select.value);
  byId("sample-result").textContent = sample
    ? `PC1 ${number.format(sample.scores[0])} · PC2 ${number.format(sample.scores[1])} · Q ${number.format(sample.q)}`
    : t("samplePrompt");
}

function renderResult() {
  if (loading) {
    status.textContent = t("loading");
  } else if (failure) {
    const detail = failure instanceof DemoError ? t(failure.code, { status: failure.status }) : "";
    status.textContent = [t("loadError"), detail].filter(Boolean).join(" ");
  } else {
    renderVariance(report.variance);
    showSample();
    status.textContent = t("report", {
      rows: number.format(report.dataset.rows),
      columns: number.format(report.dataset.columns),
    });
  }
  byId("results").hidden = loading || Boolean(failure);
}

async function load() {
  loading = true;
  reload.disabled = true;
  renderResult();
  try {
    report = await getDemo();
    select.replaceChildren(new Option(t("samplePlaceholder"), ""),
      ...report.samples.map(({ id }) => new Option(id, id)));
    failure = undefined;
  } catch (error) {
    failure = error;
  } finally {
    loading = false;
    reload.disabled = false;
    renderResult();
  }
}

select.addEventListener("change", showSample);
reload.addEventListener("click", load);
window.addEventListener("hashchange", () => showStage(true));
showStage();
initializeLanguage((locale, translate) => {
  t = translate;
  document.title = t("title");
  pct = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 });
  number = new Intl.NumberFormat(locale, { maximumFractionDigits: 4 });
  select.options[0].textContent = t("samplePlaceholder");
  renderResult();
});
load();

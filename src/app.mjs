import { getDemo } from "./client.mjs";

const byId = (id) => document.getElementById(id);
const tabs = [...document.querySelectorAll(".tabs a")];
const sections = tabs.map((tab) => byId(tab.hash.slice(1)));
const select = byId("sample");
const status = byId("status");
const reload = byId("reload");
const pct = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 2 });
const number = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 4 });
let samples = [];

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
    meter.setAttribute("aria-label", `PC${index + 1} · variância explicada`);
    meter.value = value;
    plot.append(meter, document.createTextNode(`Acumulada ${pct.format(accumulated)}`));
    row.append(label, plot);
    return row;
  }));
}

function showSample() {
  const sample = samples.find(({ id }) => id === select.value);
  byId("sample-result").textContent = sample
    ? `PC1 ${number.format(sample.scores[0])} · PC2 ${number.format(sample.scores[1])} · Q ${number.format(sample.q)}`
    : "Selecione uma amostra para inspecionar o resultado.";
}

async function load() {
  status.textContent = "Consultando a API…";
  reload.disabled = true;
  byId("results").hidden = true;
  try {
    const report = await getDemo();
    renderVariance(report.variance);
    samples = report.samples;
    select.replaceChildren(new Option("Selecione uma amostra", ""),
      ...samples.map(({ id }) => new Option(id, id)));
    showSample();
    status.textContent = `Resultado recebido · ${report.dataset.rows} amostras × ${report.dataset.columns} variáveis`;
    byId("results").hidden = false;
  } catch (error) {
    status.textContent = `Falha ao carregar o resultado. ${error.message}`;
  } finally {
    reload.disabled = false;
  }
}

select.addEventListener("change", showSample);
reload.addEventListener("click", load);
window.addEventListener("hashchange", () => showStage(true));
showStage();
load();

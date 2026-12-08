// Conduz a UI real do BioQuest (jsdom) do início ao fim:
// iniciar → erro → retry → "não sei" → completar 120 → resultados → revisão → diagnóstico.
import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8")
  .replace(/<script src="[^"]+"><\/script>/g, "");
const scripts = ["js/questions.js", "js/engine.js", "js/tests.js", "js/app.js"]
  .map((f) => fs.readFileSync(path.join(root, f), "utf8")).join("\n;\n");

const dom = new JSDOM(html, {
  url: "http://localhost/",
  runScripts: "dangerously",
  pretendToBeVisual: true,
});
const { window } = dom;
const { document } = window;
window.confirm = () => false; // nunca apaga nada durante o teste (teste 21 cobre a outra via)
window.alert = () => {};
window.scrollTo = () => {}; // jsdom não implementa scrollTo
const scriptEl = document.createElement("script");
scriptEl.textContent = scripts;
document.body.appendChild(scriptEl);

const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const out = [];
const ok = (cond, label) => out.push((cond ? "PASSOU  " : "FALHOU  ") + label);
function findQ() {
  const txt = $("q-text").textContent;
  return window.BIOQUEST_QUESTIONS.find((x) => x.question === txt);
}
function correctBtn() {
  const q = findQ();
  return document.querySelector(`[data-option-id="${q.correctId}"]`);
}
function wrongBtn() {
  const q = findQ();
  return [...document.querySelectorAll(".opt")].find((x) => x.dataset.optionId !== q.correctId);
}

await wait(150);
ok(!$("screen-home").hidden, "tela inicial visível");
ok($("btn-start") && $("btn-start").textContent.includes("Começar"), "botão Começar presente");

// 1) iniciar
$("btn-start").click();
await wait(150);
ok(!$("screen-quiz").hidden, "quiz aparece ao iniciar");
ok($("q-counter").textContent.includes("Questão 1 de 120"), "contador inicial: " + $("q-counter").textContent);
ok(document.querySelectorAll(".opt").length === 4, "4 alternativas renderizadas");
ok(!$("btn-dontknow").hidden, "botão Não sei visível");

// 2) erro → explicação, sem XP, sem avançar
wrongBtn().click();
await wait(120);
ok(!$("feedback").hidden && $("feedback").textContent.includes("Explicação"), "erro mostra explicação");
ok($("hud-xp").textContent === "0", "erro não gera XP (XP=" + $("hud-xp").textContent + ")");
ok($("q-counter").textContent.includes("Questão 1 de 120"), "erro não avança a questão");
ok(!$("btn-retry").hidden, "botão Tentar novamente aparece");
ok($("q-progress-text").textContent.includes("0/120"), "progresso segue 0/120 após erro");

// 3) retry → acerto vale 60
$("btn-retry").click();
await wait(120);
correctBtn().click();
await wait(120);
ok($("hud-xp").textContent === "60", "acerto pós-erro = +60 XP (XP=" + $("hud-xp").textContent + ")");
ok($("feedback").textContent.includes("Explicação"), "explicação aparece também no acerto");
ok(!$("btn-next").hidden, "Próxima questão aparece após acerto");
ok($("q-progress-text").textContent.includes("1/120"), "progresso 1/120 após dominar");

// 4) próxima → "Não sei" → entendi → acerto (60)
$("btn-next").click();
await wait(120);
$("btn-dontknow").click();
await wait(120);
ok(!$("btn-understood").hidden, "\"Não sei\" oferece Entendi — tentar novamente");
ok($("hud-xp").textContent === "60", "\"Não sei\" não tira nem dá XP (XP=" + $("hud-xp").textContent + ")");
$("btn-understood").click();
await wait(120);
correctBtn().click();
await wait(120);
ok($("hud-xp").textContent === "120", "acerto pós-não-sei = +60 (XP=" + $("hud-xp").textContent + ")");

// 5) completar as 118 restantes na 1ª tentativa
let guard = 0;
while ($("screen-results").hidden && guard++ < 400) {
  if (!$("btn-next").hidden) { $("btn-next").click(); await wait(20); }
  else if (!$("screen-quiz").hidden) { correctBtn().click(); await wait(20); }
  else break;
}
await wait(200);
ok(!$("screen-results").hidden, "tela de resultados ao completar");
ok($("results-grid").textContent.includes("120/120"), "resultados: 120/120 dominadas");
ok($("results-grid").textContent.includes("118"), "resultados: 118 acertos na 1ª tentativa");
ok(!$("btn-review-results").hidden, "botão de revisão visível (2 questões)");

// 6) revisão: lista as 2 que exigiram novas tentativas, sem XP duplicado
$("btn-review-results").click();
await wait(150);
ok($("q-counter").textContent.startsWith("Revisão"), "modo revisão: " + $("q-counter").textContent);
const xpBefore = $("hud-xp").textContent;
correctBtn().click();
await wait(120);
ok($("hud-xp").textContent === xpBefore, "revisão não duplica XP (" + xpBefore + " → " + $("hud-xp").textContent + ")");

// 7) persistência
const raw = window.localStorage.getItem("bioquest-progress-v1");
ok(!!raw && Object.keys(JSON.parse(raw).mastered).length === 120, "localStorage com 120 dominadas");

// 8) diagnóstico pela UI
$("screen-quiz").hidden = true; $("screen-results").hidden = true;
$("screen-home").hidden = false;
$("btn-diag-home").click();
await wait(120);
$("btn-run-tests").click();
await wait(250);
const passes = document.querySelectorAll(".badge.pass").length;
const fails = document.querySelectorAll(".badge.fail").length;
ok(passes === 28 && fails === 0, "diagnóstico na UI: " + passes + " PASSOU, " + fails + " FALHOU");
ok($("diag-summary").textContent.includes("28"), "resumo do diagnóstico visível");

console.log(out.join("\n"));
const failedCount = out.filter((l) => l.startsWith("FALHOU")).length;
console.log(`\nUI: ${out.length - failedCount}/${out.length} verificações`);
process.exit(failedCount ? 1 : 0);

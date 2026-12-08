#!/usr/bin/env node
/* Executa os testes internos do BioQuest em Node (mesmos de js/tests.js).
 * Uso: node test/run.js → exit 0 se tudo passar, 1 se algo falhar. */
"use strict";
const path = require("path");
const QUESTIONS = require(path.join(__dirname, "..", "js", "questions.js"));
const E = require(path.join(__dirname, "..", "js", "engine.js"));
const T = require(path.join(__dirname, "..", "js", "tests.js"));

const errs = E.validateBank(QUESTIONS);
if (errs.length) {
  console.error("BANCO INVÁLIDO:\n - " + errs.join("\n - "));
  process.exit(1);
}

const res = T.runAll(E, QUESTIONS, { confirmReset: () => false });
console.log("=".repeat(64));
console.log("BioQuest — testes internos");
console.log("=".repeat(64));
res.tests.forEach((t) => {
  console.log(`${t.pass ? "PASSOU" : "FALHOU"}  #${String(t.id).padStart(3, "0")}  ${t.name}`);
  console.log(`        → ${t.detail}`);
});
console.log("-".repeat(64));
console.log(`Total: ${res.total} | Aprovados: ${res.passed} | Reprovados: ${res.failed}`);
console.log(res.ok ? "RESULTADO: TODOS OS TESTES PASSARAM ✔" : "RESULTADO: FALHAS DETECTADAS ✘");
process.exit(res.ok ? 0 : 1);

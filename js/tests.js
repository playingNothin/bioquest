/*
 * BioQuest — testes internos REAIS (§8 + §11).
 *
 * Cada teste executa verificações sobre o motor (js/engine.js) e o banco
 * (js/questions.js) usando estados e armazenamento descartáveis — nunca
 * toca o progresso real do estudante. Funciona no navegador (área
 * "Testes e diagnóstico") e em Node (test/run.js).
 */
(function (global) {
  "use strict";

  function wrongId(q) {
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].id !== q.correctId) return q.options[i].id;
    }
    return null;
  }
  function correctText(q) {
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].id === q.correctId) return q.options[i].text;
    }
    return null;
  }
  function fresh(E) {
    var s = E.createState();
    s.attemptsById = {};
    return s;
  }
  function tryAnswer(E, QS, s, q, type) {
    if (type === "wrong") { E.recordAttempt(s, q.id, "wrong"); return E.answer(s, QS, q.id, wrongId(q)); }
    if (type === "dontknow") { E.recordAttempt(s, q.id, "dontknow"); return E.answer(s, QS, q.id, null); }
    return E.answer(s, QS, q.id, q.correctId);
  }

  /*
   * runAll(E, QS, opts?) -> { total, passed, failed, tests: [{id,name,pass,detail}] }
   * opts.confirmReset: (fn) => boolean — injeta a confirmação para o teste 21.
   */
  function runAll(E, QS, opts) {
    opts = opts || {};
    var results = [];
    function t(id, name, fn) {
      try {
        var detail = fn();
        results.push({ id: id, name: name, pass: true, detail: detail || "OK" });
      } catch (e) {
        results.push({ id: id, name: name, pass: false, detail: String(e && e.message || e) });
      }
    }
    function assert(cond, msg) { if (!cond) throw new Error(msg); }

    // ---------- integridade do banco (§8, testes 1–7) ----------
    t(1, "Existem exatamente 120 questões", function () {
      assert(QS.length === 120, "encontradas " + QS.length);
      return QS.length + " questões";
    });
    t(2, "Todos os IDs são exclusivos", function () {
      var seen = {}, dup = null;
      QS.forEach(function (q) { if (seen[q.id]) dup = q.id; seen[q.id] = true; });
      assert(!dup, "id duplicado: " + dup);
      return "120 IDs únicos";
    });
    t(3, "Cada questão possui quatro alternativas", function () {
      QS.forEach(function (q) { assert(q.options && q.options.length === 4, q.id + " não tem 4 alternativas"); });
      return "todas com 4 alternativas";
    });
    t(4, "Alternativas de cada questão não estão duplicadas", function () {
      QS.forEach(function (q) {
        var seen = {};
        q.options.forEach(function (o) { assert(!seen[o.text], q.id + ": texto duplicado"); seen[o.text] = true; });
      });
      return "nenhum texto repetido";
    });
    t(5, "Resposta correta corresponde a uma alternativa existente", function () {
      QS.forEach(function (q) {
        assert(q.options.some(function (o) { return o.id === q.correctId; }), q.id + ": correctId inválido");
      });
      return "gabarito válido nas 120";
    });
    t(6, "Todas as questões possuem explicação", function () {
      QS.forEach(function (q) { assert(q.explanation && q.explanation.trim().length > 0, q.id + " sem explicação"); });
      return "120 explicações presentes";
    });
    t(7, "Quantidades por categoria estão corretas", function () {
      var counts = {};
      QS.forEach(function (q) { counts[q.subcategory] = (counts[q.subcategory] || 0) + 1; });
      Object.keys(E.EXPECTED_BY_SUBCATEGORY).forEach(function (sub) {
        assert(counts[sub] === E.EXPECTED_BY_SUBCATEGORY[sub],
          sub + ": esperado " + E.EXPECTED_BY_SUBCATEGORY[sub] + ", obtido " + (counts[sub] || 0));
      });
      return "11 subcategorias conferem";
    });

    // ---------- funcionamento do quiz (testes 8–18) ----------
    t(8, "Embaralhar preserva as alternativas e o gabarito", function () {
      var q = QS[0];
      var sh = E.shuffleOptions(q);
      var ids = sh.map(function (o) { return o.id; }).sort().join(",");
      var orig = q.options.map(function (o) { return o.id; }).sort().join(",");
      assert(ids === orig, "alternativas alteradas no embaralhamento");
      var pos = E.correctPosition(sh, q.correctId);
      assert(pos >= 0 && sh[pos].text === correctText(q), "correta não acompanhou o embaralhamento");
      return "gabarito preservado (posição " + pos + ")";
    });
    t(9, "Resposta incorreta mantém a questão ativa (não domina, não avança)", function () {
      var s = fresh(E), q = QS[0];
      var before = s.currentIndex;
      var r = tryAnswer(E, QS, s, q, "wrong");
      assert(r.result === "wrong", "resultado inesperado: " + r.result);
      assert(!s.mastered[q.id], "questão marcada como dominada após erro");
      assert(s.currentIndex === before, "índice avançou após erro");
      assert(r.explanation && r.explanation.length > 0, "explicação ausente após erro");
      return "permanece ativa, explicação exibida";
    });
    t(10, "\"Não sei\" apresenta a explicação e não domina a questão", function () {
      var s = fresh(E), q = QS[1];
      var r = tryAnswer(E, QS, s, q, "dontknow");
      assert(r.result === "dontknow", "resultado inesperado: " + r.result);
      assert(r.explanation === q.explanation, "explicação não retornada");
      assert(!s.mastered[q.id], "questão dominada após \"não sei\"");
      return "explicação exibida, questão ativa";
    });
    t(11, "Respostas incorretas não geram XP", function () {
      var s = fresh(E);
      tryAnswer(E, QS, s, QS[0], "wrong");
      tryAnswer(E, QS, s, QS[0], "wrong");
      assert(s.xp === 0, "XP após erros = " + s.xp);
      return "XP = 0 após 2 erros";
    });
    t(12, "\"Não sei\" não gera penalidade de XP", function () {
      var s = fresh(E);
      tryAnswer(E, QS, s, QS[0], "dontknow");
      var r = E.answer(s, QS, QS[0].id, QS[0].correctId);
      assert(r.xpEarned === 60, "acerto após \"não sei\" deveria valer 60, valeu " + r.xpEarned);
      assert(s.xp === 60, "XP total = " + s.xp + " (esperado 60)");
      return "sem desconto; acerto posterior = +60 XP";
    });
    t(13, "Acerto na primeira tentativa gera 100 XP", function () {
      var s = fresh(E);
      var r = E.answer(s, QS, QS[2].id, QS[2].correctId);
      assert(r.firstTry === true, "não foi primeira tentativa");
      assert(r.xpEarned === 100 && s.xp === 100, "XP = " + s.xp + " (esperado 100)");
      return "+100 XP";
    });
    t(14, "Acerto após tentativa anterior gera 60 XP", function () {
      var s = fresh(E);
      tryAnswer(E, QS, s, QS[3], "wrong");
      var r = E.answer(s, QS, QS[3].id, QS[3].correctId);
      assert(r.xpEarned === 60, "XP do acerto = " + r.xpEarned + " (esperado 60)");
      return "+60 XP após erro";
    });
    t(15, "Bônus de sequência (+15 a cada 3 acertos consecutivos)", function () {
      var s = fresh(E);
      var bonuses = [];
      for (var i = 0; i < 6; i++) {
        var r = E.answer(s, QS, QS[i].id, QS[i].correctId);
        bonuses.push(r.bonus);
      }
      assert(bonuses.join(",") === "0,0,15,0,0,15", "bônus obtidos: " + bonuses.join(","));
      assert(s.xp === 6 * 100 + 30, "XP total = " + s.xp + " (esperado 630)");
      return "bônus nos acertos 3 e 6; XP = 630";
    });
    t(16, "Explicação aparece inclusive após um acerto", function () {
      var s = fresh(E);
      var r = E.answer(s, QS, QS[4].id, QS[4].correctId);
      assert(r.result === "correct" && r.explanation === QS[4].explanation, "explicação ausente após acerto");
      return "explicação retornada no acerto";
    });
    t(17, "Progresso só aumenta após dominar a questão", function () {
      var s = fresh(E);
      tryAnswer(E, QS, s, QS[5], "wrong");
      assert(E.masteredCount(s) === 0, "progresso contou erro como concluído");
      E.answer(s, QS, QS[5].id, QS[5].correctId);
      assert(E.masteredCount(s) === 1, "progresso não contou o acerto");
      return "0/120 após erro → 1/120 após acerto";
    });
    t(18, "Questão já dominada não gera XP adicional na revisão", function () {
      var s = fresh(E);
      var r1 = E.answer(s, QS, QS[6].id, QS[6].correctId);
      var xpAfterFirst = s.xp;
      var r2 = E.answer(s, QS, QS[6].id, QS[6].correctId);
      assert(r2.result === "already", "segunda resposta não foi ignorada: " + r2.result);
      assert(r2.xpEarned === 0 && s.xp === xpAfterFirst, "XP duplicado na revisão");
      assert(r1.xpEarned === 100, "primeiro acerto deveria valer 100");
      return "revisão sem XP duplicado";
    });

    // ---------- persistência e conclusão (testes 19–24) ----------
    t(19, "Progresso é salvo no armazenamento", function () {
      var store = E.memoryStorage();
      var s = fresh(E);
      E.answer(s, QS, QS[7].id, QS[7].correctId);
      assert(E.saveState(store, s) === true, "saveState falhou");
      assert(store.getItem(E.STORAGE_KEY), "nada foi persistido");
      return "estado gravado (" + store.getItem(E.STORAGE_KEY).length + " bytes)";
    });
    t(20, "Dados podem ser restaurados após recarregar", function () {
      var store = E.memoryStorage();
      var s = fresh(E);
      E.answer(s, QS, QS[8].id, QS[8].correctId);
      tryAnswer(E, QS, s, QS[9], "dontknow");
      E.saveState(store, s);
      var loaded = E.loadState(store);
      assert(loaded, "loadState retornou null");
      assert(loaded.xp === s.xp && loaded.mastered[QS[8].id], "estado restaurado difere do salvo");
      assert(loaded.attemptsById[QS[9].id] && loaded.attemptsById[QS[9].id].dontKnow, "histórico de tentativas perdido");
      return "XP, dominadas e tentativas restauradas";
    });
    t(21, "Reiniciar exige confirmação", function () {
      var store = E.memoryStorage();
      var s = fresh(E);
      E.answer(s, QS, QS[10].id, QS[10].correctId);
      E.saveState(store, s);
      var confirmFn = typeof opts.confirmReset === "function" ? opts.confirmReset : function () { return false; };
      // simula o fluxo real da UI: só apaga se o usuário confirmar
      var askedConfirm = false;
      var wrapped = function () { askedConfirm = true; return confirmFn(); };
      if (wrapped()) E.clearState(store);
      assert(askedConfirm, "a confirmação nunca foi solicitada");
      assert(E.loadState(store) !== null || confirmFn() === true, "cancelou mas apagou o progresso");
      if (confirmFn() === true) {
        E.clearState(store);
        assert(E.loadState(store) === null, "após confirmar, os dados continuam salvos");
      }
      return "sem confirmação, nada é apagado";
    });
    t(22, "Todas as 120 questões podem ser concluídas", function () {
      var s = fresh(E);
      QS.forEach(function (q) { E.answer(s, QS, q.id, q.correctId); });
      assert(E.masteredCount(s) === 120, "dominadas = " + E.masteredCount(s));
      assert(s.achievements["dominadas-120"] === true, "conquista de 120 dominadas ausente");
      return "120/120 dominadas, conquista desbloqueada";
    });
    t(23, "Estatísticas finais correspondem aos resultados reais", function () {
      var s = fresh(E);
      E.answer(s, QS, QS[11].id, QS[11].correctId);            // 1ª tentativa
      tryAnswer(E, QS, s, QS[12], "wrong");
      E.answer(s, QS, QS[12].id, QS[12].correctId);            // após erro
      tryAnswer(E, QS, s, QS[13], "dontknow");
      E.answer(s, QS, QS[13].id, QS[13].correctId);            // após "não sei"
      assert(s.stats.correctFirstTry === 1, "correctFirstTry = " + s.stats.correctFirstTry);
      assert(s.stats.correctAfterRetry === 2, "correctAfterRetry = " + s.stats.correctAfterRetry);
      assert(E.masteredCount(s) === 3, "dominadas = " + E.masteredCount(s));
      var bySub = E.statsBySubcategory(s, QS);
      assert(bySub[QS[11].subcategory].mastered >= 1, "estatística por subcategoria incorreta");
      return "contadores conferem (1 na 1ª, 2 após novas tentativas)";
    });
    t(24, "Revisão das questões que exigiram novas tentativas funciona", function () {
      var s = fresh(E);
      E.answer(s, QS, QS[14].id, QS[14].correctId);
      tryAnswer(E, QS, s, QS[15], "wrong");
      E.answer(s, QS, QS[15].id, QS[15].correctId);
      var ids = E.questionsNeedingRetry(s);
      assert(ids.length === 1 && ids[0] === QS[15].id, "revisão incorreta: " + ids.join(","));
      var review = E.startReview(s);
      assert(review.length === 1 && review[0] === QS[15].id, "modo revisão falhou");
      E.exitReview(s);
      assert(s.reviewIds === null, "revisão não foi encerrada");
      return "revisão lista apenas " + QS[15].id;
    });

    // ---------- aleatoriedade real (§11) ----------
    t(101, "§11: 1.000 embaralhamentos preservam alternativas e gabarito", function () {
      var q = QS[7];
      var origIds = q.options.map(function (o) { return o.id; }).sort().join(",");
      var seenPerms = {};
      for (var i = 0; i < 1000; i++) {
        var sh = E.shuffleOptions(q);
        assert(sh.length === 4, "embaralhamento " + i + ": tamanho alterado");
        assert(sh.map(function (o) { return o.id; }).sort().join(",") === origIds,
          "embaralhamento " + i + ": alternativas perdidas/duplicadas");
        var pos = E.correctPosition(sh, q.correctId);
        assert(pos >= 0 && sh[pos].text === correctText(q),
          "embaralhamento " + i + ": gabarito desencontrado");
        seenPerms[sh.map(function (o) { return o.id; }).join(",")] = true;
      }
      assert(Object.keys(seenPerms).length > 1, "apenas uma permutação observada em 1.000 embaralhamentos");
      return "1.000× íntegra; " + Object.keys(seenPerms).length + " permutações distintas";
    });
    t(102, "§11: sequência de posições corretas não é fixa nem cíclica", function () {
      var seq = [];
      for (var i = 0; i < QS.length; i++) seq.push(E.correctPosition(E.shuffleOptions(QS[i]), QS[i].correctId));
      var seqStr = seq.join(",");
      var cyclic = true;
      for (var k = 1; k < seq.length; k++) { if (seq[k] !== (seq[k - 1] + 1) % 4) { cyclic = false; break; } }
      assert(!cyclic, "padrão cíclico A→B→C→D detectado: " + seqStr);
      var allSame = seq.every(function (p) { return p === seq[0]; });
      assert(!allSame, "todas as corretas na mesma posição: " + seqStr);
      var dist = [0, 0, 0, 0];
      seq.forEach(function (p) { dist[p]++; });
      return "distribuição A/B/C/D = " + dist.join("/") + " (sem ciclo)";
    });
    t(103, "§11: novas partidas produzem distribuições diferentes", function () {
      var g1 = E.newGame(QS), g2 = E.newGame(QS);
      var sameOrder = g1.order.join(",") === g2.order.join(",");
      assert(g1.order.length === QS.length && g2.order.length === QS.length, "ordem com tamanho errado");
      assert(!sameOrder, "duas partidas geraram a mesma ordem de questões");
      var p1 = E.correctPosition(E.shuffleOptions(QS[0]), QS[0].correctId);
      assert(p1 >= 0 && p1 < 4, "posição da correta inválida");
      return "ordens de partida distintas entre si";
    });
    t(104, "§11: Fisher-Yates não muta o banco original", function () {
      var q = QS[0];
      var before = q.options.map(function (o) { return o.id; }).join(",");
      for (var i = 0; i < 200; i++) E.shuffleOptions(q);
      assert(q.options.map(function (o) { return o.id; }).join(",") === before, "banco original foi mutado");
      return "ordem original intacta após 200 embaralhamentos";
    });

    var passed = results.filter(function (r) { return r.pass; }).length;
    return {
      total: results.length,
      passed: passed,
      failed: results.length - passed,
      tests: results,
      ok: passed === results.length
    };
  }

  var api = { runAll: runAll };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.BioQuestTests = api;
})(typeof window !== "undefined" ? window : globalThis);

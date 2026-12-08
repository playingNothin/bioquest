/*
 * BioQuest — camada de interface (DOM). Toda a lógica fica em engine.js;
 * este arquivo só renderiza o estado e traduz cliques em chamadas ao motor.
 */
(function () {
  "use strict";
  var E = window.BioQuestEngine;
  var QS = window.BIOQUEST_QUESTIONS;
  var storage = E.defaultStorage();

  var $ = function (id) { return document.getElementById(id); };
  var screens = ["home", "quiz", "results", "diag"];
  var LETTERS = ["A", "B", "C", "D"];

  var state = E.loadState(storage);
  var hasSaved = !!state && E.masteredCount(state) > 0;
  var currentOpts = null;   // alternativas embaralhadas da questão atual
  var mode = "normal";      // "normal" | "review"
  var busy = false;         // trava contra cliques duplicados

  // Integridade na inicialização (§8): se o banco estiver inválido, avisa.
  var bankErrors = E.validateBank(QS);
  if (bankErrors.length) {
    console.warn("[BioQuest] Problemas no banco de questões:", bankErrors);
  }

  function save() { E.saveState(storage, state); }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function show(screen) {
    screens.forEach(function (s) { $("screen-" + s).hidden = s !== screen; });
    $("hud").hidden = screen !== "quiz";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.hidden = true; }, 3200);
  }

  function celebrate(big) {
    var box = $("confetti");
    box.innerHTML = "";
    var colors = ["#37d67a", "#ffd23e", "#1da066", "#39c2d7", "#ff8fab"];
    var n = big ? 90 : 36;
    for (var i = 0; i < n; i++) {
      var p = document.createElement("i");
      p.style.left = (Math.random() * 100) + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (1.4 + Math.random() * 1.8) + "s";
      p.style.animationDelay = (Math.random() * 0.35) + "s";
      box.appendChild(p);
    }
    setTimeout(function () { box.innerHTML = ""; }, 3800);
  }

  // ------------------------- HUD / progresso -------------------------
  function refreshHud() {
    if (!state) return;
    $("hud-xp").textContent = state.xp;
    $("hud-level").textContent = E.levelForXp(state.xp);
    $("hud-streak").textContent = state.streak;
    $("q-xp").textContent = "⭐ " + state.xp + " XP";
    var mastered = E.masteredCount(state);
    $("q-progress-text").textContent = "Dominadas: " + mastered + "/" + QS.length;
    $("progress-fill").style.width = (mastered / QS.length * 100) + "%";
    $("progress-bar").setAttribute("aria-valuenow", mastered);
  }

  // ------------------------- conquistas -------------------------
  var ACH_DEFS = [];
  E.MILESTONES.forEach(function (m) {
    ACH_DEFS.push({ key: "dominadas-" + m, icon: "🏅", label: m + " questões dominadas" });
  });
  E.CONTENT_BLOCKS.forEach(function (b) {
    ACH_DEFS.push({ key: "bloco-" + b.id, icon: "📚", label: "Bloco: " + b.label });
  });

  function renderAchievements() {
    var grid = $("achievements-grid");
    grid.innerHTML = ACH_DEFS.map(function (a) {
      var u = state && state.achievements[a.key];
      return '<div class="ach' + (u ? " unlocked" : "") + '">' +
        '<span class="ach-icon">' + (u ? a.icon : "🔒") + "</span>" +
        "<strong>" + esc(a.label) + "</strong>" +
        (u ? "Desbloqueada!" : "Ainda não") + "</div>";
    }).join("");
  }

  // ------------------------- tela inicial -------------------------
  function renderHome() {
    var mastered = state ? E.masteredCount(state) : 0;
    var xp = state ? state.xp : 0;
    var retryCount = state ? E.questionsNeedingRetry(state).length : 0;
    $("home-stats").innerHTML =
      '<div class="stat-chip"><strong>' + QS.length + '</strong><span>questões</span></div>' +
      '<div class="stat-chip"><strong>' + mastered + "/" + QS.length + '</strong><span>dominadas</span></div>' +
      '<div class="stat-chip"><strong>' + xp + " XP</strong><span>experiência</span></div>" +
      '<div class="stat-chip"><strong>Nível ' + E.levelForXp(xp) + "</strong><span>" + esc(E.levelNameForXp(xp)) + "</span></div>";
    $("btn-continue").hidden = !hasSaved;
    $("btn-start").textContent = hasSaved ? "↺ Recomeçar do zero" : "▶ Começar simulado";
    var rb = $("btn-review-home");
    rb.hidden = retryCount === 0;
    rb.textContent = "🔁 Revisar questões (" + retryCount + ")";
    $("btn-restart-home").hidden = !hasSaved;
    renderAchievements();
  }

  // ------------------------- partida -------------------------
  function startNewGame() {
    state = E.newGame(QS);
    save();
    hasSaved = true;
    mode = "normal";
    show("quiz");
    renderQuestion();
    toast("Boa sorte! Errar também ensina. 🍀");
  }

  function continueGame() {
    if (!state) { startNewGame(); return; }
    mode = "normal";
    show("quiz");
    renderQuestion();
  }

  function currentQuestionId() {
    if (mode === "review") return state.reviewIds[state.reviewIndex];
    return state.order[state.currentIndex];
  }

  function renderQuestion() {
    refreshHud();
    var qid = currentQuestionId();
    if (!qid) { finishGame(); return; }
    var q = E.questionById(QS, qid);
    currentOpts = E.shuffleOptions(q); // Fisher-Yates (§11) — ordem nova a cada exibição

    var mastered = E.masteredCount(state);
    if (mode === "review") {
      $("q-counter").textContent = "Revisão · " + (state.reviewIndex + 1) + " de " + state.reviewIds.length;
    } else {
      $("q-counter").textContent = "Questão " + (state.currentIndex + 1) + " de " + QS.length +
        (state.mastered[qid] ? " · já dominada ✓" : "");
    }
    $("q-progress-text").textContent = "Dominadas: " + mastered + "/" + QS.length;
    $("q-category").textContent = q.category;
    $("q-subcategory").textContent = q.subcategory;
    $("q-text").textContent = q.question;

    var box = $("options");
    box.innerHTML = "";
    currentOpts.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.dataset.optionId = opt.id;
      b.innerHTML = '<span class="opt-letter">' + LETTERS[i] + '</span><span>' + esc(opt.text) + "</span>";
      b.addEventListener("click", function () { choose(opt.id); });
      box.appendChild(b);
    });

    $("btn-dontknow").hidden = false;
    $("btn-dontknow").disabled = false;
    $("btn-next").hidden = true;
    $("btn-retry").hidden = true;
    $("btn-understood").hidden = true;
    var fb = $("feedback");
    fb.hidden = true;
    fb.className = "feedback";
    fb.innerHTML = "";
    busy = false;
    var first = box.querySelector(".opt");
    if (first) first.focus({ preventScroll: true });
  }

  function markOptions(chosenId, reveal) {
    var opts = $("options").children;
    for (var i = 0; i < opts.length; i++) {
      var el = opts[i];
      el.disabled = true;
      var isCorrect = el.dataset.optionId === reveal.correctId;
      var isChosen = chosenId !== null && el.dataset.optionId === chosenId;
      if (isCorrect) el.classList.add("correct");
      else if (isChosen) el.classList.add("wrong");
      else el.classList.add("dim");
    }
  }

  function showFeedback(kind, title, bodyHtml) {
    var fb = $("feedback");
    fb.className = "feedback " + kind;
    fb.innerHTML = '<span class="fb-title">' + esc(title) + "</span>" + bodyHtml;
    fb.hidden = false;
  }

  function correctTextOf(q) {
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].id === q.correctId) return q.options[i].text;
    }
    return "";
  }

  function choose(chosenId) {
    if (busy || !state) return;
    var q = E.questionById(QS, currentQuestionId());
    if (!q) return;
    busy = true;

    var isDontKnow = chosenId === null;
    if (isDontKnow) E.recordAttempt(state, q.id, "dontknow");
    var r = E.answer(state, QS, q.id, chosenId);
    save();
    markOptions(isDontKnow ? null : chosenId, r);

    $("btn-dontknow").hidden = true;
    var already = state.mastered[q.id] && r.result !== "correct";

    if (r.result === "correct") {
      var bonusTxt = r.bonus ? ' + bônus de sequência <span class="fb-xp">+' + r.bonus + " XP 🔥</span>" : "";
      showFeedback("good",
        r.firstTry ? "🎉 Excelente! Você acertou de primeira!" : "👏 Muito bem! Você acertou!",
        '<p>Você ganhou <span class="fb-xp">+' + r.xpEarned + " XP</span>" + bonusTxt +
        " · Nível " + r.level + " (" + esc(r.levelName) + ")</p>" +
        "<p><strong>Explicação:</strong> " + esc(r.explanation) + "</p>");
      $("btn-next").hidden = false;
      $("btn-next").textContent = isLast() ? "Ver meu resultado 🏆" : "Próxima questão →";
      if (r.unlocked.length) {
        setTimeout(function () { toast("🏆 Nova conquista: " + r.unlocked.map(achLabel).join(", ")); }, 60);
      }
      celebrate(r.unlocked.length > 0 || E.masteredCount(state) >= QS.length);
    } else if (r.result === "wrong") {
      E.recordAttempt(state, q.id, "wrong");
      save();
      showFeedback("info", "Quase lá — sem perder pontos! 🙂",
        "<p>A resposta correta é: <strong>" + esc(correctTextOf(q)) + "</strong></p>" +
        "<p><strong>Explicação:</strong> " + esc(r.explanation) + "</p>" +
        "<p>Leia com calma e tente novamente. Errar faz parte do aprendizado.</p>");
      $("btn-retry").hidden = false;
    } else if (r.result === "dontknow") {
      showFeedback("neutral", "Tudo bem saber que ainda não sabe! 🤔",
        "<p>A resposta correta é: <strong>" + esc(correctTextOf(q)) + "</strong></p>" +
        "<p><strong>Explicação:</strong> " + esc(r.explanation) + "</p>" +
        "<p>Agora tente responder por conta própria — isso fixa o aprendizado.</p>");
      $("btn-understood").hidden = false;
    } else {
      showFeedback("info", "Questão já dominada ✓",
        "<p><strong>Explicação:</strong> " + esc(r.explanation) + "</p>");
      if (already) $("btn-next").hidden = false;
    }
    refreshHud();
    save();
  }

  function achLabel(key) {
    for (var i = 0; i < ACH_DEFS.length; i++) if (ACH_DEFS[i].key === key) return ACH_DEFS[i].label;
    return key;
  }

  function isLast() {
    if (mode === "review") return state.reviewIndex >= state.reviewIds.length - 1;
    return state.currentIndex >= state.order.length - 1 || E.masteredCount(state) >= QS.length;
  }

  function nextStep() {
    if (mode === "review") {
      state.reviewIndex++;
      if (state.reviewIndex >= state.reviewIds.length) { E.exitReview(state); save(); showResults(); return; }
    } else {
      E.advance(state, state.order.length);
      if (state.finished || E.masteredCount(state) >= QS.length) {
        save();
        showResults();
        return;
      }
    }
    save();
    refreshHud();
    renderQuestion();
  }

  function retryQuestion() {
    // mesma questão continua ativa; só limpa o feedback e reembaralha
    renderQuestion();
  }

  // ------------------------- resultados -------------------------
  function finishGame() {
    if (mode === "review") { E.exitReview(state); }
    save();
    showResults();
  }

  function showResults() {
    refreshHud();
    var mastered = E.masteredCount(state);
    var retryCount = E.questionsNeedingRetry(state).length;
    var firstTry = state.stats.correctFirstTry;
    var pct = Math.round(firstTry / QS.length * 100);
    var msg;
    if (mastered >= QS.length && pct >= 70) msg = "Desempenho fantástico! Você dominou todos os conteúdos com muita segurança. Continue revisando para fixar ainda mais! 🚀";
    else if (mastered >= QS.length) msg = "Parabéns! Você dominou todas as " + QS.length + " questões. Rever as explicações das questões mais difíceis vai deixar o aprendizado ainda mais sólido. 💪";
    else if (mastered >= 40) msg = "Ótimo esforço! Você já domina boa parte do conteúdo. Continue de onde parou para completar o desafio. 🌱";
    else msg = "Muito bem por ter começado! Cada explicação que você leu já foi um passo de aprendizado. Continue no seu ritmo — sem pressa e sem penalidades. 🌿";

    $("results-message").textContent = msg;

    var achCount = Object.keys(state.achievements).length;
    $("results-grid").innerHTML =
      '<div class="stat-chip"><strong>' + mastered + "/" + QS.length + '</strong><span>dominadas</span></div>' +
      '<div class="stat-chip"><strong>' + state.xp + " XP</strong><span>XP total</span></div>" +
      '<div class="stat-chip"><strong>Nível ' + E.levelForXp(state.xp) + '</strong><span>' + esc(E.levelNameForXp(state.xp)) + "</span></div>" +
      '<div class="stat-chip"><strong>' + firstTry + "</strong><span>acertos na 1ª tentativa</span></div>" +
      '<div class="stat-chip"><strong>' + retryCount + "</strong><span>exigiram novas tentativas</span></div>" +
      '<div class="stat-chip"><strong>' + achCount + "</strong><span>conquistas</span></div>";

    var byCat = E.statsByCategory(state, QS);
    $("results-categories").innerHTML = Object.keys(byCat).sort().map(function (c) {
      var s = byCat[c];
      var p = s.total ? Math.round(s.mastered / s.total * 100) : 0;
      return '<div class="cat-row"><span class="cat-name">' + esc(c) + "</span>" +
        '<span class="cat-bar"><span class="cat-fill" style="display:block;width:' + p + '%"></span></span>' +
        '<span class="cat-nums">' + s.mastered + "/" + s.total + " (" + p + "%)</span></div>";
    }).join("");

    $("btn-review-results").hidden = retryCount === 0;
    show("results");
  }

  function startReview() {
    if (!state) return;
    var ids = E.startReview(state);
    if (!ids.length) { toast("Nenhuma questão para revisar. Bom trabalho! 🎉"); return; }
    save();
    mode = "review";
    show("quiz");
    renderQuestion();
    toast("Revisão: " + ids.length + " questão(s) que exigiram novas tentativas 🔁");
  }

  // ------------------------- diagnóstico -------------------------
  function runDiagnostics() {
    var res = window.BioQuestTests.runAll(E, QS, {
      confirmReset: function () { return confirm("Teste 21: simular confirmação? (Cancelar = não apaga nada)"); }
    });
    var sum = $("diag-summary");
    sum.hidden = false;
    sum.className = "diag-summary " + (res.ok ? "ok" : "bad");
    sum.innerHTML = "Total de testes: <strong>" + res.total + "</strong> · " +
      "Aprovados: <strong>" + res.passed + "</strong> · Reprovados: <strong>" + res.failed + "</strong><br>" +
      (res.ok ? "✅ Todos os testes passaram. O BioQuest está funcionando corretamente."
              : "⚠️ Alguns testes falharam — veja os detalhes abaixo.");
    $("diag-results").innerHTML = res.tests.map(function (t) {
      return "<li><span class=\"badge " + (t.pass ? "pass" : "fail") + "\">" + (t.pass ? "PASSOU" : "FALHOU") + "</span>" +
        "<span><strong>#" + t.id + " — " + esc(t.name) + "</strong><br><span class=\"diag-detail\">" + esc(t.detail) + "</span></span></li>";
    }).join("");
  }

  // ------------------------- eventos -------------------------
  $("btn-start").addEventListener("click", function () {
    if (hasSaved && !confirm("Começar uma nova partida apaga o progresso atual. Deseja recomeçar do zero?")) return;
    startNewGame();
  });
  $("btn-continue").addEventListener("click", continueGame);
  $("btn-review-home").addEventListener("click", startReview);
  $("btn-review-results").addEventListener("click", startReview);
  $("btn-restart-home").addEventListener("click", function () {
    if (!confirm("Reiniciar o simulado apaga XP, conquistas e questões dominadas. Tem certeza?")) return;
    E.clearState(storage);
    state = null;
    hasSaved = false;
    renderHome();
    show("home");
    toast("Progresso reiniciado. Bom recomeço! 🌱");
  });
  $("btn-dontknow").addEventListener("click", function () { choose(null); });
  $("btn-next").addEventListener("click", nextStep);
  $("btn-retry").addEventListener("click", retryQuestion);
  $("btn-understood").addEventListener("click", retryQuestion);
  $("btn-quit").addEventListener("click", function () {
    if (mode === "review") E.exitReview(state);
    save();
    renderHome();
    show("home");
  });
  $("btn-home-hud").addEventListener("click", function () { save(); renderHome(); show("home"); });
  $("btn-home-results").addEventListener("click", function () { renderHome(); show("home"); });
  $("btn-again").addEventListener("click", function () {
    if (!confirm("Jogar novamente apaga o progresso atual e embaralha tudo de novo. Continuar?")) return;
    startNewGame();
  });
  $("btn-diag-home").addEventListener("click", function () { show("diag"); });
  $("btn-diag-back").addEventListener("click", function () { renderHome(); show("home"); });
  $("btn-run-tests").addEventListener("click", runDiagnostics);

  // teclado: 1–4 respondem, Enter avança
  document.addEventListener("keydown", function (e) {
    if ($("screen-quiz").hidden) return;
    if (["1", "2", "3", "4"].indexOf(e.key) !== -1) {
      var idx = Number(e.key) - 1;
      var opts = $("options").children;
      if (opts[idx] && !opts[idx].disabled) choose(opts[idx].dataset.optionId);
    } else if (e.key === "Enter" && !$("btn-next").hidden) {
      nextStep();
    } else if (e.key === "Enter" && !$("btn-retry").hidden) {
      retryQuestion();
    } else if (e.key === "Enter" && !$("btn-understood").hidden) {
      retryQuestion();
    }
  });

  // ------------------------- início -------------------------
  if (state && state.finished && E.masteredCount(state) >= QS.length) {
    // partida concluída anteriormente: mantém tela inicial com estatísticas
    hasSaved = true;
  }
  renderHome();
  show("home");
  if (bankErrors.length) {
    toast("⚠️ Detectados " + bankErrors.length + " problema(s) no banco de questões. Veja o console (F12).");
  }

  // Offline/PWA: registra o service worker (cache do app shell).
  // Em file:// ou contextos sem suporte, falha silenciosa — o jogo continua.
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* offline opcional */ });
    });
  }
})();

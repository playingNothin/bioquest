/*
 * BioQuest — motor do quiz (lógica pura, sem DOM).
 *
 * §11 (aleatoriedade real): Fisher-Yates sobre cópias com rng injetável
 * (Math.random por padrão). Nada de sequências fixas de letras, ciclos ou
 * distribuição forçada — cada partida embaralha questões e alternativas
 * de forma independente.
 *
 * XP: acerto na 1ª tentativa = 100; acerto após erro/"não sei" = 60;
 * bônus de +15 a cada 3 acertos consecutivos. Erro ou "não sei" nunca
 * descontam XP; a questão só é dominada após um acerto.
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "bioquest-progress-v1";
  var XP_FIRST = 100;
  var XP_RETRY = 60;
  var XP_STREAK_BONUS = 15;
  var STREAK_STEP = 3;

  // ------------------------- constantes de conteúdo -------------------------
  var EXPECTED_BY_SUBCATEGORY = {
    "Organização celular": 18,
    "Ciclo celular": 13,
    "Divisão celular": 24,
    "Respiração celular": 9,
    "Fermentação": 7,
    "Fotossíntese": 8,
    "Quimiossíntese": 4,
    "Embriologia": 13,
    "Métodos contraceptivos": 7,
    "ISTs": 6,
    "Tecidos": 11
  };
  var CONTENT_BLOCKS = [
    { id: "nucleo", label: "Núcleo", subcategories: ["Organização celular"] },
    { id: "interfase", label: "Interfase", subcategories: ["Ciclo celular"] },
    { id: "divisao", label: "Mitose e meiose", subcategories: ["Divisão celular"] },
    { id: "metabolismo", label: "Metabolismo energético", subcategories: ["Respiração celular", "Fermentação", "Fotossíntese", "Quimiossíntese"] },
    { id: "embriologia", label: "Embriologia, contracepção e ISTs", subcategories: ["Embriologia", "Métodos contraceptivos", "ISTs"] },
    { id: "histologia", label: "Histologia", subcategories: ["Tecidos"] }
  ];
  var MILESTONES = [5, 15, 30, 45, 60, 90, 120];
  var LEVEL_THRESHOLDS = [0, 300, 800, 1500, 2500, 4000];
  var LEVEL_NAMES = ["Iniciante", "Explorador", "Pesquisador", "Cientista", "Mestre", "Lenda da Biologia"];

  // ------------------------- embaralhamento (§11) -------------------------
  function fisherYates(arr, rng) {
    var rand = typeof rng === "function" ? rng : Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function shuffleOptions(question, rng) {
    return fisherYates(question.options, rng);
  }

  function correctPosition(shuffled, correctId) {
    for (var i = 0; i < shuffled.length; i++) {
      if (shuffled[i].id === correctId) return i;
    }
    return -1;
  }

  // ------------------------- nível -------------------------
  function levelForXp(xp) {
    var lvl = 1;
    for (var i = 0; i < LEVEL_THRESHOLDS.length; i++) {
      if (xp >= LEVEL_THRESHOLDS[i]) lvl = i + 1;
    }
    return lvl;
  }
  function levelNameForXp(xp) {
    return LEVEL_NAMES[levelForXp(xp) - 1];
  }
  function xpToNextLevel(xp) {
    for (var i = 0; i < LEVEL_THRESHOLDS.length; i++) {
      if (xp < LEVEL_THRESHOLDS[i]) return LEVEL_THRESHOLDS[i] - xp;
    }
    return 0;
  }

  // ------------------------- estado -------------------------
  function createState() {
    return {
      version: 1,
      order: [],            // ids das questões na ordem da partida
      currentIndex: 0,
      mastered: {},         // id -> { xp, firstTry, attempts, usedDontKnow }
      attemptsById: {},     // id -> { count, dontKnow } (tentativas anteriores, incl. erro/"não sei")
      xp: 0,
      streak: 0,
      bestStreak: 0,
      achievements: {},     // chave -> true
      stats: { totalAttempts: 0, correctFirstTry: 0, correctAfterRetry: 0, dontKnowCount: 0, wrongCount: 0 },
      finished: false,
      reviewIds: null,      // modo revisão (null = partida normal)
      reviewIndex: 0
    };
  }

  function newGame(questions, rng) {
    var s = createState();
    s.order = fisherYates(questions.map(function (q) { return q.id; }), rng);
    return s;
  }

  function questionById(questions, id) {
    for (var i = 0; i < questions.length; i++) {
      if (questions[i].id === id) return questions[i];
    }
    return null;
  }

  function masteredCount(state) { return Object.keys(state.mastered).length; }

  function checkAchievements(state, questions) {
    var unlocked = [];
    var n = masteredCount(state);
    MILESTONES.forEach(function (m) {
      var key = "dominadas-" + m;
      if (n >= m && !state.achievements[key]) { state.achievements[key] = true; unlocked.push(key); }
    });
    CONTENT_BLOCKS.forEach(function (b) {
      var key = "bloco-" + b.id;
      if (state.achievements[key]) return;
      var total = 0, done = 0;
      questions.forEach(function (q) {
        if (b.subcategories.indexOf(q.subcategory) !== -1) {
          total++;
          if (state.mastered[q.id]) done++;
        }
      });
      if (total > 0 && done >= total) { state.achievements[key] = true; unlocked.push(key); }
    });
    return unlocked;
  }

  // ------------------------- núcleo da mecânica -------------------------
  /*
   * answer(state, questions, questionId, chosenId | null)
   *   chosenId null = "Não sei".
   * Retorna { result: "correct"|"wrong"|"dontknow"|"already",
   *           xpEarned, bonus, explanation, correctId, unlocked, becameMastered }
   * Erro e "não sei" NÃO avançam a partida nem descontam XP; a questão
   * permanece ativa até um acerto. Só um acerto marca a questão como dominada.
   * A UI deve chamar recordAttempt() ANTES de answer() em erro/"não sei"
   * para que o acerto seguinte seja classificado como "após nova tentativa".
   */
  function answer(state, questions, questionId, chosenId) {
    var q = questionById(questions, questionId);
    if (!q) throw new Error("Questão desconhecida: " + questionId);
    var res = { questionId: questionId, correctId: q.correctId, explanation: q.explanation, xpEarned: 0, bonus: 0, unlocked: [], becameMastered: false };

    if (state.mastered[questionId]) { res.result = "already"; return res; }

    var seen = state.attemptsById ? state.attemptsById[questionId] : null;

    if (chosenId === null) {
      state.stats.dontKnowCount++;
      state.stats.totalAttempts++;
      res.result = "dontknow";
      res.hadPriorAttempt = !!seen;
      return res;
    }

    state.stats.totalAttempts++;

    if (chosenId !== q.correctId) {
      state.stats.wrongCount++;
      state.streak = 0;
      res.result = "wrong";
      res.hadPriorAttempt = !!seen;
      return res;
    }

    // acerto
    var firstTry = !seen;
    var base = firstTry ? XP_FIRST : XP_RETRY;

    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    var bonus = (state.streak % STREAK_STEP === 0) ? XP_STREAK_BONUS : 0;

    state.xp += base + bonus;
    state.mastered[questionId] = { xp: base + bonus, firstTry: firstTry, attempts: (seen ? seen.count : 0) + 1, usedDontKnow: !!(seen && seen.dontKnow) };
    if (firstTry) state.stats.correctFirstTry++; else state.stats.correctAfterRetry++;

    res.result = "correct";
    res.xpEarned = base;
    res.bonus = bonus;
    res.firstTry = firstTry;
    res.becameMastered = true;
    res.level = levelForXp(state.xp);
    res.levelName = levelNameForXp(state.xp);
    res.unlocked = checkAchievements(state, questions);
    return res;
  }

  // Registra tentativa (erro/não sei) no histórico por questão, sem XP nem avanço.
  function recordAttempt(state, questionId, kind) {
    if (!state.attemptsById) state.attemptsById = {};
    var cur = state.attemptsById[questionId] || { count: 0, dontKnow: false };
    cur.count++;
    if (kind === "dontknow") cur.dontKnow = true;
    state.attemptsById[questionId] = cur;
  }

  function advance(state, total) {
    state.currentIndex++;
    if (state.currentIndex >= total) state.finished = true;
  }

  // ------------------------- revisão -------------------------
  function questionsNeedingRetry(state) {
    var ids = [];
    Object.keys(state.mastered).forEach(function (id) {
      if (!state.mastered[id].firstTry) ids.push(id);
    });
    return ids;
  }
  function startReview(state, rng) {
    var ids = questionsNeedingRetry(state);
    state.reviewIds = fisherYates(ids, rng);
    state.reviewIndex = 0;
    return state.reviewIds;
  }
  function exitReview(state) { state.reviewIds = null; state.reviewIndex = 0; }

  // ------------------------- estatísticas -------------------------
  function statsBySubcategory(state, questions) {
    var out = {};
    questions.forEach(function (q) {
      if (!out[q.subcategory]) out[q.subcategory] = { category: q.category, total: 0, mastered: 0, firstTry: 0 };
      out[q.subcategory].total++;
      var m = state.mastered[q.id];
      if (m) { out[q.subcategory].mastered++; if (m.firstTry) out[q.subcategory].firstTry++; }
    });
    return out;
  }
  function statsByCategory(state, questions) {
    var bySub = statsBySubcategory(state, questions);
    var out = {};
    Object.keys(bySub).forEach(function (sub) {
      var c = bySub[sub].category;
      if (!out[c]) out[c] = { total: 0, mastered: 0, firstTry: 0 };
      out[c].total += bySub[sub].total;
      out[c].mastered += bySub[sub].mastered;
      out[c].firstTry += bySub[sub].firstTry;
    });
    return out;
  }

  // ------------------------- persistência -------------------------
  function memoryStorage() {
    var m = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
      setItem: function (k, v) { m[k] = String(v); },
      removeItem: function (k) { delete m[k]; }
    };
  }
  function defaultStorage() {
    try {
      var ls = global.localStorage;
      if (ls) { var t = "__bioquest_probe__"; ls.setItem(t, "1"); ls.removeItem(t); return ls; }
    } catch (e) { /* localStorage indisponível (file:// restrito, modo privado) */ }
    return memoryStorage();
  }
  function saveState(storage, state) {
    try { storage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; }
    catch (e) { return false; }
  }
  function loadState(storage) {
    try {
      var raw = storage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || s.version !== 1 || !Array.isArray(s.order)) return null;
      return s;
    } catch (e) { return null; }
  }
  function clearState(storage) {
    try { storage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  }

  // ------------------------- integridade do banco -------------------------
  function validateBank(questions) {
    var errors = [];
    if (!Array.isArray(questions)) return ["Banco não é uma lista"];
    if (questions.length !== 120) errors.push("Esperadas 120 questões, encontradas " + questions.length);
    var seen = {};
    var counts = {};
    questions.forEach(function (q, idx) {
      var label = q && q.id ? q.id : ("índice " + idx);
      if (!q || !q.id) { errors.push(label + ": sem id"); return; }
      if (seen[q.id]) errors.push(label + ": id duplicado");
      seen[q.id] = true;
      if (!Array.isArray(q.options) || q.options.length !== 4) { errors.push(label + ": deve ter 4 alternativas"); return; }
      var texts = {}, ids = {}, hasCorrect = false;
      q.options.forEach(function (o) {
        if (texts[o.text]) errors.push(label + ": alternativa duplicada '" + o.text + "'");
        texts[o.text] = true;
        if (ids[o.id]) errors.push(label + ": id de alternativa duplicado '" + o.id + "'");
        ids[o.id] = true;
        if (o.id === q.correctId) hasCorrect = true;
      });
      if (!hasCorrect) errors.push(label + ": correctId não corresponde a nenhuma alternativa");
      if (!q.explanation || !String(q.explanation).trim()) errors.push(label + ": sem explicação");
      if (!q.question || !String(q.question).trim()) errors.push(label + ": sem enunciado");
      counts[q.subcategory] = (counts[q.subcategory] || 0) + 1;
    });
    Object.keys(EXPECTED_BY_SUBCATEGORY).forEach(function (sub) {
      if ((counts[sub] || 0) !== EXPECTED_BY_SUBCATEGORY[sub]) {
        errors.push("Subcategoria '" + sub + "': esperadas " + EXPECTED_BY_SUBCATEGORY[sub] + ", encontradas " + (counts[sub] || 0));
      }
    });
    Object.keys(counts).forEach(function (sub) {
      if (!(sub in EXPECTED_BY_SUBCATEGORY)) errors.push("Subcategoria desconhecida: '" + sub + "'");
    });
    return errors;
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    XP_FIRST: XP_FIRST, XP_RETRY: XP_RETRY, XP_STREAK_BONUS: XP_STREAK_BONUS, STREAK_STEP: STREAK_STEP,
    EXPECTED_BY_SUBCATEGORY: EXPECTED_BY_SUBCATEGORY,
    CONTENT_BLOCKS: CONTENT_BLOCKS, MILESTONES: MILESTONES,
    LEVEL_THRESHOLDS: LEVEL_THRESHOLDS, LEVEL_NAMES: LEVEL_NAMES,
    fisherYates: fisherYates,
    shuffleOptions: shuffleOptions,
    correctPosition: correctPosition,
    levelForXp: levelForXp,
    levelNameForXp: levelNameForXp,
    xpToNextLevel: xpToNextLevel,
    createState: createState,
    newGame: newGame,
    questionById: questionById,
    masteredCount: masteredCount,
    checkAchievements: checkAchievements,
    answer: answer,
    recordAttempt: recordAttempt,
    advance: advance,
    questionsNeedingRetry: questionsNeedingRetry,
    startReview: startReview,
    exitReview: exitReview,
    statsBySubcategory: statsBySubcategory,
    statsByCategory: statsByCategory,
    memoryStorage: memoryStorage,
    defaultStorage: defaultStorage,
    saveState: saveState,
    loadState: loadState,
    clearState: clearState,
    validateBank: validateBank
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.BioQuestEngine = api;
})(typeof window !== "undefined" ? window : globalThis);

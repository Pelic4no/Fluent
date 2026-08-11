/* =========================================================
   store.js — estado do aluno, persistência, XP, streak, conquistas
   Tudo local. Nenhuma rede. Nenhum login.
   ========================================================= */
(function (global) {
  'use strict';
  const { dayKey, daysBetween, clamp, pct } = U;

  const KEY = 'fluent.v1';
  const SCHEMA = 1;

  /* ---------- Estado inicial ---------- */
  function blank() {
    return {
      schema: SCHEMA,
      created: Date.now(),
      profile: {
        name: '',
        l1: 'pt_BR',
        level: null,              // nível declarado/estimado: A1..C1
        goals: [],
        dailyTargetMin: 20,
        srsDailyCap: 40,
        theme: 'dark',
        voiceURI: null,
        voiceRate: 0.95,
        accentPref: 'AmE',
        showPtHints: true,
        onboarded: false
      },
      xp: { total: 0, byDay: {} },        // byDay: {'2026-08-06': 120}
      streak: { current: 0, best: 0, lastDay: null, freezes: 2, freezeUsedOn: [] },
      modules: {},   // id -> {status,startedAt,completedAt,times,bestScore,sections:{}}
      items: {},     // lexId -> LEARNER_ITEM_STATE (fsrs + modalidades + histórico)
      errors: {},    // l1InterferenceId -> contagem
      mechanics: {}, // mechanicId -> {seen,correct,attempts}
      sessions: [],  // {day, minutes, xp, kind, moduleId}
      inputLog: [],  // {day, resource, minutes, type, level, note}
      achievements: {},   // id -> timestamp
      missions: { day: null, list: [] },
      weekly: { week: null, done: false, score: 0 },
      gates: {},     // level -> {coverage,retention,comprehension,production}
      stats: { modulesDone: 0, reviews: 0, correct: 0, attempts: 0, minutes: 0, produced: 0 },
      log: []        // eventos recentes (máx 400)
    };
  }

  /* ---------- Camada de armazenamento (à prova de file://) ---------- */
  let memoryOnly = false;
  function rawGet() {
    try { return localStorage.getItem(KEY); } catch (e) { memoryOnly = true; return null; }
  }
  function rawSet(v) {
    try { localStorage.setItem(KEY, v); return true; }
    catch (e) { memoryOnly = true; return false; }
  }

  let S = blank();

  function load() {
    const raw = rawGet();
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        S = migrate(parsed);
      } catch (e) { console.warn('Estado corrompido; começando do zero.', e); S = blank(); }
    }
    return S;
  }
  function migrate(d) {
    const out = Object.assign(blank(), isObj(d) ? d : {});
    out.schema = SCHEMA;
    return sanitize(out);
  }

  /* ---------- Saneamento do estado ----------
     O que está no localStorage nem sempre é o que o código de hoje espera:
     pode ter sido gravado por uma versão anterior (sem os campos que
     nasceram depois), importado de um backup parcial, ou truncado por uma
     aba fechada no meio de uma escrita. Como as telas indexam o estado
     direto — S.xp.byDay[hoje], S.missions.list.map(...) — uma única chave
     faltando derruba a tela inteira. sanitize() reconstrói as invariantes
     antes de qualquer tela rodar, e nunca descarta progresso: só preenche
     o que falta e corrige o que está com o tipo errado. */

  const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);

  /* Merge profundo com os padrões. Object.assign sozinho não serve: ele
     substitui o objeto inteiro, então um profile antigo sem srsDailyCap
     continuaria sem srsDailyCap. */
  function fillDefaults(target, defaults) {
    for (const k in defaults) {
      const d = defaults[k];
      if (Array.isArray(d)) { if (!Array.isArray(target[k])) target[k] = d; }
      else if (isObj(d)) { if (!isObj(target[k])) target[k] = d; else fillDefaults(target[k], d); }
      else if (target[k] === undefined || target[k] === null) target[k] = d;
    }
    return target;
  }

  function sanitize(s) {
    if (!isObj(s)) s = blank();
    fillDefaults(s, blank());

    // containers que o resto do código indexa sem checar
    ['modules', 'items', 'errors', 'mechanics', 'achievements', 'gates'].forEach(k => { if (!isObj(s[k])) s[k] = {}; });
    ['sessions', 'inputLog', 'log'].forEach(k => { if (!Array.isArray(s[k])) s[k] = []; });

    // XP
    if (typeof s.xp.total !== 'number' || !isFinite(s.xp.total)) s.xp.total = 0;
    if (!isObj(s.xp.byDay)) s.xp.byDay = {};
    for (const day in s.xp.byDay) {
      const v = Number(s.xp.byDay[day]);
      if (!isFinite(v)) delete s.xp.byDay[day]; else s.xp.byDay[day] = v;
    }

    // Streak: lastDay fora do formato AAAA-MM-DD faz daysBetween devolver
    // NaN, e aí a sequência fica presa em zero para sempre.
    const st = s.streak;
    if (st.lastDay != null && !/^\d{4}-\d{2}-\d{2}$/.test(String(st.lastDay))) st.lastDay = null;
    ['current', 'best', 'freezes'].forEach(k => { if (typeof st[k] !== 'number' || !isFinite(st[k])) st[k] = 0; });
    if (!Array.isArray(st.freezeUsedOn)) st.freezeUsedOn = [];

    // Perfil: os dois tetos entram em Math.min e viram NaN se sumirem
    if (!(s.profile.srsDailyCap > 0)) s.profile.srsDailyCap = 40;
    if (!(s.profile.dailyTargetMin > 0)) s.profile.dailyTargetMin = 20;

    // Missões: um id sorteado por uma versão anterior não existe mais em
    // missionDefs(), e o .get() dele derruba a home.
    if (!isObj(s.missions)) s.missions = { day: null, list: [] };
    if (!Array.isArray(s.missions.list)) s.missions.list = [];
    const known = missionDefs().map(m => m.id);
    s.missions.list = s.missions.list.filter(m => isObj(m) && known.includes(m.id));
    if (!s.missions.list.length) s.missions.day = null;   // força um sorteio novo

    for (const k in s.stats) if (typeof s.stats[k] !== 'number' || !isFinite(s.stats[k])) s.stats[k] = 0;

    // Itens lexicais: maestria e modalidades são lidas em laço em várias telas
    for (const k in s.items) {
      const it = s.items[k];
      if (!isObj(it)) { delete s.items[k]; continue; }
      if (!Array.isArray(it.modalities)) it.modalities = [];
      if (!Array.isArray(it.history)) it.history = [];
      if (!Array.isArray(it.errors)) it.errors = [];
      if (!it.mastery) it.mastery = 'encountered';
    }
    for (const k in s.modules) if (!isObj(s.modules[k])) delete s.modules[k];

    return s;
  }

  /* Reparo sob demanda, usado pela tela de erro */
  function repair() { S = sanitize(S); return S; }

  let saveTimer = null;
  function save(immediate) {
    if (saveTimer) clearTimeout(saveTimer);
    const doIt = () => { rawSet(JSON.stringify(S)); saveTimer = null; };
    if (immediate) doIt(); else saveTimer = setTimeout(doIt, 350);
  }

  /* ---------- XP e nível do aluno ---------- */
  // XP necessário acumulado para o nível n (curva suave)
  function xpForLevel(n) { return Math.round(60 * Math.pow(n, 1.55)); }
  function learnerLevel() {
    let n = 1;
    while (S.xp.total >= xpForLevel(n + 1)) n++;
    return n;
  }
  function levelProgress() {
    const n = learnerLevel(), a = xpForLevel(n), b = xpForLevel(n + 1);
    return { level: n, cur: S.xp.total - a, need: b - a, pct: pct(S.xp.total - a, b - a) };
  }

  /* Peso de XP por nível de recuperação (Doc 1 §7.3: produção livre vale mais) */
  const XP_BY_R = { R0: 1, R1: 2, R2: 4, R3: 7, R4: 9 };

  function addXP(amount, reason) {
    amount = Math.max(0, Math.round(amount));
    if (!amount) return 0;
    const before = learnerLevel();
    S.xp.total += amount;
    const k = dayKey();
    S.xp.byDay[k] = (S.xp.byDay[k] || 0) + amount;
    pushLog('xp', { amount, reason });
    const after = learnerLevel();
    if (after > before) emit('levelup', { level: after });
    emit('xp', { amount, reason, total: S.xp.total });
    save();
    return amount;
  }

  /* ---------- Streak ---------- */
  function touchStreak() {
    const k = dayKey();
    const st = S.streak;
    if (st.lastDay === k) return st.current;
    if (!st.lastDay) { st.current = 1; }
    else {
      const gap = daysBetween(st.lastDay, k);
      if (gap === 1) st.current += 1;
      else if (gap > 1) {
        // congelamento automático cobre 1 dia perdido (Doc 1 §7.4: sem punição catastrófica)
        if (gap === 2 && st.freezes > 0) { st.freezes -= 1; st.current += 1; st.freezeUsedOn.push(k); emit('freeze', {}); }
        else st.current = 1;
      }
    }
    st.lastDay = k;
    st.best = Math.max(st.best, st.current);
    // recompõe 1 congelamento a cada 10 dias de streak
    if (st.current % 10 === 0 && st.freezes < 3) st.freezes++;
    save();
    return st.current;
  }
  function streakAlive() {
    const st = S.streak;
    if (!st.lastDay) return 0;
    const gap = daysBetween(st.lastDay, dayKey());
    if (gap === 0 || gap === 1) return st.current;
    if (gap === 2 && st.freezes > 0) return st.current;
    return 0;
  }

  /* ---------- Estado por item lexical ---------- */
  function itemState(lexId, create) {
    let it = S.items[lexId];
    if (!it && create) {
      it = S.items[lexId] = {
        id: lexId,
        fsrs: null,                 // preenchido por FSRS na 1ª revisão
        due: null,
        mastery: 'encountered',     // unseen|encountered|recognized|retrieved|produced|automatic
        modalities: [],             // heard|read|retrieved|produced
        reps: 0, lapses: 0,
        contexts: 1,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        errors: [],
        history: []                 // {t, g, mech}
      };
    }
    return it;
  }
  function markModality(lexId, modality, moduleId) {
    const it = itemState(lexId, true);
    if (!it.modalities.includes(modality)) it.modalities.push(modality);
    it.lastSeen = Date.now();
    if (moduleId && it.lastModule !== moduleId) { it.contexts++; it.lastModule = moduleId; }
    recomputeMastery(it);
    save();
    return it;
  }
  const REQUIRED_MODALITIES = ['heard', 'read', 'retrieved', 'produced'];
  function recomputeMastery(it) {
    const m = it.modalities;
    const all4 = REQUIRED_MODALITIES.every(x => m.includes(x));
    const stab = it.fsrs ? it.fsrs.stability : 0;
    if (all4 && stab >= 60) it.mastery = 'automatic';
    else if (all4) it.mastery = 'produced';
    else if (m.includes('retrieved')) it.mastery = 'retrieved';
    else if (m.includes('read') || m.includes('heard')) it.mastery = 'recognized';
    else it.mastery = 'encountered';
    return it.mastery;
  }
  function masteryPct(it) {
    const order = ['encountered', 'recognized', 'retrieved', 'produced', 'automatic'];
    return Math.round((order.indexOf(it.mastery) / (order.length - 1)) * 100);
  }

  /* ---------- Registro de acerto/erro em exercício ---------- */
  function recordAttempt(o) {
    // o = {lexId, ok, mech, retrieval, errorType, l1Id, ms}
    S.stats.attempts++;
    if (o.ok) S.stats.correct++;
    const m = S.mechanics[o.mech] || (S.mechanics[o.mech] = { attempts: 0, correct: 0 });
    m.attempts++; if (o.ok) m.correct++;
    if (o.lexId) {
      const it = itemState(o.lexId, true);
      it.history.push({ t: Date.now(), ok: !!o.ok, mech: o.mech });
      if (it.history.length > 40) it.history.shift();
      if (!o.ok && o.errorType) it.errors.push({ t: Date.now(), type: o.errorType });
      if (o.retrieval === 'R3' || o.retrieval === 'R4') {
        if (!it.modalities.includes('retrieved')) it.modalities.push('retrieved');
      }
      recomputeMastery(it);
    }
    if (!o.ok && o.l1Id) S.errors[o.l1Id] = (S.errors[o.l1Id] || 0) + 1;
    save();
  }

  /* ---------- Módulos ---------- */
  function moduleState(id, create) {
    let m = S.modules[id];
    if (!m && create) m = S.modules[id] = { id, status: 'started', startedAt: Date.now(), times: 0, sections: {}, bestScore: 0 };
    return m;
  }
  function completeModule(id, score, minutes) {
    const m = moduleState(id, true);
    const first = m.status !== 'done';
    m.status = 'done';
    m.completedAt = Date.now();
    m.times = (m.times || 0) + 1;
    m.bestScore = Math.max(m.bestScore || 0, score || 0);
    if (first) S.stats.modulesDone++;
    S.stats.minutes += minutes || 0;
    S.sessions.push({ day: dayKey(), minutes: minutes || 0, kind: 'module', moduleId: id, score: score || 0 });
    if (S.sessions.length > 800) S.sessions.shift();
    pushLog('module', { id, score, first });
    save(true);
    return first;
  }

  /* ---------- Missões diárias ---------- */
  function missionDefs() {
    return [
      { id: 'srs', icon: '🔁', title: 'Fazer as revisões de hoje', target: () => Math.min(S.profile.srsDailyCap, Math.max(5, dueCount())), unit: 'cards', xp: 25, get: () => todayCounters().reviews },
      { id: 'module', icon: '📘', title: 'Concluir 1 módulo', target: () => 1, unit: 'módulo', xp: 40, get: () => todayCounters().modules },
      { id: 'speak', icon: '🎤', title: 'Fazer 1 rodada de shadowing', target: () => 1, unit: 'rodada', xp: 20, get: () => todayCounters().shadow },
      { id: 'input', icon: '🎧', title: 'Registrar 10 min de input externo', target: () => 10, unit: 'min', xp: 20, get: () => todayCounters().inputMin },
      { id: 'produce', icon: '✍️', title: 'Enviar 1 tarefa de produção', target: () => 1, unit: 'tarefa', xp: 30, get: () => todayCounters().produced }
    ];
  }
  function todayCounters() {
    const k = dayKey();
    const c = S.dayCounters && S.dayCounters.day === k ? S.dayCounters : (S.dayCounters = { day: k, reviews: 0, modules: 0, shadow: 0, inputMin: 0, produced: 0 });
    return c;
  }
  function bump(counter, n) { const c = todayCounters(); c[counter] = (c[counter] || 0) + (n || 1); save(); }

  function missions() {
    const k = dayKey();
    const defs = missionDefs();
    if (!isObj(S.missions) || !Array.isArray(S.missions.list)) S.missions = { day: null, list: [] };
    if (S.missions.day !== k || !S.missions.list.length) {
      const chosen = U.seededShuffle(defs, k).slice(0, 3);
      S.missions = { day: k, list: chosen.map(m => ({ id: m.id, claimed: false })) };
      save();
    }
    return S.missions.list.map(m => {
      const d = defs.find(x => x.id === m.id);
      if (!d) return null;                       // missão de uma versão anterior: ignora
      const cur = d.get(), tgt = d.target();
      return { ...d, cur, target: tgt, done: cur >= tgt, claimed: m.claimed };
    }).filter(Boolean);
  }
  function claimMission(id) {
    const m = S.missions.list.find(x => x.id === id);
    const info = missions().find(x => x.id === id);
    if (!m || !info || m.claimed || !info.done) return false;
    m.claimed = true;
    addXP(info.xp, 'missão: ' + info.title);
    save();
    return true;
  }

  /* ---------- Contagem de cards devidos (preenchida por fsrs.js) ---------- */
  let _dueCounter = () => 0;
  function setDueCounter(fn) { _dueCounter = fn; }
  function dueCount() { try { return _dueCounter(); } catch (e) { return 0; } }

  /* ---------- Conquistas ---------- */
  const ACHIEVEMENTS = [
    { id: 'first-step', icon: '👣', t: 'Primeiro passo', d: 'Concluir o primeiro módulo', test: s => s.stats.modulesDone >= 1 },
    { id: 'ten-modules', icon: '📚', t: 'Dez de dez', d: 'Concluir 10 módulos', test: s => s.stats.modulesDone >= 10 },
    { id: 'streak-7', icon: '🔥', t: 'Uma semana inteira', d: '7 dias seguidos de estudo', test: s => s.streak.best >= 7 },
    { id: 'streak-30', icon: '🌋', t: 'Um mês sem falhar', d: '30 dias seguidos', test: s => s.streak.best >= 30 },
    { id: 'srs-100', icon: '🔁', t: 'Centenário do SRS', d: '100 revisões feitas', test: s => s.stats.reviews >= 100 },
    { id: 'srs-1000', icon: '🧠', t: 'Memória de elefante', d: '1.000 revisões feitas', test: s => s.stats.reviews >= 1000 },
    { id: 'chunks-50', icon: '🧩', t: '50 chunks vivos', d: '50 itens em estado "retrieved" ou acima', test: s => countMastery(['retrieved', 'produced', 'automatic']) >= 50 },
    { id: 'chunks-200', icon: '💎', t: '200 chunks vivos', d: '200 itens recuperáveis', test: s => countMastery(['retrieved', 'produced', 'automatic']) >= 200 },
    { id: 'produced-25', icon: '✍️', t: 'Produtor', d: '25 itens com as 4 modalidades completas', test: s => countMastery(['produced', 'automatic']) >= 25 },
    { id: 'listener', icon: '🎧', t: 'Ouvinte dedicado', d: '10 horas de input externo registradas', test: s => inputMinutes() >= 600 },
    { id: 'polyglot-ear', icon: '👂', t: 'Ouvido treinado', d: '50 ditados corretos', test: s => (s.mechanics.dictation && s.mechanics.dictation.correct >= 50) },
    { id: 'no-fear', icon: '🎤', t: 'Sem medo', d: '25 rodadas de shadowing', test: s => (s.mechanics.shadowing && s.mechanics.shadowing.attempts >= 25) },
    { id: 'weekly-5', icon: '🏆', t: 'Desafiante', d: '5 desafios semanais concluídos', test: s => (s.weeklyDone || 0) >= 5 },
    { id: 'ptx-hunter', icon: '🇧🇷', t: 'Caçador de armadilhas', d: 'Concluir 5 módulos PTX', test: s => Object.keys(s.modules).filter(k => k.startsWith('PTX') && s.modules[k].status === 'done').length >= 5 },
    { id: 'level-a2', icon: '🥉', t: 'Portões de A1 abertos', d: 'Passar nos 4 portões do A1', test: s => s.gates.A1 && s.gates.A1.passed },
    { id: 'level-b1', icon: '🥈', t: 'Portões de A2 abertos', d: 'Passar nos 4 portões do A2', test: s => s.gates.A2 && s.gates.A2.passed },
    { id: 'level-b2', icon: '🥇', t: 'Portões de B1 abertos', d: 'Passar nos 4 portões do B1', test: s => s.gates.B1 && s.gates.B1.passed }
  ];
  function countMastery(states) {
    let n = 0; for (const k in S.items) if (states.includes(S.items[k].mastery)) n++;
    return n;
  }
  function inputMinutes() { return S.inputLog.reduce((a, b) => a + (b.minutes || 0), 0); }

  function checkAchievements() {
    const got = [];
    for (const a of ACHIEVEMENTS) {
      if (S.achievements[a.id]) continue;
      let ok = false; try { ok = !!a.test(S); } catch (e) { ok = false; }
      if (ok) { S.achievements[a.id] = Date.now(); got.push(a); }
    }
    if (got.length) { save(); got.forEach(a => emit('achievement', a)); }
    return got;
  }

  /* ---------- Trilha de input ---------- */
  function addInput(entry) {
    S.inputLog.push(Object.assign({ day: dayKey(), t: Date.now() }, entry));
    bump('inputMin', entry.minutes || 0);
    // XP com peso maior para input acima do nível (Doc 6 §7)
    const mult = entry.harder ? 1.5 : 1;
    addXP(Math.round((entry.minutes || 0) * 1.5 * mult), 'input externo');
    save(true);
  }

  /* ---------- Eventos ---------- */
  const listeners = {};
  function on(ev, fn) { (listeners[ev] || (listeners[ev] = [])).push(fn); }
  function emit(ev, data) { (listeners[ev] || []).forEach(f => { try { f(data); } catch (e) { console.error(e); } }); }

  function pushLog(kind, data) {
    S.log.push({ t: Date.now(), kind, data });
    if (S.log.length > 400) S.log.shift();
  }

  /* ---------- Export / Import ---------- */
  function exportJSON() { return JSON.stringify(S, null, 2); }
  function importJSON(txt) {
    const d = JSON.parse(txt);
    if (!d || typeof d !== 'object') throw new Error('Arquivo inválido');
    S = migrate(d);
    save(true);
    return true;
  }
  function reset() { S = blank(); save(true); }

  global.Store = {
    get S() { return S; },
    load, save, reset, exportJSON, importJSON, repair,
    get memoryOnly() { return memoryOnly; },
    addXP, XP_BY_R, learnerLevel, levelProgress, xpForLevel,
    touchStreak, streakAlive,
    itemState, markModality, recomputeMastery, masteryPct, recordAttempt, countMastery,
    moduleState, completeModule,
    missions, claimMission, todayCounters, bump,
    setDueCounter, dueCount,
    ACHIEVEMENTS, checkAchievements,
    addInput, inputMinutes,
    on, emit, REQUIRED_MODALITIES
  };
})(window);

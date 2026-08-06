/* =========================================================
   fsrs.js — Free Spaced Repetition Scheduler (FSRS 4.5)
   Doc 1 §5.1: FSRS, não SM-2. Retenção-alvo 0,90 (A1–A2) / 0,85 (B1–C1).
   Doc 1 §5.4: teto diário + recuperação suave de backlog (150% do teto).
   Doc 5 §B5 / Doc 7 §8.1: cards sempre cloze contextual, áudio, produção.
                            EN→PT de reconhecimento é proibido por design.
   ========================================================= */
(function (global) {
  'use strict';
  const { clamp, dayKey, DAY_MS } = U;

  /* Parâmetros padrão do FSRS-4.5 (funcionam desde o dia 1, sem histórico) */
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031,
    1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5;
  const FACTOR = Math.pow(0.9, 1 / DECAY) - 1;   // ≈ 19/81

  /* Notas: 1 Again · 2 Hard · 3 Good · 4 Easy */
  const initStability = g => Math.max(0.1, W[g - 1]);
  const initDifficulty = g => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);

  function retrievability(elapsedDays, stability) {
    if (stability <= 0) return 0;
    return Math.pow(1 + FACTOR * elapsedDays / stability, DECAY);
  }
  function intervalFor(stability, requestRetention) {
    const i = (stability / FACTOR) * (Math.pow(requestRetention, 1 / DECAY) - 1);
    return clamp(Math.round(i), 1, 3650);
  }
  function nextDifficulty(d, g) {
    const dd = d - W[6] * (g - 3);
    return clamp(W[7] * initDifficulty(4) + (1 - W[7]) * dd, 1, 10);
  }
  function stabilityAfterRecall(d, s, r, g) {
    const hard = g === 2 ? W[15] : 1;
    const easy = g === 4 ? W[16] : 1;
    return s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) *
      (Math.exp(W[10] * (1 - r)) - 1) * hard * easy);
  }
  function stabilityAfterForget(d, s, r) {
    return Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
  }

  function targetRetention(level) {
    return (level === 'A1' || level === 'A2' || level === 'preA1') ? 0.90 : 0.85;
  }

  /* Aplica uma nota a um estado de item. Retorna {stability,difficulty,due,interval} */
  function schedule(state, grade, level) {
    const now = Date.now();
    const R = targetRetention(level || 'B1');
    let f = state.fsrs;

    if (!f) {
      const s = initStability(grade), d = initDifficulty(grade);
      const iv = grade === 1 ? 0 : intervalFor(s, R);
      f = { stability: s, difficulty: d, reps: 1, lapses: grade === 1 ? 1 : 0, lastReview: now };
      state.fsrs = f;
      state.due = grade === 1 ? now + 10 * 60000 : now + iv * DAY_MS;
      state.interval = iv;
      return { interval: iv, stability: s, difficulty: d, due: state.due };
    }

    const elapsed = Math.max(0, (now - f.lastReview) / DAY_MS);
    const r = retrievability(elapsed, f.stability);
    const d2 = nextDifficulty(f.difficulty, grade);
    let s2;
    if (grade === 1) { s2 = stabilityAfterForget(f.difficulty, f.stability, r); f.lapses++; }
    else s2 = stabilityAfterRecall(f.difficulty, f.stability, r, grade);
    s2 = Math.max(0.1, s2);

    f.stability = s2; f.difficulty = d2; f.reps++; f.lastReview = now;
    const iv = grade === 1 ? 0 : intervalFor(s2, R);
    state.due = grade === 1 ? now + 10 * 60000 : now + iv * DAY_MS;
    state.interval = iv;
    state.reps = f.reps; state.lapses = f.lapses;
    return { interval: iv, stability: s2, difficulty: d2, due: state.due, retrievability: r };
  }

  /* Pré-visualização dos 4 intervalos, para mostrar nos botões */
  function preview(state, level) {
    const out = {};
    for (let g = 1; g <= 4; g++) {
      const copy = JSON.parse(JSON.stringify({ fsrs: state.fsrs, due: state.due }));
      const res = schedule(copy, g, level);
      out[g] = res.interval;
    }
    return out;
  }

  /* ---------- Fila de revisão ---------- */
  function allCards() {
    const S = Store.S, out = [];
    for (const id in S.items) {
      const it = S.items[id];
      const lex = Content.lex(id);
      if (!lex) continue;                       // item de conteúdo não carregado
      out.push({ id, state: it, lex });
    }
    return out;
  }
  function dueCards(now) {
    now = now || Date.now();
    return allCards().filter(c => c.state.due != null && c.state.due <= now);
  }
  function newCards() {
    return allCards().filter(c => c.state.due == null);
  }
  function countDue() { return dueCards().length + newCards().length; }

  /* Sessão de revisão respeitando o teto diário e o modo recuperação suave */
  function buildQueue() {
    const S = Store.S;
    const cap = S.profile.srsDailyCap || 40;
    const done = Store.todayCounters().reviews || 0;
    const due = dueCards();
    const fresh = newCards();

    // Recuperação suave: se o backlog passou de 2× o teto, libera no máximo 150%
    const backlog = due.length;
    const effectiveCap = backlog > cap * 2 ? Math.round(cap * 1.5) : cap;
    const room = Math.max(0, effectiveCap - done);

    // Prioridade: mais atrasados primeiro, depois itens com mais lapsos, depois novos
    due.sort((a, b) => (a.state.due - b.state.due) || ((b.state.lapses || 0) - (a.state.lapses || 0)));
    const q = due.slice(0, room);
    if (q.length < room) q.push(...fresh.slice(0, room - q.length));
    return { queue: U.shuffle(q), backlog, cap: effectiveCap, remaining: room, softRecovery: backlog > cap * 2 };
  }

  /* Estatísticas de retenção durável (Portão 2 do Doc 1 §4.2) */
  function durableRetention(levelFilter) {
    const S = Store.S;
    let total = 0, durable = 0;
    for (const id in S.items) {
      const it = S.items[id], lex = Content.lex(id);
      if (!lex) continue;
      if (levelFilter && lex.level !== levelFilter) continue;
      total++;
      const iv = it.interval || 0;
      const lastOk = it.history.length ? it.history[it.history.length - 1].ok !== false : false;
      if (iv >= 21 && lastOk) durable++;
    }
    return { total, durable, pct: total ? Math.round(durable / total * 100) : 0 };
  }

  /* Previsão de carga para os próximos 14 dias */
  function forecast(days) {
    days = days || 14;
    const out = new Array(days).fill(0);
    const now = Date.now();
    allCards().forEach(c => {
      if (c.state.due == null) return;
      const d = Math.floor((c.state.due - now) / DAY_MS);
      if (d >= 0 && d < days) out[d]++;
      else if (d < 0) out[0]++;
    });
    return out;
  }

  global.FSRS = {
    W, schedule, preview, retrievability, intervalFor, targetRetention,
    allCards, dueCards, newCards, countDue, buildQueue, durableRetention, forecast
  };

  Store.setDueCounter(countDue);
})(window);

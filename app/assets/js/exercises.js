/* =========================================================
   exercises.js — as 23 mecânicas admitidas (Documento 5)
   Todas geradas a partir dos itens lexicais do módulo.
   Regra de admissão: vencer exige recuperar linguagem da
   memória de longo prazo. Nada aqui se ganha por eliminação.
   ========================================================= */
(function (global) {
  'use strict';
  const { el, shuffle, pick, sample, normalize, answerMatch, esc, clamp } = U;

  /* ---------- helpers ---------- */
  function audioBtn(text, opts) {
    const b = el('button', { class: 'btn btn-audio', title: 'Ouvir', text: '🔊' });
    b.addEventListener('click', async e => {
      e.stopPropagation();
      b.classList.add('playing');
      await Speech.speak(text, opts);
      b.classList.remove('playing');
    });
    return b;
  }
  /* ---------- Botão de velocidade ----------
     Antes cada tela tinha a sua própria tartaruga fixa — 0,65× aqui,
     0,7× ali — e nenhuma delas dava como voltar à velocidade normal
     sem sair da seção. Pior: no shadowing a tartaruga perdia o sotaque
     do módulo, então um texto britânico era relido em americano.

     Agora é um botão só, que cicla 0,7× → 1× → 1,25×. O rótulo sempre
     anuncia a velocidade que o PRÓXIMO clique vai tocar, de modo que o
     botão se lê como "clique para ouvir a 0,7×". Como no player do
     listening, a velocidade é um multiplicador sobre a preferência
     global de voz (Ajustes → voiceRate). */
  const SPEEDS = [
    { r: 0.7, label: '🐢 0,7×' },
    { r: 1, label: '🔊 1×' },
    { r: 1.25, label: '🐇 1,25×' }
  ];

  function speedBtn(text, opts) {
    opts = opts || {};
    let i = 0;
    const b = el('button', {
      class: 'btn ghost sm',
      title: 'Ouvir nesta velocidade; clique de novo para trocar',
      text: SPEEDS[0].label
    });
    b.addEventListener('click', async e => {
      e.stopPropagation();
      const s = SPEEDS[i];
      i = (i + 1) % SPEEDS.length;
      b.textContent = SPEEDS[i].label;          // anuncia o próximo clique
      b.classList.add('playing');
      const t = typeof text === 'function' ? text() : text;
      await Speech.speak(t, Object.assign({}, opts, {
        rate: s.r * (Store.S.profile.voiceRate || 0.95)
      }));
      b.classList.remove('playing');
    });
    return b;
  }

  function firstExample(it) {
    return (it.examples && it.examples[0]) ? it.examples[0] : null;
  }
  function exampleWith(it) {
    // U.chunkUsed ignora slot, "+", hífen e contração — sem isso, todo item
    // com padrão ("How about + [HORA]?") caía no exemplo genérico.
    const exs = (it.examples || []).filter(e => e && e.en && U.chunkUsed(e.en, it));
    return exs.length ? pick(exs) : (it.examples && it.examples[0]) || null;
  }
  /* Cria uma frase com lacuna no lugar do chunk */
  const rxEsc = s => s.replace(/[.*+?^{}()|[\]\\$]/g, '\\$&');

  /* Formas candidatas a virar lacuna, da mais específica para a mais tolerante.
     Resolve forma de citação ("be in charge of" → "in charge of"), forma com slot
     ("What does … mean?" → "What does") e variação ("get round/around to"). */
  function clozeCandidates(it) {
    const out = [];
    const push = v => { v = (v || '').trim(); if (v && !out.includes(v)) out.push(v); };
    if (it.cloze) (Array.isArray(it.cloze) ? it.cloze : [it.cloze]).forEach(push);
    push(it.form);
    if (/…|\.\.\.|\[/.test(it.form)) {
      it.form.split(/…|\.\.\.|\[.*?\]/).map(s => s.trim().replace(/[?,.]+$/, ''))
        .filter(s => s.split(/\s+/).length >= 2)
        .sort((a, b) => b.length - a.length).forEach(push);
    }
    const lem = it.form.match(/^(be|get|have|take|make|do)\s+(.+)$/i);
    if (lem && lem[2].split(/\s+/).length >= 2) push(lem[2]);
    push(it.canonical_form);
    // O "+" dos padrões é notação nossa, não faz parte da língua: sem
    // removê-lo, "How about + [HORA]?" não casa com nenhum exemplo real.
    out.slice().forEach(v => {
      const clean = v.replace(/\s*\+\s*/g, ' ').replace(/\s+/g, ' ').trim().replace(/[?,.]+$/, '');
      if (clean && clean.split(/\s+/).length >= 2) push(clean);
    });
    (it.accept || []).forEach(push);
    return out;
  }

  function clozeOf(it) {
    const exs = (it.examples || []).filter(e => e && e.en);
    if (!exs.length) return null;
    const tryRe = cand => {
      const re = new RegExp(rxEsc(cand), 'i');
      for (const e of exs) {
        const hit = e.en.match(re);
        if (hit) return { sentence: e.en, gapped: e.en.replace(re, ' ____ '), answer: hit[0], pt: e.pt, item: it };
      }
      return null;
    };
    for (const cand of clozeCandidates(it)) { const r = tryRe(cand); if (r) return r; }
    const ws = U.words(it.form.replace(/[?.,…]/g, ''));
    for (let len = ws.length; len >= 2; len--) {
      for (let i = 0; i + len <= ws.length; i++) {
        const r = tryRe(ws.slice(i, i + len).join(' '));
        if (r) return r;
      }
    }
    return null;
  }

  function singleWords(it) {
    return U.words(it.form).map(U.bareWord)
      .filter(w => /^[a-zA-Z]{3,11}$/.test(w))
      .filter(w => !['the', 'and', 'you', 'for', 'that', 'with', 'have', 'this', 'not', 'are', 'was', 'his', 'her', 'but', 'all', 'can', 'get'].includes(w.toLowerCase()));
  }
  function fbBox(kind, html) { return el('div', { class: 'fb ' + kind, html }); }

  /* =======================================================
     GRUPO A — Reconhecimento (R1)
     ======================================================= */

  const match = {
    id: 'match', name: 'Associação', icon: '🔗', R: 'R1',
    channel: ['visual', 'auditory'], targets: ['meaning'],
    desc: 'Ligue cada chunk ao seu significado em inglês simples.',
    build(ctx) {
      const its = ctx.items.filter(i => i.meaning_en || i.meaning_pt).slice(0, 8);
      if (its.length < 3) return null;
      return { pairs: its.map(i => ({ id: i.id, left: i.form, right: i.meaning_en || i.meaning_pt, item: i })) };
    },
    render(root, p, api) {
      const MECH = api.mechId || 'match';
      let sel = null, done = 0, errs = 0;
      const L = shuffle(p.pairs), R = shuffle(p.pairs);
      const wrap = el('div', { class: 'match-cols' });
      const cl = el('div', { class: 'match-col' }), cr = el('div', { class: 'match-col' });
      wrap.append(cl, cr);
      const nodes = {};
      L.forEach(pr => {
        const row = el('div', { class: 'row', style: { gap: '6px' } });
        const b = el('button', { class: 'mitem', style: { flex: '1' }, text: pr.left });
        b.dataset.id = pr.id;
        b.addEventListener('click', () => onPick(b, 'L', pr));
        row.append(b, audioBtn(pr.left));
        cl.append(row);
        nodes['L' + pr.id] = b;
      });
      R.forEach(pr => {
        const b = el('button', { class: 'mitem', text: pr.right });
        b.dataset.id = pr.id;
        b.addEventListener('click', () => onPick(b, 'R', pr));
        cr.append(b);
        nodes['R' + pr.id] = b;
      });
      root.append(wrap);
      const st = el('div', { class: 'small muted', style: { marginTop: '12px' } });
      root.append(st); upd();
      function upd() { st.textContent = done + ' de ' + p.pairs.length + ' pares'; }

      function onPick(btn, side, pr) {
        if (btn.classList.contains('done')) return;
        if (!sel) { sel = { btn, side, pr }; btn.classList.add('sel'); Speech.speak(pr.left, { rate: 0.9 }); return; }
        if (sel.btn === btn) { btn.classList.remove('sel'); sel = null; return; }
        if (sel.side === side) { sel.btn.classList.remove('sel'); sel = { btn, side, pr }; btn.classList.add('sel'); return; }
        const ok = sel.pr.id === pr.id;
        api.attempt({ lexId: pr.id, ok, mech: MECH, retrieval: MECH === 'match' ? 'R1' : 'R2' });
        if (ok) {
          sel.btn.classList.remove('sel'); sel.btn.classList.add('done'); btn.classList.add('done');
          done++; upd();
          if (done === p.pairs.length) api.finish(p.pairs.length - errs, p.pairs.length);
        } else {
          errs++;
          btn.classList.add('shake'); sel.btn.classList.add('shake');
          const a = sel.btn; setTimeout(() => { btn.classList.remove('shake'); a.classList.remove('shake', 'sel'); }, 380);
        }
        sel = null;
      }
    }
  };

  const collocation_match = {
    id: 'collocation_match', name: 'Colocações', icon: '🧲', R: 'R2',
    channel: ['visual'], targets: ['collocation'],
    desc: 'Junte o verbo ao seu complemento. Colocação errada é o que faz o inglês soar traduzido.',
    build(ctx) {
      const its = ctx.items.filter(i => i.collocation && i.collocation.a && i.collocation.b).slice(0, 8);
      if (its.length < 3) return null;
      return { pairs: its.map(i => ({ id: i.id, left: i.collocation.a, right: i.collocation.b, item: i })) };
    },
    render(root, p, api) { match.render.call(this, root, p, Object.assign({}, api, { mechId: 'collocation_match' })); }
  };

  const mcq = {
    id: 'mcq', name: 'Quiz', icon: '❓', R: 'R1',
    channel: ['visual'], targets: ['meaning', 'pragmatic_use'],
    desc: 'Escolha a forma natural. Os distratores são erros reais de brasileiros.',
    build(ctx) {
      const qs = [];
      ctx.items.forEach(it => {
        const ds = Content.distractorsFor(it, 3);
        if (ds.length < 2) return;
        qs.push({
          item: it,
          stem: it.meaning_pt ? 'Qual forma expressa: “' + it.meaning_pt + '”?' : 'Qual forma é natural em inglês?',
          correct: it.form,
          options: shuffle([{ text: it.form, ok: true }].concat(ds.map(d => ({ text: d.text, ok: false, errorType: d.errorType, l1Id: d.l1Id }))))
        });
      });
      if (qs.length < 3) return null;
      return { questions: shuffle(qs).slice(0, 6) };
    },
    render(root, p, api) { runSequence(root, p.questions, api, renderMCQ, 'mcq', 'R1'); }
  };

  function renderMCQ(root, q, next, api, mech, R) {
    root.append(el('div', { class: 'ex-prompt', text: q.stem }));
    const opts = el('div', { class: 'opts' });
    q.options.forEach((o, i) => {
      const b = el('button', { class: 'opt' }, [el('span', { class: 'k', text: 'ABCD'[i] }), el('span', { text: o.text })]);
      b.addEventListener('click', () => {
        if (opts.dataset.locked) return;
        opts.dataset.locked = '1';
        Array.from(opts.children).forEach(c => c.disabled = true);
        b.classList.add(o.ok ? 'correct' : 'wrong');
        if (!o.ok) Array.from(opts.children).find(c => c.textContent.includes(q.correct))?.classList.add('correct');
        api.attempt({ lexId: q.item && q.item.id, ok: !!o.ok, mech, retrieval: R, errorType: o.errorType, l1Id: o.l1Id });
        Speech.speak(q.correct, { rate: 0.9 });
        const fb = o.ok ? fbBox('ok', '✅ Isso mesmo.') :
          fbBox('bad', '❌ A forma natural é <b>' + esc(q.correct) + '</b>' +
            (q.item && q.item.usage_note ? '<br><span class="small">' + esc(q.item.usage_note) + '</span>' : ''));
        root.append(fb);
        root.append(el('div', { class: 'row', style: { marginTop: '12px' } }, [el('button', { class: 'btn primary', text: 'Continuar →', onclick: next })]));
      });
      opts.append(b);
    });
    root.append(opts);
  }

  const memory = {
    id: 'memory', name: 'Jogo da memória', icon: '🃏', R: 'R1',
    channel: ['auditory'], targets: ['form'], maxLevel: 'A2',
    desc: 'Pares áudio ↔ texto: cada carta virada é uma escuta a mais.',
    build(ctx) {
      const its = ctx.items.slice(0, 6);
      if (its.length < 3) return null;
      const cards = [];
      its.forEach(i => {
        cards.push({ id: i.id, kind: 'text', label: i.form });
        cards.push({ id: i.id, kind: 'audio', label: '🔊', text: i.form });
      });
      return { cards: shuffle(cards), n: its.length };
    },
    render(root, p, api) {
      const g = el('div', { class: 'mem-grid' });
      let open = [], matched = 0, tries = 0, lock = false;
      p.cards.forEach((c, idx) => {
        const b = el('button', { class: 'mem hide', text: c.kind === 'audio' ? '🔊' : c.label });
        b.addEventListener('click', async () => {
          if (lock || b.classList.contains('matched') || open.includes(b)) return;
          b.classList.remove('hide');
          if (c.kind === 'audio') await Speech.speak(c.text, { rate: 0.85 });
          open.push(b); b._c = c;
          if (open.length === 2) {
            lock = true; tries++;
            const ok = open[0]._c.id === open[1]._c.id;
            api.attempt({ lexId: c.id, ok, mech: 'memory', retrieval: 'R1' });
            if (ok) {
              open.forEach(x => x.classList.add('matched'));
              matched++; open = []; lock = false;
              if (matched === p.n) api.finish(Math.max(1, p.n * 2 - tries), p.n * 2);
            } else setTimeout(() => { open.forEach(x => x.classList.add('hide')); open = []; lock = false; }, 800);
          }
        });
        g.append(b);
      });
      root.append(g);
    }
  };

  const word_search = {
    id: 'word_search', name: 'Caça-palavras', icon: '🔍', R: 'R1',
    channel: ['visual'], targets: ['form'], maxLevel: 'A2', lowValue: true,
    desc: 'Baixa fricção. A pista é semântica: você procura o sentido, não a palavra pronta.',
    build(ctx) {
      const cand = [];
      ctx.items.forEach(i => singleWords(i).forEach(w => {
        if (w.length >= 4 && w.length <= 9 && !cand.find(c => c.w === w.toUpperCase()))
          cand.push({ w: w.toUpperCase(), clue: i.meaning_pt || i.meaning_en, item: i });
      }));
      if (cand.length < 4) return null;
      const words = cand.slice(0, 6);
      const size = 11;
      const grid = Array.from({ length: size }, () => new Array(size).fill(''));
      const dirs = [[0, 1], [1, 0], [1, 1], [-1, 1]];
      const placed = [];
      words.forEach(o => {
        for (let t = 0; t < 220; t++) {
          const d = pick(dirs), r0 = Math.floor(Math.random() * size), c0 = Math.floor(Math.random() * size);
          const r1 = r0 + d[0] * (o.w.length - 1), c1 = c0 + d[1] * (o.w.length - 1);
          if (r1 < 0 || r1 >= size || c1 < 0 || c1 >= size) continue;
          let fits = true;
          for (let k = 0; k < o.w.length; k++) {
            const ch = grid[r0 + d[0] * k][c0 + d[1] * k];
            if (ch && ch !== o.w[k]) { fits = false; break; }
          }
          if (!fits) continue;
          const cells = [];
          for (let k = 0; k < o.w.length; k++) { grid[r0 + d[0] * k][c0 + d[1] * k] = o.w[k]; cells.push([r0 + d[0] * k, c0 + d[1] * k]); }
          placed.push(Object.assign({}, o, { cells }));
          break;
        }
      });
      if (placed.length < 3) return null;
      const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (!grid[r][c]) grid[r][c] = AZ[Math.floor(Math.random() * 26)];
      return { grid, size, words: placed };
    },
    render(root, p, api) {
      const found = {};
      const clues = el('div', { class: 'grid', style: { gap: '6px', marginBottom: '14px' } });
      p.words.forEach(w => clues.append(el('div', { class: 'row small', 'data-w': w.w },
        [el('span', { class: 'pill ghost', text: w.w.length + ' letras' }), el('span', { text: w.clue })])));
      root.append(clues);
      const g = el('div', { class: 'ws-grid', style: { gridTemplateColumns: 'repeat(' + p.size + ',auto)' } });
      const cells = [];
      for (let r = 0; r < p.size; r++) for (let c = 0; c < p.size; c++) {
        const d = el('div', { class: 'ws-c', text: p.grid[r][c] });
        d.dataset.r = r; d.dataset.c = c; cells.push(d); g.append(d);
      }
      root.append(g);
      /* A seleção é sempre a RETA que vai da célula inicial até a célula sob o cursor.
         Células vizinhas por onde o cursor passa de raspão não entram — o que torna
         a diagonal utilizável. Direções válidas: horizontal, vertical e as duas diagonais. */
      const at = (r, c) => (r >= 0 && c >= 0 && r < p.size && c < p.size) ? cells[r * p.size + c] : null;
      let sel = [], dragging = false, start = null;

      const paint = list => {
        cells.forEach(d => d.classList.remove('sel'));
        list.forEach(d => d.classList.add('sel'));
        sel = list;
      };
      const startSel = d => { dragging = true; start = d; paint([d]); };
      const addSel = d => {
        if (!dragging || !start || d === start) { if (dragging && d === start) paint([start]); return; }
        const r0 = +start.dataset.r, c0 = +start.dataset.c;
        const dr = +d.dataset.r - r0, dc = +d.dataset.c - c0;
        // só aceita se estiver numa reta: mesma linha, mesma coluna ou diagonal exata
        if (!(dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc))) return;
        const steps = Math.max(Math.abs(dr), Math.abs(dc));
        const sr = Math.sign(dr), sc = Math.sign(dc);
        const line = [];
        for (let k = 0; k <= steps; k++) {
          const cell = at(r0 + sr * k, c0 + sc * k);
          if (!cell) return;
          line.push(cell);
        }
        paint(line);
      };
      const endSel = () => {
        if (!dragging) return; dragging = false; start = null;
        const key = sel.map(d => d.textContent).join('');
        const rev = key.split('').reverse().join('');
        const hit = p.words.find(w => (w.w === key || w.w === rev) && !found[w.w]);
        if (hit) {
          found[hit.w] = true;
          sel.forEach(d => { d.classList.remove('sel'); d.classList.add('found'); });
          clues.querySelector('[data-w="' + hit.w + '"]').style.opacity = '.4';
          api.attempt({ lexId: hit.item.id, ok: true, mech: 'word_search', retrieval: 'R1' });
          Speech.speak(hit.item.form, { rate: .9 });
          if (Object.keys(found).length === p.words.length) api.finish(p.words.length, p.words.length);
        } else sel.forEach(d => d.classList.remove('sel'));
        sel = [];
      };
      cells.forEach(d => {
        d.addEventListener('mousedown', e => { e.preventDefault(); startSel(d); });
        d.addEventListener('mouseenter', () => addSel(d));
        d.addEventListener('touchstart', e => { e.preventDefault(); startSel(d); });
      });
      g.addEventListener('touchmove', e => {
        const t = e.touches[0]; const n = document.elementFromPoint(t.clientX, t.clientY);
        if (n && n.classList.contains('ws-c')) addSel(n);
        e.preventDefault();
      }, { passive: false });
      // o listener global se remove sozinho quando o exercício sai da tela
      const onUp = () => { if (!g.isConnected) return document.removeEventListener('mouseup', onUp); endSel(); };
      document.addEventListener('mouseup', onUp);
      g.addEventListener('touchend', endSel);
      root.append(el('div', { class: 'row', style: { marginTop: '12px' } },
        [el('button', { class: 'btn sm ghost', text: 'Pular', onclick: () => api.finish(Object.keys(found).length, p.words.length) })]));
    }
  };

  const odd_one_out = {
    id: 'odd_one_out', name: 'Qual não pertence', icon: '🚫', R: 'R1',
    channel: ['visual'], targets: ['collocation'],
    desc: 'Refina o limite de uso: colocação, registro ou som.',
    build(ctx) {
      const groups = (ctx.mod.odd_one_out || []).slice(0, 5);
      if (!groups.length) return null;
      return { groups };
    },
    render(root, p, api) {
      runSequence(root, p.groups, api, (r, g, next, a) => {
        r.append(el('div', { class: 'ex-prompt', text: g.prompt || 'Qual não pertence ao grupo?' }));
        const opts = el('div', { class: 'opts' });
        shuffle(g.options.slice()).forEach(o => {
          const b = el('button', { class: 'opt' }, [el('span', { class: 'k', text: '·' }), el('span', { text: o })]);
          b.addEventListener('click', () => {
            if (opts.dataset.locked) return; opts.dataset.locked = '1';
            const ok = o === g.answer;
            Array.from(opts.children).forEach(c => c.disabled = true);
            b.classList.add(ok ? 'correct' : 'wrong');
            a.attempt({ ok, mech: 'odd_one_out', retrieval: 'R1' });
            r.append(fbBox(ok ? 'ok' : 'bad', (ok ? '✅ ' : '❌ <b>' + esc(g.answer) + '</b> — ') + esc(g.why || '')));
            r.append(el('div', { class: 'row', style: { marginTop: '12px' } }, [el('button', { class: 'btn primary', text: 'Continuar →', onclick: next })]));
          });
          opts.append(b);
        });
        r.append(opts);
      }, 'odd_one_out', 'R1');
    }
  };

  /* =======================================================
     GRUPO B — Recuperação apoiada (R2)
     ======================================================= */

  const word_order = {
    id: 'word_order', name: 'Ordenar a frase', icon: '🔤', R: 'R2',
    channel: ['visual', 'written'], targets: ['word_order'],
    desc: 'Monte a frase. Há palavras intrusas — não dá para resolver por eliminação.',
    build(ctx) {
      const qs = [];
      ctx.items.forEach(it => {
        const ex = exampleWith(it);
        if (!ex) return;
        const w = U.words(ex.en);
        if (w.length < 4 || w.length > 14) return;
        qs.push({ item: it, sentence: ex.en, pt: ex.pt, tokens: w });
      });
      if (qs.length < 2) return null;
      const chosen = shuffle(qs).slice(0, 4);
      const distPool = ['always', 'very', 'to', 'the', 'do', 'been', 'more', 'that', 'for', 'a', 'will', 'much'];
      chosen.forEach(q => {
        q.bank = shuffle(q.tokens.concat(sample(distPool.filter(d => !q.tokens.map(t => t.toLowerCase()).includes(d)), 2)));
      });
      return { questions: chosen };
    },
    render(root, p, api) {
      runSequence(root, p.questions, api, (r, q, next, a) => {
        r.append(el('div', { class: 'ex-prompt' }, [
          el('span', { text: 'Monte a frase: ' }),
          el('b', { text: '“' + (q.pt || q.item.meaning_pt) + '”' })
        ]));
        const drop = el('div', { class: 'tokens' });
        const bank = el('div', { class: 'tokens', style: { marginTop: '10px', borderStyle: 'solid' } });
        const chosen = [];
        q.bank.forEach(w => {
          const t = el('button', { class: 'tok', text: w });
          t.addEventListener('click', () => {
            if (t.classList.contains('used')) return;
            t.classList.add('used'); chosen.push(w);
            const c = el('button', { class: 'tok', text: w });
            c.addEventListener('click', () => { c.remove(); t.classList.remove('used'); chosen.splice(chosen.indexOf(w), 1); check(); });
            drop.append(c); check();
          });
          bank.append(t);
        });
        r.append(drop, bank);
        const acts = el('div', { class: 'row', style: { marginTop: '14px' } });
        const btn = el('button', { class: 'btn primary', text: 'Verificar', disabled: true });
        acts.append(btn); r.append(acts);
        function check() { btn.disabled = chosen.length < 3; }
        btn.addEventListener('click', () => {
          const given = chosen.join(' ');
          const res = answerMatch(given, q.sentence);
          const ok = res !== 'no';
          a.attempt({ lexId: q.item.id, ok, mech: 'word_order', retrieval: 'R2' });
          drop.classList.add(ok ? 'correct' : 'wrong');
          r.append(fbBox(ok ? 'ok' : 'bad', (ok ? '✅ ' : '❌ A ordem correta é: ') + '<b>' + esc(q.sentence) + '</b>'));
          Speech.speak(q.sentence, { rate: .9 });
          btn.remove();
          acts.append(el('button', { class: 'btn primary', text: 'Continuar →', onclick: next }));
        });
      }, 'word_order', 'R2');
    }
  };

  const anagram = {
    id: 'anagram', name: 'Palavra embaralhada', icon: '🔀', R: 'R2',
    channel: ['visual', 'written'], targets: ['form'], maxLevel: 'A2',
    desc: 'Sempre com contexto e áudio: você recupera pela colocação, as letras só confirmam a grafia.',
    build(ctx) {
      const qs = [];
      ctx.items.forEach(it => {
        const cz = clozeOf(it);
        const w = singleWords(it).sort((a, b) => b.length - a.length)[0];
        if (!cz || !w || w.length < 4) return;
        qs.push({ item: it, ctx: cz.gapped, answer: w, scrambled: shuffle(w.toUpperCase().split('')).join(' ') });
      });
      if (qs.length < 2) return null;
      return { questions: shuffle(qs).slice(0, 4) };
    },
    render(root, p, api) {
      runSequence(root, p.questions, api, (r, q, next, a) => {
        r.append(el('div', { class: 'row', style: { marginBottom: '10px' } }, [
          el('div', { class: 'ex-prompt', style: { margin: 0, flex: '1' }, text: q.ctx }),
          audioBtn(q.item.form)
        ]));
        r.append(el('div', { class: 'item-pattern', style: { fontSize: '18px', letterSpacing: '.28em' }, text: q.scrambled }));
        const inp = el('input', { class: 'txt-inp', style: { marginTop: '12px' }, placeholder: 'digite a palavra', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
        r.append(inp); inp.focus();
        const acts = el('div', { class: 'row', style: { marginTop: '12px' } });
        const btn = el('button', { class: 'btn primary', text: 'Verificar' });
        acts.append(btn); r.append(acts);
        const go = () => {
          const res = answerMatch(inp.value, q.answer);
          const ok = res === 'exact';
          a.attempt({ lexId: q.item.id, ok, mech: 'anagram', retrieval: 'R2' });
          inp.classList.add(ok ? 'correct' : 'wrong'); inp.disabled = true;
          r.append(fbBox(ok ? 'ok' : 'bad', (ok ? '✅ ' : '❌ Era ') + '<b>' + esc(q.answer) + '</b>'));
          btn.remove(); acts.append(el('button', { class: 'btn primary', text: 'Continuar →', onclick: next }));
        };
        btn.addEventListener('click', go);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
      }, 'anagram', 'R2');
    }
  };

  const gap_fill_bank = {
    id: 'gap_fill_bank', name: 'Completar com banco', icon: '🧰', R: 'R2',
    channel: ['visual', 'written'], targets: ['meaning', 'collocation'],
    desc: 'Banco com 2 itens a mais que as lacunas — as últimas não se resolvem sozinhas.',
    build(ctx) {
      const cz = ctx.items.map(clozeOf).filter(Boolean).slice(0, 6);
      if (cz.length < 3) return null;
      const extras = shuffle(Content.allLex().filter(i => !ctx.items.find(x => x.id === i.id) && i.level === ctx.level)).slice(0, 2).map(i => i.form);
      return { gaps: cz, bank: shuffle(cz.map(c => c.answer).concat(extras)) };
    },
    render(root, p, api) {
      let filled = 0, correct = 0, sel = null;
      const bank = el('div', { class: 'tokens', style: { marginBottom: '16px' } });
      p.bank.forEach(w => {
        const t = el('button', { class: 'tok', text: w });
        t.addEventListener('click', () => {
          if (t.classList.contains('used')) return;
          bank.querySelectorAll('.tok').forEach(x => x.classList.remove('sel'));
          if (sel === t) { sel = null; return; }
          sel = t; t.classList.add('sel'); Speech.speak(w, { rate: .9 });
        });
        bank.append(t);
      });
      root.append(bank);
      const list = el('div', { class: 'grid', style: { gap: '12px' } });
      p.gaps.forEach(g => {
        const line = el('div', { class: 'card tight', style: { cursor: 'pointer' } });
        const txt = el('div', { class: 'reading', style: { fontSize: '15.5px', margin: 0 }, text: g.gapped });
        line.append(txt);
        if (g.pt) line.append(el('div', { class: 'small muted', style: { marginTop: '4px' }, text: g.pt }));
        let tries = 0;
        line.addEventListener('click', () => {
          if (line.dataset.done || !sel) return;
          const chosen = sel.textContent;
          const ok = normalize(chosen) === normalize(g.answer);
          api.attempt({ lexId: g.item.id, ok, mech: 'gap_fill_bank', retrieval: 'R2' });

          if (!ok) {
            // a palavra volta ao banco: erro não consome a peça nem trava a lacuna
            tries++;
            sel.classList.remove('sel');
            sel = null;
            line.classList.add('shake');
            line.style.borderColor = 'var(--bad)';
            setTimeout(() => { line.classList.remove('shake'); line.style.borderColor = ''; }, 700);
            return;
          }

          line.dataset.done = '1';
          sel.classList.add('used'); sel.classList.remove('sel'); sel = null;
          filled++; if (tries === 0) correct++;
          txt.innerHTML = esc(g.sentence).replace(esc(g.answer), '<b class="right">' + esc(chosen) + '</b>');
          line.style.cursor = 'default';
          Speech.speak(g.sentence, { rate: .9 });
          if (filled === p.gaps.length) setTimeout(() => api.finish(correct, p.gaps.length), 600);
        });
        list.append(line);
      });
      root.append(list);
      root.append(el('div', { class: 'small muted', style: { marginTop: '10px' }, text: 'Toque numa palavra do banco e depois na frase.' }));
    }
  };

  const sorting = {
    id: 'sorting', name: 'Categorizar', icon: '🗂️', R: 'R2',
    channel: ['visual'], targets: ['pragmatic_use'],
    desc: 'Construir consciência de sistema: registro, função, fonologia.',
    build(ctx) {
      if (ctx.mod.sorting) return ctx.mod.sorting;
      const byReg = {};
      ctx.items.forEach(i => { if (i.register) (byReg[i.register] = byReg[i.register] || []).push(i); });
      const keys = Object.keys(byReg).filter(k => byReg[k].length);
      if (keys.length < 2) return null;
      const LBL = { very_informal: 'Muito informal', informal: 'Informal', neutral: 'Neutro', formal: 'Formal', very_formal: 'Muito formal' };
      return {
        title: 'Classifique por registro',
        bins: keys.map(k => ({ key: k, label: LBL[k] || k })),
        tokens: shuffle(keys.flatMap(k => byReg[k].map(i => ({ text: i.form, bin: k, lexId: i.id }))))
      };
    },
    render(root, p, api) {
      let placed = 0, correct = 0, sel = null;
      root.append(el('div', { class: 'ex-prompt', text: p.title || 'Arraste cada item para a caixa certa' }));
      const pool = el('div', { class: 'tokens', style: { marginBottom: '14px' } });
      p.tokens.forEach(t => {
        const b = el('button', { class: 'tok', text: t.text });
        b._t = t;
        b.addEventListener('click', () => {
          pool.querySelectorAll('.tok').forEach(x => x.classList.remove('sel'));
          if (sel === b) { sel = null; return; }
          sel = b; b.classList.add('sel'); Speech.speak(t.text, { rate: .9 });
        });
        pool.append(b);
      });
      root.append(pool);
      const bins = el('div', { class: 'bins' });
      p.bins.forEach(bn => {
        const box = el('div', { class: 'bin' }, [el('h4', { text: bn.label })]);
        const items = el('div', { class: 'bin-items' }); box.append(items);
        box.addEventListener('click', () => {
          if (!sel) return;
          const t = sel._t, ok = t.bin === bn.key;
          placed++; if (ok) correct++;
          api.attempt({ lexId: t.lexId, ok, mech: 'sorting', retrieval: 'R2' });
          items.append(el('div', { class: 'pill ' + (ok ? 'ok' : 'bad'), text: t.text + (ok ? '' : ' ✗') }));
          sel.remove(); sel = null;
          if (placed === p.tokens.length) setTimeout(() => api.finish(correct, p.tokens.length), 500);
        });
        bins.append(box);
      });
      root.append(bins);
    }
  };

  const crossword = {
    id: 'crossword', name: 'Palavras cruzadas', icon: '⬛', R: 'R2',
    channel: ['visual', 'written'], targets: ['meaning', 'collocation'], minLevel: 'A2',
    desc: 'Pistas são colocações incompletas — vira treino colocacional.',
    build(ctx) {
      const cand = [];
      ctx.items.forEach(i => {
        const cz = clozeOf(i);
        singleWords(i).forEach(w => {
          if (w.length >= 3 && w.length <= 10 && !cand.find(c => c.w === w.toUpperCase()))
            cand.push({ w: w.toUpperCase(), clue: (cz ? cz.gapped : (i.meaning_en || i.meaning_pt)), item: i });
        });
      });
      if (cand.length < 4) return null;
      const words = shuffle(cand).slice(0, 8).sort((a, b) => b.w.length - a.w.length);
      const N = 15;
      const grid = Array.from({ length: N }, () => new Array(N).fill(null));
      const placed = [];
      function canPlace(w, r, c, dir) {
        for (let k = 0; k < w.length; k++) {
          const rr = dir === 'H' ? r : r + k, cc = dir === 'H' ? c + k : c;
          if (rr < 0 || cc < 0 || rr >= N || cc >= N) return false;
          const cur = grid[rr][cc];
          if (cur && cur !== w[k]) return false;
          if (!cur) { // vizinhos laterais precisam estar livres
            if (dir === 'H') { if ((rr > 0 && grid[rr - 1][cc]) || (rr < N - 1 && grid[rr + 1][cc])) return false; }
            else { if ((cc > 0 && grid[rr][cc - 1]) || (cc < N - 1 && grid[rr][cc + 1])) return false; }
          }
        }
        const br = dir === 'H' ? r : r - 1, bc = dir === 'H' ? c - 1 : c;
        const ar = dir === 'H' ? r : r + w.length, ac = dir === 'H' ? c + w.length : c;
        if (br >= 0 && bc >= 0 && grid[br] && grid[br][bc]) return false;
        if (ar < N && ac < N && grid[ar] && grid[ar][ac]) return false;
        return true;
      }
      function put(o, r, c, dir) {
        for (let k = 0; k < o.w.length; k++) { const rr = dir === 'H' ? r : r + k, cc = dir === 'H' ? c + k : c; grid[rr][cc] = o.w[k]; }
        placed.push(Object.assign({}, o, { r, c, dir }));
      }
      put(words[0], 7, Math.max(0, 7 - Math.floor(words[0].w.length / 2)), 'H');
      for (let i = 1; i < words.length; i++) {
        const o = words[i]; let done = false;
        for (const pw of shuffle(placed)) {
          for (let a = 0; a < pw.w.length && !done; a++) {
            for (let b = 0; b < o.w.length && !done; b++) {
              if (pw.w[a] !== o.w[b]) continue;
              const dir = pw.dir === 'H' ? 'V' : 'H';
              const r = pw.dir === 'H' ? pw.r - b : pw.r + a;
              const c = pw.dir === 'H' ? pw.c + a : pw.c - b;
              if (canPlace(o.w, r, c, dir)) { put(o, r, c, dir); done = true; }
            }
          }
          if (done) break;
        }
      }
      if (placed.length < 4) return null;
      let minR = N, maxR = 0, minC = N, maxC = 0;
      placed.forEach(p2 => {
        const er = p2.dir === 'V' ? p2.r + p2.w.length - 1 : p2.r, ec = p2.dir === 'H' ? p2.c + p2.w.length - 1 : p2.c;
        minR = Math.min(minR, p2.r); maxR = Math.max(maxR, er); minC = Math.min(minC, p2.c); maxC = Math.max(maxC, ec);
      });
      placed.forEach(p2 => { p2.r -= minR; p2.c -= minC; });
      return { words: placed, rows: maxR - minR + 1, cols: maxC - minC + 1 };
    },
    render(root, p, api) {
      const cellMap = {};
      p.words.forEach((w, i) => { w.n = i + 1; });
      // numeração por posição
      const starts = {};
      p.words.sort((a, b) => a.r - b.r || a.c - b.c).forEach((w, i) => { starts[w.r + ',' + w.c] = starts[w.r + ',' + w.c] || (i + 1); });
      let num = 0; const numAt = {};
      for (let r = 0; r < p.rows; r++) for (let c = 0; c < p.cols; c++) {
        if (p.words.some(w => w.r === r && w.c === c)) { num++; numAt[r + ',' + c] = num; }
      }
      const g = el('div', { class: 'cw-grid', style: { gridTemplateColumns: 'repeat(' + p.cols + ',34px)' } });
      const active = {};
      for (let r = 0; r < p.rows; r++) for (let c = 0; c < p.cols; c++) {
        const inW = p.words.filter(w => w.dir === 'H' ? (w.r === r && c >= w.c && c < w.c + w.w.length) : (w.c === c && r >= w.r && r < w.r + w.w.length));
        const cell = el('div', { class: 'cw-c' + (inW.length ? '' : ' blk') });
        if (inW.length) {
          const w0 = inW[0];
          const idx = w0.dir === 'H' ? c - w0.c : r - w0.r;
          const inp = el('input', { maxlength: '1', 'data-r': r, 'data-c': c });
          inp.dataset.ans = w0.w[idx];
          inp.addEventListener('input', () => {
            inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, '');
            if (inp.value) {
              const nx = g.querySelector('input[data-r="' + r + '"][data-c="' + (c + 1) + '"]') || g.querySelector('input[data-r="' + (r + 1) + '"][data-c="' + c + '"]');
              nx && nx.focus();
            }
          });
          cell.append(inp);
          if (numAt[r + ',' + c]) cell.append(el('span', { class: 'cw-n', text: numAt[r + ',' + c] }));
          cellMap[r + ',' + c] = inp;
        }
        g.append(cell);
      }
      const clues = el('div', { class: 'grid', style: { gap: '8px', marginTop: '16px' } });
      ['H', 'V'].forEach(d => {
        const ws = p.words.filter(w => w.dir === d);
        if (!ws.length) return;
        clues.append(el('h3', { text: d === 'H' ? 'Horizontais' : 'Verticais', style: { marginTop: '10px' } }));
        ws.forEach(w => clues.append(el('div', { class: 'small' }, [
          el('b', { text: (numAt[w.r + ',' + w.c] || '?') + '. ' }), el('span', { text: w.clue + '  (' + w.w.length + ')' })
        ])));
      });
      root.append(el('div', { style: { overflowX: 'auto' } }, [g]), clues);
      const acts = el('div', { class: 'row', style: { marginTop: '16px' } });
      const btn = el('button', { class: 'btn primary', text: 'Verificar' });
      acts.append(btn, el('button', { class: 'btn ghost sm', text: 'Revelar', onclick: () => { Object.values(cellMap).forEach(i => { i.value = i.dataset.ans; i.classList.add('ok'); }); } }));
      root.append(acts);
      btn.addEventListener('click', () => {
        let ok = 0, tot = 0;
        Object.values(cellMap).forEach(i => { tot++; if (i.value === i.dataset.ans) { ok++; i.classList.add('ok'); } });
        p.words.forEach(w => {
          let all = true;
          for (let k = 0; k < w.w.length; k++) {
            const rr = w.dir === 'H' ? w.r : w.r + k, cc = w.dir === 'H' ? w.c + k : w.c;
            if (cellMap[rr + ',' + cc].value !== w.w[k]) all = false;
          }
          api.attempt({ lexId: w.item.id, ok: all, mech: 'crossword', retrieval: 'R2' });
        });
        root.append(fbBox(ok === tot ? 'ok' : 'bad', ok + ' de ' + tot + ' letras corretas.'));
        btn.remove();
        acts.append(el('button', { class: 'btn primary', text: 'Continuar →', onclick: () => api.finish(ok, tot) }));
      });
    }
  };

  /* =======================================================
     GRUPO C — Recuperação livre (R3)
     ======================================================= */

  const cloze_free = {
    id: 'cloze_free', name: 'Completar sem banco', icon: '✏️', R: 'R3',
    channel: ['written'], targets: ['form', 'meaning'],
    desc: 'O exercício de maior valor por minuto. Recuperação livre = efeito de teste pleno.',
    build(ctx) {
      const cz = ctx.items.map(clozeOf).filter(Boolean);
      if (cz.length < 2) return null;
      return { questions: shuffle(cz).slice(0, 5) };
    },
    render(root, p, api) {
      runSequence(root, p.questions, api, (r, q, next, a) => {
        r.append(el('div', { class: 'row', style: { marginBottom: '6px' } }, [
          el('div', { class: 'ex-prompt', style: { margin: 0, flex: 1 }, text: q.gapped }),
          audioBtn(q.sentence)
        ]));
        if (q.pt) r.append(el('div', { class: 'small muted', style: { marginBottom: '10px' }, text: q.pt }));
        const inp = el('input', { class: 'txt-inp', placeholder: 'complete a lacuna', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
        r.append(inp); setTimeout(() => inp.focus(), 60);
        const acts = el('div', { class: 'row', style: { marginTop: '12px' } });
        const btn = el('button', { class: 'btn primary', text: 'Verificar' });
        const hint = el('button', {
          class: 'btn ghost sm', text: '💡 Dica', onclick: () => {
            inp.placeholder = q.answer[0] + '…' + ' (' + q.answer.length + ' caracteres)';
            hint.disabled = true;
          }
        });
        acts.append(btn, hint); r.append(acts);
        const go = () => {
          const res = answerMatch(inp.value, q.answer, q.item.accept);
          const ok = res !== 'no';
          a.attempt({ lexId: q.item.id, ok, mech: 'cloze_free', retrieval: 'R3' });
          inp.classList.add(ok ? 'correct' : 'wrong'); inp.disabled = true;
          Speech.speak(q.sentence, { rate: .9 });
          r.append(fbBox(ok ? 'ok' : 'bad',
            (ok ? (res === 'close' ? '✅ Quase — a grafia certa é ' : '✅ ') : '❌ Era ') + '<b>' + esc(q.answer) + '</b>' +
            (q.item.usage_note && !ok ? '<br><span class="small">' + esc(q.item.usage_note) + '</span>' : '')));
          btn.remove(); hint.remove();
          acts.append(el('button', { class: 'btn primary', text: 'Continuar →', onclick: next }));
        };
        btn.addEventListener('click', go);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
      }, 'cloze_free', 'R3');
    }
  };

  const dictation = {
    id: 'dictation', name: 'Ditado', icon: '👂', R: 'R3',
    channel: ['auditory', 'written'], targets: ['form'],
    desc: 'Percepção + segmentação + ortografia + gramática ao mesmo tempo. Subestimadíssimo.',
    build(ctx) {
      const src = [];
      ctx.items.forEach(it => { const ex = exampleWith(it); if (ex && U.wordCount(ex.en) <= 12) src.push({ text: ex.en, item: it, pt: ex.pt }); });
      if (src.length < 2) return null;
      return { questions: shuffle(src).slice(0, 4) };
    },
    render(root, p, api) {
      runSequence(root, p.questions, api, (r, q, next, a) => {
        r.append(el('div', { class: 'ex-prompt', text: 'Ouça e escreva exatamente o que você ouviu.' }));
        const ctrls = el('div', { class: 'row', style: { marginBottom: '12px' } }, [
          el('button', { class: 'btn', text: '🔊 Ouvir', onclick: () => Speech.speak(q.text, { rate: .95 }) }),
          speedBtn(q.text)
        ]);
        r.append(ctrls);
        Speech.speak(q.text, { rate: .95 });
        const inp = el('textarea', { class: 'txt-inp', style: { minHeight: '80px' }, placeholder: 'escreva aqui…', autocapitalize: 'off', spellcheck: 'false' });
        r.append(inp); setTimeout(() => inp.focus(), 60);
        const acts = el('div', { class: 'row', style: { marginTop: '12px' } });
        const btn = el('button', { class: 'btn primary', text: 'Verificar' });
        acts.append(btn); r.append(acts);
        btn.addEventListener('click', () => {
          const given = U.words(normalize(inp.value)), want = U.words(normalize(q.text));
          let hits = 0; want.forEach((w, i) => { if (given[i] === w) hits++; });
          const ok = hits === want.length;
          a.attempt({ lexId: q.item.id, ok, mech: 'dictation', retrieval: 'R3' });
          const diff = want.map((w, i) => given[i] === w ? '<span class="right">' + esc(w) + '</span>' : '<span class="wrong">' + esc(given[i] || '—') + '</span> <b>' + esc(w) + '</b>').join(' ');
          r.append(fbBox(ok ? 'ok' : 'bad', (ok ? '✅ Perfeito.' : '❌ ' + hits + '/' + want.length + ' palavras') + '<br>' + diff));
          inp.disabled = true; btn.remove();
          acts.append(el('button', { class: 'btn primary', text: 'Continuar →', onclick: next }));
        });
      }, 'dictation', 'R3');
    }
  };

  const listening_quiz = {
    id: 'listening_quiz', name: 'Listening quiz', icon: '🎧', R: 'R3',
    channel: ['auditory'], targets: ['meaning', 'pragmatic_use'],
    desc: 'Compreensão global e inferência — só pelo áudio, sem transcrição.',
    build(ctx) {
      const qs = [];
      ctx.items.forEach(it => {
        const ex = exampleWith(it);
        if (!ex || !it.meaning_pt) return;
        const others = shuffle(ctx.items.filter(x => x.id !== it.id && x.meaning_pt)).slice(0, 3);
        if (others.length < 2) return;
        qs.push({
          item: it, audio: ex.en,
          stem: 'O que a pessoa quer dizer?',
          correct: it.meaning_pt,
          options: shuffle([{ text: it.meaning_pt, ok: true }].concat(others.map(o => ({ text: o.meaning_pt, ok: false }))))
        });
      });
      if (qs.length < 2) return null;
      return { questions: shuffle(qs).slice(0, 4) };
    },
    render(root, p, api) {
      runSequence(root, p.questions, api, (r, q, next, a) => {
        r.append(el('div', { class: 'row', style: { marginBottom: '14px' } }, [
          el('button', { class: 'btn', text: '🔊 Ouvir de novo', onclick: () => Speech.speak(q.audio, { rate: .95 }) }),
          speedBtn(q.audio)
        ]));
        Speech.speak(q.audio, { rate: .95 });
        renderMCQ(r, q, next, a, 'listening_quiz', 'R3');
      }, 'listening_quiz', 'R3');
    }
  };

  const idea_translation = {
    id: 'idea_translation', name: 'Tradução de ideia', icon: '💭', R: 'R3',
    channel: ['written'], targets: ['pragmatic_use'], minLevel: 'A2',
    desc: 'Traduzir a intenção, nunca a frase. Frase a frase treina justamente a interferência.',
    build(ctx) {
      const src = (ctx.mod.sentence_builders || []).filter(s => s.situation_pt);
      if (src.length < 2) return null;
      return { questions: shuffle(src).slice(0, 4) };
    },
    render(root, p, api) {
      runSequence(root, p.questions, api, (r, q, next, a) => {
        r.append(el('div', { class: 'note info', html: '<b>Situação:</b> ' + esc(q.situation_pt) }));
        // dica fechada: ver o chunk antes de tentar transforma recuperação em cópia
        if (q.must_use) {
          const it = Content.lex(q.must_use);
          if (it) {
            const hintBox = el('div', { class: 'row', style: { marginTop: '10px' } });
            hintBox.append(el('button', {
              class: 'btn sm', text: '💡 Ver dica',
              onclick: () => U.clear(hintBox).append(
                el('span', { class: 'pill', text: 'use: ' + it.form }), audioBtn(it.form),
                el('span', { class: 'small muted', text: it.meaning_pt || '' })
              )
            }));
            r.append(hintBox);
          }
        }
        const inp = el('textarea', { class: 'txt-inp', style: { marginTop: '12px' }, placeholder: 'o que você diria em inglês?' });
        r.append(inp); setTimeout(() => inp.focus(), 60);
        const acts = el('div', { class: 'row', style: { marginTop: '12px' } });
        const btn = el('button', { class: 'btn primary', text: 'Comparar com os modelos' });
        acts.append(btn); r.append(acts);
        btn.addEventListener('click', () => {
          const txt = inp.value;
          const need = q.must_use ? Content.lex(q.must_use) : null;
          const used = need ? U.chunkUsed(txt, need) : true;
          const ok = U.wordCount(txt) > 1 && used;
          a.attempt({ lexId: q.must_use, ok, mech: 'idea_translation', retrieval: 'R3' });
          if (need && !used) r.append(fbBox('bad', '❌ Faltou usar <b>' + esc(need.form) + '</b>.'));
          else r.append(fbBox('ok', '✅ Compare com as respostas-modelo abaixo. Igual não precisa ser — natural, sim.'));
          r.append(el('div', { class: 'grid', style: { gap: '8px', marginTop: '10px' } },
            (q.models || []).map(m => el('div', { class: 'card tight row' }, [el('span', { style: { flex: 1 }, text: m }), audioBtn(m)]))));
          inp.disabled = true; btn.remove();
          acts.append(el('button', { class: 'btn primary', text: 'Continuar →', onclick: next }));
        });
      }, 'idea_translation', 'R3');
    }
  };

  const error_detection = {
    id: 'error_detection', name: 'Caça ao erro', icon: '🕵️', R: 'R3',
    channel: ['visual'], targets: ['form'],
    desc: 'Erros reais de brasileiros, tirados da matriz de interferência. Proporção 1 errada : 3 certas.',
    build(ctx) {
      const traps = (ctx.mod.l1 || []).filter(t => t.wrong && t.correct_forms && t.correct_forms.length);
      if (!traps.length) return null;
      const qs = traps.map(t => {
        const rights = shuffle(Content.allLex().filter(i => i.level === ctx.level && i.examples && i.examples.length))
          .slice(0, 3).map(i => i.examples[0].en);
        const opts = shuffle([{ text: t.wrong, bad: true, trap: t }].concat(rights.map(x => ({ text: x, bad: false }))));
        return { trap: t, options: opts };
      });
      return { questions: qs.slice(0, 3) };
    },
    render(root, p, api) {
      runSequence(root, p.questions, api, (r, q, next, a) => {
        r.append(el('div', { class: 'ex-prompt', text: 'Uma destas frases tem um erro típico de brasileiro. Qual?' }));
        const opts = el('div', { class: 'opts' });
        q.options.forEach((o, i) => {
          const b = el('button', { class: 'opt' }, [el('span', { class: 'k', text: 'ABCD'[i] }), el('span', { text: o.text })]);
          b.addEventListener('click', () => {
            if (opts.dataset.locked) return; opts.dataset.locked = '1';
            Array.from(opts.children).forEach(c => c.disabled = true);
            b.classList.add(o.bad ? 'correct' : 'wrong');
            if (!o.bad) Array.from(opts.children).forEach(c => { if (c.textContent.includes(q.trap.wrong)) c.classList.add('correct'); });
            a.attempt({ ok: !!o.bad, mech: 'error_detection', retrieval: 'R3', l1Id: q.trap.id });
            r.append(fbBox(o.bad ? 'ok' : 'bad',
              '<div><span class="wrong">' + esc(q.trap.wrong) + '</span> → <span class="right">' + esc(q.trap.correct_forms[0]) + '</span></div>' +
              '<div class="small" style="margin-top:6px">' + esc(q.trap.why_pt || '') + '</div>'));
            Speech.speak(q.trap.correct_forms[0], { rate: .9 });
            r.append(el('div', { class: 'row', style: { marginTop: '12px' } }, [el('button', { class: 'btn primary', text: 'Continuar →', onclick: next })]));
          });
          opts.append(b);
        });
        r.append(opts);
      }, 'error_detection', 'R3');
    }
  };

  const dictogloss = {
    id: 'dictogloss', name: 'Dictogloss', icon: '🧾', R: 'R3',
    channel: ['auditory', 'written'], targets: ['meaning'], minLevel: 'B1',
    desc: 'Ouça 2–3 vezes, anote palavras-chave, reescreva com suas palavras. Input + noticing + output.',
    build(ctx) {
      const t = ctx.mod.text;
      if (!t || !t.body || !t.body.length) return null;
      const para = t.body.find(x => U.wordCount(x) >= 25 && U.wordCount(x) <= 90) || t.body[0];
      if (U.wordCount(para) < 20) return null;
      return { text: para.replace(/\[\[(.+?)\]\]/g, '$1'), keys: ctx.items.slice(0, 5).map(i => i.form) };
    },
    render(root, p, api) {
      let plays = 0;
      root.append(el('div', { class: 'ex-prompt', text: 'Ouça até 3 vezes. Anote palavras-chave. Depois reescreva o conteúdo com as suas palavras — não precisa ser igual.' }));
      const play = el('button', { class: 'btn', text: '🔊 Ouvir (3 restantes)' });
      play.addEventListener('click', () => {
        if (plays >= 3) return;
        plays++; play.textContent = '🔊 Ouvir (' + (3 - plays) + ' restantes)';
        if (plays >= 3) play.disabled = true;
        Speech.speak(p.text, { rate: .92, long: true });
      });
      root.append(el('div', { class: 'row', style: { marginBottom: '12px' } }, [play]));
      const inp = el('textarea', { class: 'txt-inp', style: { minHeight: '150px' }, placeholder: 'reconstrua o texto…' });
      root.append(inp);
      const acts = el('div', { class: 'row', style: { marginTop: '12px' } });
      const btn = el('button', { class: 'btn primary', text: 'Comparar com o original' });
      acts.append(btn); root.append(acts);
      btn.addEventListener('click', () => {
        const given = U.normalizeLoose(inp.value);
        const hits = p.keys.filter(k => U.looseContains(given, U.normalizeLoose(k)));
        const ok = U.wordCount(inp.value) >= 15;
        api.attempt({ ok, mech: 'dictogloss', retrieval: 'R3' });
        root.append(fbBox(ok ? 'ok' : 'bad',
          'Você reusou <b>' + hits.length + ' de ' + p.keys.length + '</b> chunks-alvo.' +
          (hits.length ? '<br><span class="small">' + hits.map(esc).join(' · ') + '</span>' : '')));
        root.append(el('div', { class: 'card tight', style: { marginTop: '10px' } }, [
          el('div', { class: 'small muted', text: 'Original' }),
          el('div', { class: 'reading', style: { fontSize: '15px' }, text: p.text })
        ]));
        inp.disabled = true; btn.remove();
        acts.append(el('button', { class: 'btn primary', text: 'Continuar →', onclick: () => api.finish(ok ? 1 : 0, 1) }));
      });
    }
  };

  /* =======================================================
     GRUPO D — Sob pressão (R4)
     ======================================================= */

  const speed_round = {
    id: 'speed_round', name: 'Rodada relâmpago', icon: '⚡', R: 'R4',
    channel: ['visual', 'written'], targets: ['meaning'],
    desc: '60 segundos. Fluência é velocidade de acesso, não conhecimento.',
    build(ctx) {
      // só itens já estabelecidos (Doc 5 §D1: ≥3 revisões corretas)
      const pool = ctx.items.filter(i => {
        const st = Store.S.items[i.id];
        return st && st.history && st.history.filter(h => h.ok).length >= 3;
      });
      const use = pool.length >= 5 ? pool : ctx.items;
      if (use.length < 4) return null;
      return { items: shuffle(use), seconds: 60 };
    },
    render(root, p, api) {
      let i = 0, score = 0, tot = 0, left = p.seconds, timer;
      const bar = el('div', { class: 'timer' }, [el('i', { style: { width: '100%' } })]);
      const clock = el('div', { class: 'row', style: { justifyContent: 'space-between', marginBottom: '8px' } }, [
        el('b', { text: '⏱ ' + left + 's' }), el('b', { text: '0 pts' })
      ]);
      root.append(clock, bar);
      const stage = el('div', { style: { marginTop: '18px' } }); root.append(stage);
      timer = setInterval(() => {
        left--; clock.firstChild.textContent = '⏱ ' + left + 's';
        bar.firstChild.style.width = (left / p.seconds * 100) + '%';
        if (left <= 0) { clearInterval(timer); end(); }
      }, 1000);
      function end() { clearInterval(timer); U.clear(stage); api.finish(score, Math.max(tot, 1)); }
      function nextQ() {
        if (left <= 0) return end();
        const it = p.items[i % p.items.length]; i++;
        U.clear(stage);
        stage.append(el('div', { class: 'ex-prompt', style: { fontSize: '18px' }, text: it.meaning_pt || it.meaning_en }));
        const inp = el('input', { class: 'txt-inp', placeholder: 'em inglês…', autocomplete: 'off', spellcheck: 'false' });
        stage.append(inp); inp.focus();
        inp.addEventListener('keydown', e => {
          if (e.key !== 'Enter') return;
          tot++;
          // aceita também a forma sem o slot: "How about + [HORA]" → "how about"
          const ok = answerMatch(inp.value, it.form, (it.accept || []).concat(U.coreForms(it))) !== 'no';
          if (ok) score++;
          api.attempt({ lexId: it.id, ok, mech: 'speed_round', retrieval: 'R4' });
          clock.lastChild.textContent = score + ' pts';
          inp.classList.add(ok ? 'correct' : 'wrong');
          if (!ok) stage.append(el('div', { class: 'small', html: '→ <b>' + esc(it.form) + '</b>' }));
          setTimeout(nextQ, ok ? 220 : 900);
        });
      }
      nextQ();
    }
  };

  const chunk_sprint = {
    id: 'chunk_sprint', name: 'Chunk sprint', icon: '🏃', R: 'R4',
    channel: ['oral'], targets: ['pragmatic_use'], minLevel: 'A2',
    desc: '5 segundos para dizer o chunk certo. Na vida real não dá tempo de pensar.',
    build(ctx) {
      const its = ctx.items.filter(i => i.functions && i.functions.length && i.meaning_pt);
      const use = its.length >= 3 ? its : ctx.items.filter(i => i.meaning_pt);
      if (use.length < 3) return null;
      return { items: shuffle(use).slice(0, 6) };
    },
    render(root, p, api) {
      let i = 0, score = 0;
      const stage = el('div'); root.append(stage);
      function step() {
        if (i >= p.items.length) return api.finish(score, p.items.length);
        const it = p.items[i];
        U.clear(stage);
        stage.append(el('div', { class: 'ex-prompt', style: { fontSize: '18px' }, text: it.meaning_pt }));
        const bar = el('div', { class: 'timer' }, [el('i', { style: { width: '100%' } })]);
        stage.append(bar);
        let t = 5;
        const iv = setInterval(() => { t--; bar.firstChild.style.width = (t / 5 * 100) + '%'; if (t <= 0) { clearInterval(iv); reveal(); } }, 1000);
        const acts = el('div', { class: 'row', style: { marginTop: '16px' } });
        acts.append(el('button', { class: 'btn', text: '🎤 Já falei', onclick: () => { clearInterval(iv); reveal(); } }));
        stage.append(acts);
        function reveal() {
          U.clear(acts);
          stage.append(el('div', { class: 'card tight row', style: { marginTop: '12px' } },
            [el('b', { style: { flex: 1, fontSize: '17px' }, text: it.form }), audioBtn(it.form)]));
          Speech.speak(it.form, { rate: .95 });
          stage.append(el('div', { class: 'row', style: { marginTop: '14px' } }, [
            el('button', {
              class: 'btn ok', text: '✅ Acertei', onclick: () => {
                score++; api.attempt({ lexId: it.id, ok: true, mech: 'chunk_sprint', retrieval: 'R4' });
                Store.markModality(it.id, 'produced'); i++; step();
              }
            }),
            el('button', {
              class: 'btn bad', text: '❌ Não veio', onclick: () => {
                api.attempt({ lexId: it.id, ok: false, mech: 'chunk_sprint', retrieval: 'R4' }); i++; step();
              }
            })
          ]));
        }
      }
      step();
    }
  };

  /* =======================================================
     Motor de sequência genérico
     ======================================================= */
  function runSequence(root, questions, api, renderOne, mech, R) {
    let i = 0, score = 0;
    const stage = el('div');
    const counter = el('div', { class: 'small muted', style: { marginBottom: '10px' } });
    root.append(counter, stage);
    const before = () => Store.S.stats.correct;
    let baseline = before();
    function step() {
      if (i >= questions.length) return api.finish(score, questions.length);
      counter.textContent = (i + 1) + ' de ' + questions.length;
      U.clear(stage);
      baseline = before();
      renderOne(stage, questions[i], () => { if (before() > baseline) score++; i++; step(); }, api);
    }
    step();
  }

  /* =======================================================
     Catálogo e composição de sessão (Doc 5 §6)
     ======================================================= */
  const ALL = [match, collocation_match, mcq, memory, word_search, odd_one_out,
    word_order, anagram, gap_fill_bank, sorting, crossword,
    cloze_free, dictation, listening_quiz, idea_translation, error_detection, dictogloss,
    speed_round, chunk_sprint];
  const BY_ID = {}; ALL.forEach(m => BY_ID[m.id] = m);

  const RANK = { preA1: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
  function levelOk(mech, level) {
    const r = RANK[level] || 1;
    if (mech.minLevel && r < RANK[mech.minLevel]) return false;
    if (mech.maxLevel && r > RANK[mech.maxLevel] + 1) return false;
    return true;
  }

  /* Monta 3–5 atividades: R1 → R2 → R3, ≥1 R3, ≥1 auditiva, ≥1 produtiva,
     sem repetir mecânica, variando entre módulos consecutivos. */
  function compose(mod, items, level, avoid) {
    const ctx = { mod, items, level };
    const built = [];
    ALL.forEach(m => {
      if (!levelOk(m, level)) return;
      let payload = null;
      try { payload = m.build(ctx); } catch (e) { console.warn('build falhou', m.id, e); }
      if (payload) built.push({ mech: m, payload });
    });
    if (!built.length) return [];
    const byR = r => shuffle(built.filter(b => b.mech.R === r));
    const used = new Set();
    const out = [];
    const takeFrom = (arr, filter) => {
      for (const b of arr) {
        if (used.has(b.mech.id)) continue;
        if (avoid && avoid.includes(b.mech.id) && arr.length > 1) continue;
        if (filter && !filter(b)) continue;
        used.add(b.mech.id); out.push(b); return b;
      }
      return null;
    };
    takeFrom(byR('R1'));
    takeFrom(byR('R2'));
    takeFrom(byR('R3'));
    // garante canal auditivo
    if (!out.some(b => b.mech.channel.includes('auditory')))
      takeFrom(shuffle(built), b => b.mech.channel.includes('auditory'));
    // garante canal produtivo
    if (!out.some(b => b.mech.channel.some(c => c === 'written' || c === 'oral')))
      takeFrom(shuffle(built), b => b.mech.channel.some(c => c === 'written' || c === 'oral'));
    // garante ao menos 1 R3
    if (!out.some(b => b.mech.R === 'R3' || b.mech.R === 'R4'))
      takeFrom(byR('R3')) || takeFrom(byR('R4'));
    // completa até 4
    while (out.length < 4) { if (!takeFrom(shuffle(built))) break; }
    const ord = { R1: 1, R2: 2, R3: 3, R4: 4 };
    out.sort((a, b) => ord[a.mech.R] - ord[b.mech.R]);
    return out.slice(0, 5);
  }

  global.Exercises = { ALL, BY_ID, compose, audioBtn, speedBtn, SPEEDS, clozeOf, runSequence, renderMCQ, fbBox, exampleWith };
})(window);

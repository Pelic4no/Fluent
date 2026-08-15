/* =========================================================
   session.js — o player de módulo: as 14 seções do Documento 4
   Ordem fixa, justificada por carga cognitiva (Doc 1 §2.2):
   ativação → input → noticing → forma → prática → produção → SRS
   ========================================================= */
(function (global) {
  'use strict';
  const { el, esc, shuffle, pick, normalize, answerMatch } = U;
  const AB = () => Exercises.audioBtn;

  /* Obrigatoriedade por nível — Doc 4 §2 (✅ obrigatória, ⚪ condicional) */
  const REQUIRED = {
    //          preA1 A1  A2  B1  B2  C1
    warmup: ['R', 'R', 'R', 'R', 'O', 'O'],
    listening: ['R', 'R', 'R', 'R', 'R', 'R'],
    text: ['O', 'O', 'R', 'R', 'R', 'R'],
    comprehension: ['R', 'R', 'R', 'R', 'R', 'R'],
    noticing: ['R', 'R', 'R', 'R', 'R', 'R'],
    pronunciation: ['R', 'R', 'R', 'R', 'O', 'O'],
    grammar: ['O', 'R', 'R', 'R', 'O', 'O'],
    l1: ['R', 'R', 'R', 'R', 'R', 'O'],
    games: ['R', 'R', 'R', 'R', 'O', 'O'],
    builder: ['O', 'R', 'R', 'R', 'R', 'O'],
    shadowing: ['R', 'R', 'R', 'R', 'R', 'R'],
    production: ['O', 'O', 'R', 'R', 'R', 'R']
  };
  const LVI = { preA1: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

  let S = null;   // sessão corrente

  function start(moduleId, host, onExit) {
    const meta = Catalog.get(moduleId);
    const c = Content.get(moduleId);
    if (!c) { host.append(el('div', { class: 'card', text: 'Este módulo ainda não foi escrito.' })); return; }

    const level = meta.level;
    const li = LVI[level];
    const items = c.items || [];

    Store.moduleState(moduleId, true);
    Store.touchStreak();

    const stages = [];
    const add = (key, title, kicker, render, opt) => {
      const req = REQUIRED[key] ? REQUIRED[key][li] : 'R';
      if (opt && opt.skipIf && opt.skipIf()) return;
      if (req === 'O' && opt && opt.onlyIfRequired) return;
      stages.push({ key, title, kicker, render, optional: req === 'O' });
    };

    add('intro', 'Objetivos', 'Abertura · 30 s', renderIntro);
    if (c.warmup) add('warmup', 'Ativação', 'Abertura · 1 min', renderWarmup);
    if (c.audio) add('listening', 'Listening principal', 'Input · 3 min', renderListening);
    if (c.text) add('text', 'Texto principal', 'Input · 3 min', renderText);
    if (c.comprehension && c.comprehension.length) add('comprehension', 'Compreensão', 'Input · 2 min', renderComprehension);
    if (items.length) add('noticing', 'Noticing: chunks & collocations', 'Foco na forma · 2 min', renderNoticing);
    if (c.pronunciation) add('pronunciation', 'Pronúncia', 'Foco na forma · 2 min', renderPronunciation);
    if (c.grammar) add('grammar', 'Gramática em contexto', 'Foco na forma · 2 min', renderGrammar);
    if (c.l1 && c.l1.length) add('l1', 'Armadilha PT→EN', 'Foco na forma · 1 min', renderL1);
    if (items.length) add('games', 'Jogos e exercícios', 'Prática · 4 min', renderGames);
    if (c.sentence_builders && c.sentence_builders.length) add('builder', 'Construção de frases', 'Prática · 2 min', renderBuilder);
    if (c.shadowing) add('shadowing', 'Shadowing', 'Produção · 2 min', renderShadowing);
    if (c.production) add('production', 'Tarefa de produção', 'Produção · 3 min', renderProduction);
    add('closing', 'Fechamento', 'Consolidação · 30 s', renderClosing);

    S = {
      moduleId, meta, c, level, items, host, onExit,
      i: 0, stages, startedAt: Date.now(),
      score: { correct: 0, total: 0 }, xp: 0,
      listened: 0, gamesXP: 0
    };

    // itens vistos entram no repositório do aluno
    items.forEach(it => Store.itemState(it.id, true));
    Store.save();

    draw();
  }

  /* ---------- Chassis ---------- */
  function draw() {
    const host = U.clear(S.host);
    const wrap = el('div', { class: 'player' });

    const top = el('div', { class: 'pl-top' });
    const head = el('div', { class: 'row', style: { marginBottom: '10px' } }, [
      el('button', { class: 'btn sm ghost', text: '← Sair', onclick: () => confirmExit() }),
      el('div', { style: { flex: 1, minWidth: 0 } }, [
        el('div', { style: { fontWeight: 700, fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }, text: S.meta.titleEn }),
        el('div', { class: 'small muted', text: S.meta.id + ' · ' + Catalog.LEVEL_LABEL[S.level] })
      ]),
      el('span', { class: 'pill', text: (S.i + 1) + '/' + S.stages.length })
    ]);
    const steps = el('div', { class: 'steps' });
    S.stages.forEach((st, k) => steps.append(el('i', { class: k < S.i ? 'done' : k === S.i ? 'cur' : '' })));
    top.append(head, steps);

    const stage = el('div', { class: 'pl-stage' });
    const cur = S.stages[S.i];
    stage.append(el('div', { class: 'stage-kicker', text: cur.kicker }));
    stage.append(el('h1', { style: { fontSize: '23px', marginBottom: '16px' }, text: cur.title }));
    const body = el('div');
    stage.append(body);

    const nav = el('div', { class: 'pl-nav' });
    stage.append(nav);

    wrap.append(top, stage);
    host.append(wrap);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    cur.render(body, nav);
  }

  function nextBtn(nav, label, cb) {
    const b = el('button', {
      class: 'btn primary lg', style: { flex: 1 }, text: label || 'Continuar →',
      onclick: () => { Speech.stop(); if (cb) cb(); advance(); }
    });
    nav.append(b);
    return b;
  }
  function advance() {
    if (S.i < S.stages.length - 1) { S.i++; draw(); }
    else finish();
  }
  function confirmExit() {
    Speech.stop();
    UI.modal({
      title: 'Sair do módulo?', body: 'Seu progresso nas seções já feitas fica salvo, mas o módulo não será marcado como concluído.',
      actions: [
        { label: 'Continuar estudando', class: 'btn primary' },
        { label: 'Sair', class: 'btn bad', onClick: () => { S.onExit && S.onExit(); } }
      ]
    });
  }

  function award(n, why) {
    S.xp += n;
    Store.addXP(n, why);
  }

  /* =======================================================
     1. Cabeçalho e objetivos
     ======================================================= */
  function renderIntro(b, nav) {
    const c = S.c, m = S.meta;
    b.append(el('div', { class: 'row wrap', style: { marginBottom: '14px' } }, [
      el('span', { class: 'pill lv', text: Catalog.LEVEL_LABEL[S.level] }),
      el('span', { class: 'pill ' + (m.track === 'core' ? 'core' : 'elective'), text: m.track === 'core' ? 'Trilha central' : 'Eletiva' }),
      el('span', { class: 'pill', text: Catalog.CATS[m.cat].name }),
      el('span', { class: 'pill', text: '⏱ ' + (c.minutes || 16) + ' min' }),
      el('span', { class: 'pill', text: '★'.repeat(c.difficulty || 2) })
    ]));
    b.append(el('div', { class: 'sub', text: m.titlePt }));

    b.append(el('h3', { text: 'Ao final deste módulo, eu consigo:' }));
    const list = el('div', { class: 'grid', style: { gap: '9px', marginBottom: '18px' } });
    (c.objectives || []).forEach(o => list.append(el('div', { class: 'card tight row' }, [
      el('span', { style: { fontSize: '18px' }, text: '✓' }),
      el('div', { style: { flex: 1 } }, [
        el('div', { style: { fontWeight: 620 }, text: o.en }),
        el('div', { class: 'small muted', text: o.pt })
      ]),
      el('span', { class: 'pill ghost', text: skillLabel(o.skill) })
    ])));
    b.append(list);

    if (S.meta.prereq) b.append(el('div', { class: 'note info', html: '<b>Pressupõe:</b> ' + esc(S.meta.prereq) }));

    b.append(el('h3', { style: { marginTop: '18px' }, text: 'Os ' + S.items.length + ' chunks-alvo' }));
    b.append(el('div', { class: 'row wrap' }, S.items.map(i => el('span', { class: 'pill ghost', text: i.form }))));
    b.append(el('div', { class: 'small muted', style: { marginTop: '8px' }, text: 'Sem definição por enquanto — o significado vem do contexto.' }));

    const rec = Content.recycled(S.moduleId);
    if (rec.length) b.append(el('div', { class: 'note ok', style: { marginTop: '14px' }, html: '♻️ <b>' + rec.length + ' itens reciclados</b> de módulos anteriores aparecem no texto (' + Content.recyclingPct(S.moduleId) + '% do total).' }));

    nextBtn(nav, 'Começar →');
  }
  function skillLabel(s) {
    return ({
      listening: 'listening', reading: 'reading', speaking_production: 'fala',
      speaking_interaction: 'interação', writing: 'escrita', mediation: 'mediação', online_interaction: 'online'
    })[s] || s || '';
  }

  /* =======================================================
     2. Ativação
     ======================================================= */
  function renderWarmup(b, nav) {
    const w = S.c.warmup;
    b.append(el('div', { class: 'ex-prompt', text: w.prompt_pt || w.prompt_en }));
    if (w.prompt_en && w.prompt_pt) b.append(el('div', { class: 'small muted', style: { marginBottom: '14px' }, text: w.prompt_en }));
    if (w.options && w.options.length) {
      const opts = el('div', { class: 'opts' });
      w.options.forEach((o, i) => {
        const btn = el('button', { class: 'opt' }, [el('span', { class: 'k', text: 'ABCDE'[i] }), el('span', { text: o })]);
        btn.addEventListener('click', () => {
          opts.querySelectorAll('.opt').forEach(x => x.classList.remove('sel'));
          btn.classList.add('sel');
        });
        opts.append(btn);
      });
      b.append(opts);
    } else {
      b.append(el('textarea', { class: 'txt-inp', placeholder: 'responda em uma frase (não vale nota — é só para ativar o assunto)' }));
    }
    b.append(el('div', { class: 'small muted', style: { marginTop: '12px' }, text: 'Warm-up não ensina nada. Serve para abrir o esquema mental antes do input.' }));
    nextBtn(nav, 'Ir para o listening →', () => award(5, 'ativação'));
  }

  /* =======================================================
     3. Listening principal
     ======================================================= */
  function renderListening(b, nav) {
    const a = S.c.audio;
    const lines = a.lines || [{ speaker: '', text: (S.c.text && S.c.text.body || []).join(' ') }];
    let rate = 1, showTranscript = false, playing = false, stopFlag = false;

    b.append(el('div', { class: 'row wrap', style: { marginBottom: '14px' } }, [
      el('span', { class: 'pill', text: '🗣 ' + (a.accent === 'BrE' ? 'Britânico' : a.accent === 'AmE' ? 'Americano' : a.accent || 'Americano') }),
      el('span', { class: 'pill', text: '🎙 ' + (a.speakers || lines.length > 1 ? 'diálogo' : 'monólogo') }),
      el('span', { class: 'pill', text: '≈' + (a.wpm || 110) + ' wpm' })
    ]));

    b.append(el('div', { class: 'note info', html: '<b>Regra de ouro:</b> a primeira escuta é sempre <u>sem transcrição</u>. Entenda o assunto geral. Só depois abra o texto.' }));

    const player = el('div', { class: 'card', style: { marginTop: '14px' } });
    const playBtn = el('button', { class: 'btn primary lg block', text: '▶︎ Escutar' });
    const rates = el('div', { class: 'row', style: { marginTop: '12px', justifyContent: 'center' } });
    [0.75, 1, 1.25].forEach(r => {
      const rb = el('button', { class: 'btn sm' + (r === 1 ? ' primary' : ''), text: r + '×' });
      rb.addEventListener('click', () => {
        rate = r; rates.querySelectorAll('.btn').forEach(x => x.classList.remove('primary'));
        rb.classList.add('primary');
      });
      rates.append(rb);
    });
    const counter = el('div', { class: 'small muted', style: { textAlign: 'center', marginTop: '10px' } });
    player.append(playBtn, rates, counter);
    b.append(player);

    const tWrap = el('div', { style: { marginTop: '16px' } });
    const tBtn = el('button', { class: 'btn block', text: '📄 Mostrar transcrição', disabled: true });
    const tBox = el('div', { class: 'card hidden', style: { marginTop: '10px' } });
    const dial = el('div', { class: 'dialogue' });
    lines.forEach(l => {
      const row = el('div', { class: 'dl' + (l.me ? ' me' : '') });
      if (l.speaker) row.append(el('div', { class: 'dl-who', text: l.speaker }));
      const t = el('div', { class: 'dl-txt' });
      t.append(el('div', { html: markTargets(l.text) }));
      if (l.pt) t.append(el('div', { class: 'small muted', style: { marginTop: '4px' }, text: l.pt }));
      row.append(t, Exercises.audioBtn(l.text, { rate: 0.9, accent: a.accent }));
      dial.append(row);
      l._node = row;
    });
    tBox.append(dial);
    tWrap.append(tBtn, tBox);
    b.append(tWrap);

    tBtn.addEventListener('click', () => {
      showTranscript = !showTranscript;
      tBox.classList.toggle('hidden', !showTranscript);
      tBtn.textContent = showTranscript ? '📄 Ocultar transcrição' : '📄 Mostrar transcrição';
    });

    playBtn.addEventListener('click', async () => {
      if (playing) { stopFlag = true; Speech.stop(); playing = false; playBtn.textContent = '▶︎ Escutar'; return; }
      playing = true; stopFlag = false; playBtn.textContent = '⏹ Parar';
      dial.querySelectorAll('.dl-txt').forEach(x => x.style.outline = '');
      await Speech.speakLines(lines, {
        rate: (Store.S.profile.voiceRate || .95) * rate, accent: a.accent,
        stopped: () => stopFlag,
        onLine: l => {
          dial.querySelectorAll('.dl-txt').forEach(x => x.style.outline = '');
          if (l._node) l._node.querySelector('.dl-txt').style.outline = '2px solid var(--acc)';
        },
        onEnd: () => {
          playing = false; playBtn.textContent = '▶︎ Escutar de novo';
          S.listened++; counter.textContent = 'Escutas: ' + S.listened;
          if (S.listened >= 1) { tBtn.disabled = false; tBtn.textContent = '📄 Mostrar transcrição'; }
          dial.querySelectorAll('.dl-txt').forEach(x => x.style.outline = '');
          S.items.forEach(it => Store.markModality(it.id, 'heard', S.moduleId));
          award(8, 'listening');
        }
      });
    });

    counter.textContent = 'Escute pelo menos uma vez antes de liberar a transcrição.';
    nextBtn(nav, S.c.text ? 'Ir para o texto →' : 'Continuar →');
  }

  /* Marca [[chunk-alvo]] no texto */
  function markTargets(s) {
    return esc(s)
      .replace(/\[\[(.+?)\]\]/g, '<span class="tgt" data-t="$1">$1</span>')
      .replace(/\{\{(.+?)\}\}/g, '<span class="gloss" data-g="$1">$1</span>');
  }

  /* =======================================================
     4. Texto principal
     ======================================================= */
  function renderText(b, nav) {
    const t = S.c.text;
    b.append(el('div', { class: 'row wrap', style: { marginBottom: '12px' } }, [
      el('span', { class: 'pill', text: '📄 ' + (t.genre || 'texto') }),
      el('span', { class: 'pill', text: (t.body || []).join(' ').split(/\s+/).length + ' palavras' }),
      t.coverage ? el('span', { class: 'pill ok', text: 'cobertura lexical ' + t.coverage + '%' }) : null
    ]));
    if (t.title) b.append(el('h3', { style: { fontSize: '19px', marginBottom: '12px' }, text: t.title }));

    const read = el('div', { class: 'reading' });
    (t.body || []).forEach(p => read.append(el('p', { html: markTargets(p) })));
    b.append(read);

    read.addEventListener('click', e => {
      const tgt = e.target.closest('.tgt');
      if (tgt) {
        const form = tgt.dataset.t;
        const it = S.items.find(i => normalize(i.form) === normalize(form)) ||
          Content.recycled(S.moduleId).find(i => normalize(i.form) === normalize(form));
        Speech.speak(form, { rate: .9 });
        if (it) UI.modal({
          title: it.form,
          bodyNode: itemCard(it, true),
          actions: [{ label: 'Fechar', class: 'btn primary' }]
        });
        return;
      }
      const g = e.target.closest('.gloss');
      if (g) {
        const w = g.dataset.g;
        const entry = (t.glossary || []).find(x => normalize(x.word) === normalize(w));
        Speech.speak(w, { rate: .9 });
        UI.modal({
          title: w,
          body: entry ? '<p><b>EN:</b> ' + esc(entry.en || '') + '</p><p><b>PT:</b> ' + esc(entry.pt || '') + '</p>' : 'Sem verbete.',
          actions: [{ label: 'Fechar', class: 'btn primary' }]
        });
      }
    });

    const acts = el('div', { class: 'row wrap', style: { marginTop: '16px' } }, [
      el('button', { class: 'btn', text: '🔊 Ouvir o texto', onclick: () => Speech.speak((t.body || []).join(' ').replace(/[\[\]{}]/g, ''), { rate: .92, long: true }) })
    ]);
    if (t.translation_pt && (S.level === 'preA1' || S.level === 'A1')) {
      acts.append(el('button', {
        class: 'btn ghost sm', text: '🇧🇷 Ver tradução', onclick: () =>
          UI.modal({ title: 'Tradução (apoio A1)', body: '<p>' + esc(t.translation_pt) + '</p>', actions: [{ label: 'Fechar', class: 'btn primary' }] })
      }));
    }
    b.append(acts);

    if (t.glossary && t.glossary.length) {
      const d = el('details', { class: 'collapse', style: { marginTop: '16px' } });
      d.append(el('summary', { text: 'Glossário (' + t.glossary.length + ')' }));
      const inner = el('div');
      t.glossary.forEach(g => inner.append(el('div', { class: 'row', style: { padding: '6px 0', borderBottom: '1px solid var(--line)' } }, [
        el('b', { style: { minWidth: '110px' }, text: g.word }),
        el('div', { style: { flex: 1 } }, [el('div', { text: g.en || '' }), el('div', { class: 'small muted', text: g.pt || '' })]),
        Exercises.audioBtn(g.word)
      ])));
      d.append(inner);
      b.append(d);
    }

    S.items.forEach(it => Store.markModality(it.id, 'read', S.moduleId));
    nextBtn(nav, 'Verificar compreensão →', () => award(8, 'leitura'));
  }

  /* =======================================================
     5. Compreensão
     ======================================================= */
  function renderComprehension(b, nav) {
    const qs = S.c.comprehension;
    let i = 0, ok = 0;
    const stage = el('div'); b.append(stage);
    const nextHolder = el('div'); b.append(nextHolder);
    step();
    function step() {
      if (i >= qs.length) {
        S.score.correct += ok; S.score.total += qs.length;
        award(ok * 4, 'compreensão');
        U.clear(stage).append(el('div', { class: 'fb ' + (ok >= qs.length * .6 ? 'ok' : 'bad'), html: 'Você acertou <b>' + ok + ' de ' + qs.length + '</b>.' }));
        nextBtn(nav, 'Continuar →');
        return;
      }
      const q = qs[i];
      U.clear(stage);
      stage.append(el('div', { class: 'small muted', text: (i + 1) + ' de ' + qs.length + ' · ' + depthLabel(q.depth) }));
      stage.append(el('div', { class: 'ex-prompt', text: q.stem }));
      if (q.format === 'short_answer') {
        const inp = el('textarea', { class: 'txt-inp', placeholder: 'responda em inglês' });
        stage.append(inp);
        stage.append(el('div', { class: 'row', style: { marginTop: '12px' } }, [
          el('button', {
            class: 'btn primary', text: 'Ver resposta', onclick: () => {
              const good = normalize(inp.value).length > 3;
              if (good) ok++;
              stage.append(Exercises.fbBox(good ? 'ok' : 'bad', '<b>Resposta esperada:</b> ' + esc(q.answer) + (q.evidence ? '<br><span class="small">No texto: “' + esc(q.evidence) + '”</span>' : '')));
              setTimeout(() => { i++; step(); }, 2600);
            }
          })
        ]));
      } else {
        const opts = el('div', { class: 'opts' });
        (q.options || []).forEach((o, k) => {
          const btn = el('button', { class: 'opt' }, [el('span', { class: 'k', text: 'ABCDE'[k] }), el('span', { text: o.text })]);
          btn.addEventListener('click', () => {
            if (opts.dataset.lock) return; opts.dataset.lock = '1';
            opts.querySelectorAll('.opt').forEach(x => x.disabled = true);
            btn.classList.add(o.correct ? 'correct' : 'wrong');
            if (o.correct) ok++;
            else opts.querySelectorAll('.opt').forEach((x, ix) => { if (q.options[ix].correct) x.classList.add('correct'); });
            if (o.feedback || q.evidence) stage.append(Exercises.fbBox(o.correct ? 'ok' : 'bad',
              esc(o.feedback || '') + (q.evidence ? '<div class="small" style="margin-top:5px">No texto: “' + esc(q.evidence) + '”</div>' : '')));
            setTimeout(() => { i++; step(); }, o.correct ? 900 : 2400);
          });
          opts.append(btn);
        });
        stage.append(opts);
      }
    }
    function depthLabel(d) {
      return ({ global: 'ideia geral', explicit_detail: 'detalhe explícito', inference: 'inferência', attitude_tone: 'atitude e tom' })[d] || '';
    }
  }

  /* =======================================================
     6. Noticing — a seção central
     ======================================================= */
  /* Pronúncia: a leitura aproximada em português vem primeiro e em destaque,
     porque é a única que o aluno consegue ler em voz alta; o IPA fica ao lado
     como referência precisa para quem já o conhece (ou vier a aprender). */
  function pronBlock(ipa) {
    const say = U.respell(ipa);
    const box = el('div', { class: 'pron' });
    if (say) box.append(el('div', { class: 'pron-say', title: 'Pronúncia aproximada — MAIÚSCULA é a sílaba forte' }, [
      el('span', { class: 'pron-tilde', text: '≈ ' }), el('span', { text: say })
    ]));
    box.append(el('div', { class: 'item-ipa', title: 'Alfabeto Fonético Internacional', text: ipa }));
    return box;
  }

  function itemCard(it, compact) {
    const c = el('div', { class: 'item-card' });
    c.append(el('div', { class: 'row' }, [
      el('div', { class: 'item-form', style: { flex: 1 }, text: it.form }),
      Exercises.audioBtn(it.form, { rate: .95 })
    ]));
    if (it.ipa) c.append(pronBlock(it.ipa));
    const meta = el('div', { class: 'row wrap' }, [
      el('span', { class: 'pill', text: typeLabel(it.type) }),
      it.register ? el('span', { class: 'pill ghost', text: regLabel(it.register) }) : null,
      it.freq ? el('span', { class: 'pill ' + (it.freq === 'high' ? 'ok' : ''), text: 'freq. ' + (it.freq === 'high' ? 'alta' : it.freq === 'mid' ? 'média' : 'baixa') }) : null,
      it.variety && it.variety !== 'general' ? el('span', { class: 'pill', text: it.variety }) : null
    ]);
    c.append(meta);
    if (it.meaning_en) c.append(el('div', { style: { fontSize: '14.5px' }, text: it.meaning_en }));
    if (it.meaning_pt) c.append(el('div', { class: 'item-pt', text: '🇧🇷 ' + it.meaning_pt }));
    if (it.pattern) c.append(el('div', {}, [el('span', { class: 'item-pattern', text: it.pattern })]));
    (it.examples || []).slice(0, compact ? 3 : 3).forEach(ex => {
      const row = el('div', { class: 'row', style: { alignItems: 'flex-start' } }, [
        el('div', { class: 'item-ex', style: { flex: 1 } }, [el('span', { text: ex.en }), ex.pt ? el('em', { text: ex.pt }) : null]),
        Exercises.audioBtn(ex.en, { rate: .92 })
      ]);
      c.append(row);
    });
    if (it.usage_note) c.append(el('div', { class: 'note', html: '⚠️ ' + esc(it.usage_note) }));
    if (it.common_errors && it.common_errors.length)
      c.append(el('div', { class: 'small' }, [el('span', { class: 'muted', text: 'evite: ' }), el('span', { class: 'wrong', text: it.common_errors.join(' · ') })]));
    if (it.source) c.append(el('div', { class: 'small muted', style: { opacity: .7 }, text: '📖 ' + it.source }));
    return c;
  }
  function typeLabel(t) {
    return ({ chunk: 'chunk', collocation: 'colocação', phrasal_verb: 'phrasal verb', idiom: 'idiom', single_word: 'palavra', grammar_pattern: 'padrão', discourse_marker: 'marcador' })[t] || 'chunk';
  }
  function regLabel(r) {
    return ({ very_informal: 'muito informal', informal: 'informal', neutral: 'neutro', formal: 'formal', very_formal: 'muito formal' })[r] || r;
  }

  function renderNoticing(b, nav) {
    b.append(el('div', { class: 'sub', text: 'Estes chunks você acabou de encontrar em contexto. Agora olhe para eles de perto — inclusive para o slot variável, que impede que virem frase congelada.' }));
    const g = el('div', { class: 'grid', style: { gap: '12px' } });
    S.items.forEach(it => g.append(itemCard(it)));
    b.append(g);
    nextBtn(nav, 'Continuar →', () => award(10, 'noticing'));
  }

  /* =======================================================
     7. Pronúncia — percepção antes de produção
     ======================================================= */
  function renderPronunciation(b, nav) {
    const p = S.c.pronunciation;
    b.append(el('div', { class: 'note info', html: '<b>' + esc(p.focus || 'Foco fonológico') + '</b><br>' + esc(p.tip_pt || '') }));

    if (p.minimal_pairs && p.minimal_pairs.length) {
      b.append(el('h3', { style: { marginTop: '18px' }, text: 'Passo 1 — Percepção: qual palavra você ouviu?' }));
      let i = 0, ok = 0;
      const stage = el('div'); b.append(stage);
      perceive();
      function perceive() {
        if (i >= Math.min(4, p.minimal_pairs.length)) {
          U.clear(stage).append(Exercises.fbBox(ok >= 2 ? 'ok' : 'bad', 'Percepção: <b>' + ok + '/' + Math.min(4, p.minimal_pairs.length) + '</b>. Sem ouvir a diferença, não há como produzi-la nem se autocorrigir.'));
          production();
          return;
        }
        const mp = p.minimal_pairs[i];
        const target = Math.random() < .5 ? 'a' : 'b';
        const word = target === 'a' ? mp.a : mp.b;
        U.clear(stage);
        stage.append(el('div', { class: 'row', style: { marginBottom: '12px' } }, [
          el('button', { class: 'btn', text: '🔊 Ouvir', onclick: () => Speech.speak(word, { rate: .85 }) }),
          el('span', { class: 'small muted', text: (i + 1) + ' de ' + Math.min(4, p.minimal_pairs.length) })
        ]));
        Speech.speak(word, { rate: .85 });
        const opts = el('div', { class: 'row' });
        [['a', mp.a, mp.ipa_a], ['b', mp.b, mp.ipa_b]].forEach(([k, w, ipa]) => {
          const btn = el('button', { class: 'opt', style: { flex: 1, justifyContent: 'center', flexDirection: 'column', gap: '2px' } }, [
            el('b', { text: w }),
            ipa ? el('span', { class: 'pron-say', text: '≈ ' + U.respell(ipa) }) : null,
            ipa ? el('span', { class: 'item-ipa', text: ipa }) : null
          ]);
          btn.addEventListener('click', () => {
            if (opts.dataset.lock) return; opts.dataset.lock = '1';
            const good = k === target;
            if (good) ok++;
            btn.classList.add(good ? 'correct' : 'wrong');
            Store.recordAttempt({ ok: good, mech: 'minimal_pair', retrieval: 'R1' });
            setTimeout(() => { i++; perceive(); }, 800);
          });
          opts.append(btn);
        });
        stage.append(opts);
      }
      function production() {
        const prod = el('div', { style: { marginTop: '22px' } });
        prod.append(el('h3', { text: 'Passo 2 — Produção: ouça e repita' }));
        p.minimal_pairs.forEach(mp => {
          prod.append(el('div', { class: 'card tight row', style: { marginBottom: '8px' } }, [
            el('div', { style: { flex: 1 } }, [
              el('div', { html: '<b>' + esc(mp.a) + '</b> <span class="pron-say">≈ ' + esc(U.respell(mp.ipa_a || '')) + '</span> &nbsp;×&nbsp; <b>' + esc(mp.b) + '</b> <span class="pron-say">≈ ' + esc(U.respell(mp.ipa_b || '')) + '</span>' }),
              el('div', { class: 'item-ipa', text: (mp.ipa_a || '') + (mp.ipa_b ? '  ×  ' + mp.ipa_b : '') }),
              mp.pt ? el('div', { class: 'small muted', text: mp.pt }) : null
            ]),
            Exercises.audioBtn(mp.a + '... ' + mp.b, { rate: .75 })
          ]));
        });
        if (p.sentence) prod.append(el('div', { class: 'card tight row', style: { marginTop: '10px' } },
          [el('div', { style: { flex: 1, fontWeight: 600 }, text: p.sentence }), Exercises.audioBtn(p.sentence, { rate: .8 })]));
        b.append(prod);
        award(10, 'pronúncia');
        nextBtn(nav, 'Continuar →');
      }
    } else {
      if (p.sentence) b.append(el('div', { class: 'card tight row', style: { marginTop: '12px' } },
        [el('div', { style: { flex: 1, fontWeight: 600 }, text: p.sentence }), Exercises.audioBtn(p.sentence, { rate: .8 })]));
      nextBtn(nav, 'Continuar →', () => award(6, 'pronúncia'));
    }
  }

  /* =======================================================
     8. Gramática — indutiva, 3 passos, ≤120 palavras
     ======================================================= */
  function renderGrammar(b, nav) {
    const g = S.c.grammar;
    b.append(el('div', { class: 'stage-kicker', text: 'Passo 1 · Observação' }));
    b.append(el('div', { class: 'sub', text: 'Estas frases vieram do texto que você acabou de ler.' }));
    const ex = el('div', { class: 'grid', style: { gap: '8px', marginBottom: '20px' } });
    (g.noticing || []).forEach(s => ex.append(el('div', { class: 'card tight row' }, [
      el('div', { style: { flex: 1 }, html: markTargets(s) }), Exercises.audioBtn(s.replace(/[\[\]]/g, ''), { rate: .9 })
    ])));
    b.append(ex);

    b.append(el('div', { class: 'stage-kicker', text: 'Passo 2 · Pergunta indutiva' }));
    b.append(el('div', { class: 'ex-prompt', text: g.question }));
    const answer = el('textarea', { class: 'txt-inp', placeholder: 'arrisque uma resposta antes de ver a regra' });
    b.append(answer);

    const reveal = el('button', { class: 'btn block', style: { marginTop: '14px' }, text: '👀 Ver a explicação' });
    b.append(reveal);
    const ruleBox = el('div', { style: { marginTop: '14px' } });
    b.append(ruleBox);

    reveal.addEventListener('click', () => {
      reveal.remove();
      const d = el('details', { class: 'collapse', open: 'open' });
      d.append(el('summary', { text: g.name_pt || 'Por que isso funciona assim' }));
      const wc = U.wordCount(g.rule_pt || '');
      d.append(el('div', {}, [
        el('div', { html: esc(g.rule_pt || '').replace(/\n/g, '<br>') }),
        el('div', { class: 'small muted', style: { marginTop: '10px' }, text: wc + ' palavras (teto: 120)' })
      ]));
      ruleBox.append(d);
      if (g.practice && g.practice.length) practice();
    });

    function practice() {
      const box = el('div', { style: { marginTop: '20px' } });
      box.append(el('div', { class: 'stage-kicker', text: 'Passo 3 · Prática imediata em contexto' }));
      let done = 0, ok = 0;
      g.practice.forEach(pr => {
        const row = el('div', { class: 'card tight', style: { marginBottom: '10px' } });
        const parts = pr.stem.split('___');
        const line = el('div', { class: 'reading', style: { fontSize: '15.5px', margin: 0 } });
        line.append(document.createTextNode(parts[0]));
        const inp = el('input', { class: 'blank-inp', autocomplete: 'off', spellcheck: 'false' });
        line.append(inp, document.createTextNode(parts[1] || ''));
        row.append(line);
        if (pr.pt) row.append(el('div', { class: 'small muted', style: { marginTop: '5px' }, text: pr.pt }));
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
        inp.addEventListener('blur', check);
        function check() {
          if (row.dataset.done || !inp.value.trim()) return;
          row.dataset.done = '1'; done++;
          const good = answerMatch(inp.value, pr.answer, pr.alts) !== 'no';
          if (good) ok++;
          inp.classList.add(good ? 'correct' : 'wrong'); inp.disabled = true;
          if (!good) row.append(el('div', { class: 'small right', style: { marginTop: '4px' }, text: '→ ' + pr.answer }));
          Store.recordAttempt({ ok: good, mech: 'grammar_practice', retrieval: 'R2' });
          if (done === g.practice.length) { award(ok * 4, 'gramática'); }
        }
        box.append(row);
      });
      ruleBox.append(box);
    }

    nextBtn(nav, 'Continuar →');
  }

  /* =======================================================
     9. Armadilha PT→EN
     ======================================================= */
  function renderL1(b, nav) {
    b.append(el('div', { class: 'sub', text: 'O erro previsto é o mais barato de evitar. Estas são as armadilhas específicas deste tema para quem fala português.' }));
    const t = el('table', { class: 'tbl' });
    t.append(el('thead', {}, [el('tr', {}, [
      el('th', { text: 'Você quer dizer' }), el('th', { text: '❌ Errado' }), el('th', { text: '✅ Natural' })
    ])]));
    const tb = el('tbody');
    S.c.l1.forEach(x => {
      tb.append(el('tr', {}, [
        el('td', { text: x.pt_trigger }),
        el('td', {}, [el('span', { class: 'wrong', text: x.wrong })]),
        el('td', {}, [
          el('div', { class: 'row' }, [
            el('span', { class: 'right', style: { flex: 1 }, text: x.correct_forms[0] }),
            Exercises.audioBtn(x.correct_forms[0])
          ]),
          x.correct_forms[1] ? el('div', { class: 'small muted', text: x.correct_forms[1] }) : null
        ])
      ]));
      if (x.why_pt) tb.append(el('tr', {}, [el('td', { colspan: '3', class: 'small muted', style: { paddingTop: '0' }, text: '↳ ' + x.why_pt })]));
    });
    t.append(tb);
    b.append(el('div', { class: 'card', style: { overflowX: 'auto', padding: '10px' } }, [t]));

    S.c.l1.forEach(x => { if (x.severity) Store.S.errors[x.id] = Store.S.errors[x.id] || 0; });
    nextBtn(nav, 'Praticar →', () => award(8, 'armadilha PT→EN'));
  }

  /* =======================================================
     10. Jogos e exercícios
     ======================================================= */
  function renderGames(b, nav) {
    const last = Store.S.lastMechanics || [];
    const set = Exercises.compose(S.c, S.items, S.level, last);
    if (!set.length) { b.append(el('div', { class: 'note', text: 'Sem exercícios gerados para este módulo.' })); nextBtn(nav); return; }
    Store.S.lastMechanics = set.map(s => s.mech.id); Store.save();

    let k = 0, totalOk = 0, totalQ = 0;
    const stage = el('div'); b.append(stage);
    run();

    function run() {
      if (k >= set.length) {
        U.clear(stage).append(el('div', { class: 'fb ok', html: '🎮 Bloco concluído — <b>' + totalOk + '/' + totalQ + '</b> acertos.' }));
        S.score.correct += totalOk; S.score.total += totalQ;
        nextBtn(nav, 'Continuar →');
        return;
      }
      const { mech, payload } = set[k];
      U.clear(stage);
      stage.append(el('div', { class: 'ex-head' }, [
        el('span', { style: { fontSize: '20px' }, text: mech.icon }),
        el('div', { style: { flex: 1 } }, [
          el('div', { style: { fontWeight: 700 }, text: mech.name }),
          el('div', { class: 'small muted', text: mech.desc })
        ]),
        el('span', { class: 'pill ' + (mech.R === 'R3' || mech.R === 'R4' ? 'ok' : ''), text: mech.R })
      ]));
      const box = el('div'); stage.append(box);
      const api = {
        attempt: o => Store.recordAttempt(o),
        finish: (ok, tot) => {
          totalOk += ok; totalQ += tot;
          const xp = Store.XP_BY_R[mech.R] * ok;
          award(xp, 'jogo: ' + mech.name);
          UI.toast('+' + xp + ' XP · ' + mech.name, 'xp');
          k++; setTimeout(run, 500);
        }
      };
      try { mech.render(box, payload, api); }
      catch (e) { console.error('Exercício falhou:', mech.id, e); k++; run(); }
    }
  }

  /* =======================================================
     11. Construção de frases — andaime decrescente
     ======================================================= */
  function renderBuilder(b, nav) {
    const sb = S.c.sentence_builders;
    b.append(el('div', { class: 'sub', text: 'Ponte entre reconhecer e produzir livre. O apoio diminui a cada item.' }));
    let i = 0;
    const stage = el('div'); b.append(stage);
    step();
    function step() {
      if (i >= sb.length) {
        U.clear(stage).append(el('div', { class: 'fb ok', text: '✅ Frases construídas. Compare sempre com os modelos: igual não precisa ser, natural sim.' }));
        nextBtn(nav, 'Continuar →');
        return;
      }
      const q = sb[i];
      U.clear(stage);
      const scaff = { high: ['Apoio alto', 'ok'], mid: ['Apoio médio', 'warn'], low: ['Apoio baixo', 'bad'] }[q.scaffold || 'mid'];
      stage.append(el('div', { class: 'row', style: { marginBottom: '10px' } }, [
        el('span', { class: 'pill ' + scaff[1], text: scaff[0] }),
        el('span', { class: 'small muted', text: (i + 1) + ' de ' + sb.length })
      ]));
      stage.append(el('div', { class: 'ex-prompt', text: q.situation_pt || q.prompt_pt }));

      /* A dica fica FECHADA. Mostrar o chunk de graça transforma a
         construção de frase numa cópia: o aluno lê a resposta e a
         transcreve, sem nenhuma recuperação da memória — que é
         justamente o que esta seção existe para treinar. Quem abrir
         a dica ainda aprende; quem não precisar dela aprende mais. */
      let hintOpen = false;
      if (q.must_use) {
        const it = Content.lex(q.must_use);
        if (it) {
          const hintBox = el('div', { class: 'row', style: { marginBottom: '10px' } });
          const hintBtn = el('button', {
            class: 'btn sm', text: '💡 Ver dica', title: 'Mostra o chunk que esta frase deve usar',
            onclick: () => {
              hintOpen = true;
              U.clear(hintBox).append(
                el('span', { class: 'pill', text: 'use: ' + it.form }),
                Exercises.audioBtn(it.form),
                el('span', { class: 'small muted', text: it.meaning_pt || '' })
              );
            }
          });
          hintBox.append(hintBtn);
          stage.append(hintBox);
        }
      }
      const inp = el('textarea', { class: 'txt-inp', placeholder: 'escreva em inglês…' });
      stage.append(inp); setTimeout(() => inp.focus(), 60);
      stage.append(el('div', { class: 'row', style: { marginTop: '12px' } }, [
        el('button', {
          class: 'btn primary', text: 'Comparar', onclick: () => {
            const txt = inp.value;
            const need = q.must_use ? Content.lex(q.must_use) : null;
            const used = !need || U.chunkUsed(txt, need);
            if (used && need) { Store.markModality(need.id, 'produced', S.moduleId); }
            Store.recordAttempt({ lexId: q.must_use, ok: !!used && U.wordCount(txt) > 1, mech: 'sentence_builder', retrieval: 'R3' });
            // quem resolveu sem abrir a dica recuperou de verdade — vale mais
            award(used ? (hintOpen ? 8 : 11) : 3, 'construção de frases');
            stage.append(Exercises.fbBox(used ? 'ok' : 'bad',
              used ? '✅ Você usou o chunk-alvo.' : '⚠️ Faltou usar <b>' + esc(need.form) + '</b> — tente encaixá-lo.'));
            stage.append(el('div', { class: 'grid', style: { gap: '8px', marginTop: '10px' } },
              (q.models || []).map(m => el('div', { class: 'card tight row' }, [el('span', { style: { flex: 1 }, text: m }), Exercises.audioBtn(m)]))));
            stage.append(el('div', { class: 'row', style: { marginTop: '12px' } },
              [el('button', { class: 'btn primary', text: 'Próxima →', onclick: () => { i++; step(); } })]));
            inp.disabled = true;
          }
        })
      ]));
    }
  }

  /* =======================================================
     12. Shadowing — chorus / delayed / blind
     ======================================================= */
  function renderShadowing(b, nav) {
    const sh = S.c.shadowing;
    b.append(el('div', { class: 'note info', html: '<b>Shadowing não é “repita depois”.</b> Você fala <u>junto</u> ou ~1 segundo atrás, imitando ritmo, ligações e entonação. Isso impede o planejamento consciente — que é justamente o que deixa a fala lenta e artificial.' }));

    const modes = [
      { k: 'chorus', t: '1. Chorus', d: 'Fale junto com o áudio, lendo a transcrição.', rate: .8, show: true },
      { k: 'delayed', t: '2. Delayed', d: 'Fale ~1 s atrás, ainda com a transcrição.', rate: .9, show: true },
      { k: 'blind', t: '3. Blind', d: 'Fale ~1 s atrás, sem olhar o texto.', rate: 1, show: false }
    ];
    let mi = 0, rounds = 0;
    const card = el('div', { class: 'card', style: { marginTop: '16px' } });
    b.append(card);
    drawMode();

    function drawMode() {
      U.clear(card);
      const m = modes[mi];
      card.append(el('div', { class: 'row', style: { marginBottom: '10px' } }, [
        el('div', { style: { flex: 1 } }, [el('h3', { style: { margin: 0 }, text: m.t }), el('div', { class: 'small muted', text: m.d })]),
        el('span', { class: 'pill', text: (mi + 1) + '/3' })
      ]));
      const txt = el('div', { class: 'reading', style: { fontSize: '17px', padding: '12px', background: 'var(--surf2)', borderRadius: '12px' } });
      if (m.show) txt.textContent = sh.text;
      else txt.innerHTML = '<span class="muted">— transcrição oculta —</span>';
      card.append(txt);
      if (sh.translation_pt && m.show) card.append(el('div', { class: 'small muted', style: { marginTop: '6px' }, text: sh.translation_pt }));

      const acts = el('div', { class: 'row wrap', style: { marginTop: '14px' } });
      acts.append(el('button', {
        class: 'btn primary', text: '▶︎ Tocar e acompanhar', onclick: async () => {
          await Speech.speak(sh.text, { rate: m.rate * (Store.S.profile.voiceRate || .95), accent: sh.accent, long: true });
          rounds++;
          Store.bump('shadow');
          Store.recordAttempt({ ok: true, mech: 'shadowing', retrieval: 'R4' });
          S.items.forEach(it => Store.markModality(it.id, 'produced', S.moduleId));
          award(10, 'shadowing');
          if (mi < 2) acts.append(el('button', { class: 'btn ok', text: 'Próximo modo →', onclick: () => { mi++; drawMode(); } }));
        }
      }));
      // sotaque do módulo tem que vir junto: sem accent, um shadowing
      // britânico era relido em americano justamente na hora de imitar
      acts.append(Exercises.speedBtn(sh.text, { accent: sh.accent, long: true }));
      if (navigator.mediaDevices && global.MediaRecorder) {
        acts.append(el('button', {
          class: 'btn sm', text: '🎙 Gravar a minha versão', onclick: async ev => {
            const btn = ev.currentTarget;
            btn.disabled = true; btn.textContent = '🔴 Gravando 20 s…';
            try {
              await Speech.record(20, url => {
                btn.disabled = false; btn.textContent = '🎙 Gravar de novo';
                const a = el('audio', { controls: 'controls', src: url, style: { width: '100%', marginTop: '10px' } });
                card.append(el('div', { class: 'small muted', style: { marginTop: '10px' }, text: 'Sua gravação — compare com o original:' }), a);
              });
            } catch (e) { btn.disabled = false; btn.textContent = '🎙 microfone indisponível'; }
          }
        }));
      }
      card.append(acts);
      if (sh.tips_pt) card.append(el('div', { class: 'note', style: { marginTop: '12px' }, html: '💡 ' + esc(sh.tips_pt) }));
    }

    nextBtn(nav, 'Continuar →');
  }

  /* =======================================================
     13. Tarefa de produção
     ======================================================= */
  function renderProduction(b, nav) {
    const p = S.c.production;
    b.append(el('div', { class: 'row wrap', style: { marginBottom: '12px' } }, [
      el('span', { class: 'pill lv', text: p.modality === 'speaking' ? '🎤 Fala' : '✍️ Escrita' }),
      el('span', { class: 'pill', text: 'mín. ' + p.min_length + (p.modality === 'speaking' ? ' s' : ' palavras') })
    ]));
    b.append(el('div', { class: 'note info', html: '<b>Situação:</b> ' + esc(p.prompt_pt) + (p.prompt_en ? '<br><span class="small">' + esc(p.prompt_en) + '</span>' : '') }));
    if (p.goal) b.append(el('div', { class: 'small muted', style: { margin: '10px 0' }, text: '🎯 Resultado esperado: ' + p.goal }));

    if (p.required_items && p.required_items.length) {
      b.append(el('div', { class: 'row wrap', style: { margin: '12px 0' } },
        [el('span', { class: 'small muted', text: 'Use pelo menos:' })].concat(
          p.required_items.map(id => { const it = Content.lex(id); return it ? el('span', { class: 'pill', text: it.form }) : null; }))));
    }

    const inp = el('textarea', { class: 'txt-inp', style: { minHeight: '160px' }, placeholder: p.modality === 'speaking' ? 'anote o roteiro do que você vai dizer…' : 'escreva aqui…' });
    b.append(inp);
    const meter = el('div', { class: 'small muted', style: { marginTop: '6px' } });
    b.append(meter);
    inp.addEventListener('input', () => {
      const n = U.wordCount(inp.value);
      meter.textContent = n + ' palavras' + (p.modality !== 'speaking' ? ' / ' + p.min_length + ' mínimo' : '');
    });

    const acts = el('div', { class: 'row wrap', style: { marginTop: '14px' } });
    if (p.modality === 'speaking' && navigator.mediaDevices && global.MediaRecorder) {
      acts.append(el('button', {
        class: 'btn', text: '🎙 Gravar resposta', onclick: async ev => {
          const btn = ev.currentTarget; btn.disabled = true; btn.textContent = '🔴 Gravando…';
          let rec;
          try {
            rec = await Speech.record(0, url => {
              btn.disabled = false; btn.textContent = '🎙 Gravar de novo';
              b.append(el('audio', { controls: 'controls', src: url, style: { width: '100%', marginTop: '10px' } }));
            });
            btn.textContent = '⏹ Parar';
            btn.disabled = false;
            btn.onclick = () => { try { rec.stop(); } catch (e) { } btn.textContent = '🎙 Gravar de novo'; };
          } catch (e) { btn.disabled = false; btn.textContent = 'microfone indisponível'; }
        }
      }));
    }
    acts.append(el('button', { class: 'btn primary', text: 'Enviar e ver a rubrica', onclick: evaluate }));
    b.append(acts);
    const out = el('div'); b.append(out);

    function evaluate() {
      const txt = inp.value;
      const n = U.wordCount(txt);
      const norm = U.normalizeLoose(txt);
      const req = (p.required_items || []).map(id => Content.lex(id)).filter(Boolean);
      const used = req.filter(it => U.chunkUsed(txt, it));
      const missing = req.filter(it => !used.includes(it));

      // rubrica de 4 dimensões (Doc 1 §4.3)
      const task = n >= p.min_length * 0.7 ? (n >= p.min_length ? 5 : 3) : 1;
      const lexical = req.length ? Math.round(used.length / req.length * 5) : 3;
      const traps = (S.c.l1 || []).filter(x => norm.includes(U.normalizeLoose(x.wrong)));
      const accuracy = Math.max(1, 5 - traps.length * 2);
      const fluency = n >= p.min_length ? 4 : 3;
      const total = (task + lexical + accuracy + fluency) / 20;

      used.forEach(it => Store.markModality(it.id, 'produced', S.moduleId));
      Store.bump('produced');
      Store.S.stats.produced = (Store.S.stats.produced || 0) + 1;
      award(Math.round(30 * total) + 10, 'tarefa de produção');
      Store.recordAttempt({ ok: total >= .7, mech: 'production', retrieval: 'R3' });

      U.clear(out);
      out.append(el('h3', { style: { marginTop: '20px' }, text: 'Rubrica — ' + Math.round(total * 100) + '%' }));
      [['Realização da tarefa', task, n + ' palavras (mínimo ' + p.min_length + ')'],
      ['Riqueza lexical', lexical, used.length + '/' + req.length + ' chunks-alvo usados'],
      ['Precisão', accuracy, traps.length ? traps.length + ' armadilha(s) PT→EN detectada(s)' : 'nenhuma armadilha conhecida detectada'],
      ['Fluência / naturalidade', fluency, 'avaliação automática aproximada']]
        .forEach(([k, v, d]) => {
          out.append(el('div', { class: 'card tight', style: { marginBottom: '8px' } }, [
            el('div', { class: 'row' }, [el('b', { style: { flex: 1 }, text: k }), el('span', { class: 'pill', text: v + '/5' })]),
            el('div', { class: 'bar thin', style: { marginTop: '6px' } }, [el('i', { style: { width: (v / 5 * 100) + '%' } })]),
            el('div', { class: 'small muted', style: { marginTop: '4px' }, text: d })
          ]));
        });

      // feedback limitado a 3 pontos, priorizado (Doc 4 §13)
      const fb = [];
      traps.forEach(t => fb.push('❗ <b>' + esc(t.wrong) + '</b> → <b class="right">' + esc(t.correct_forms[0]) + '</b>. ' + esc(t.why_pt || '')));
      missing.slice(0, 3 - fb.length).forEach(it => fb.push('🎯 Tente encaixar <b>' + esc(it.form) + '</b> — é um dos alvos deste módulo.'));
      if (n < p.min_length) fb.push('📏 Escreva mais um pouco: a tarefa pede ' + p.min_length + ' palavras.');
      if (!fb.length) fb.push('✅ Nada crítico a corrigir. Compare com as respostas-modelo e note as diferenças de naturalidade.');
      out.append(el('div', { class: 'note', style: { marginTop: '14px' }, html: '<b>Feedback (máx. 3 pontos):</b><br>' + fb.slice(0, 3).join('<br>') }));

      if (p.model_answers && p.model_answers.length) {
        const d = el('details', { class: 'collapse', style: { marginTop: '14px' } });
        d.append(el('summary', { text: 'Respostas-modelo (' + p.model_answers.length + ')' }));
        const inner = el('div');
        p.model_answers.forEach(m => inner.append(el('div', { class: 'card tight row', style: { marginBottom: '8px' } },
          [el('div', { class: 'reading', style: { fontSize: '15px', flex: 1 }, text: m }), Exercises.audioBtn(m, { rate: .92, long: true })])));
        d.append(inner); out.append(d);
      }
      acts.remove();
      out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    nextBtn(nav, 'Fechar o módulo →');
  }

  /* =======================================================
     14. Fechamento e envio ao SRS
     ======================================================= */
  function renderClosing(b, nav) {
    b.append(el('div', { class: 'sub', text: 'Autoavalie cada objetivo. Depois os chunks vão para a revisão espaçada — é ela que mantém tudo vivo.' }));
    const self = {};
    (S.c.objectives || []).forEach((o, i) => {
      const row = el('div', { class: 'card tight row', style: { marginBottom: '8px' } });
      row.append(el('div', { style: { flex: 1 } }, [el('div', { style: { fontWeight: 600 }, text: o.en }), el('div', { class: 'small muted', text: o.pt })]));
      const grp = el('div', { class: 'row', style: { gap: '4px' } });
      [['✅', 1], ['🤔', .5], ['❌', 0]].forEach(([ic, v]) => {
        const btn = el('button', { class: 'btn sm', text: ic });
        btn.addEventListener('click', () => {
          grp.querySelectorAll('.btn').forEach(x => x.classList.remove('primary'));
          btn.classList.add('primary'); self[i] = v;
        });
        grp.append(btn);
      });
      row.append(grp); b.append(row);
    });

    b.append(el('h3', { style: { marginTop: '20px' }, text: 'Os ' + S.items.length + ' chunks vão para o SRS' }));
    const sum = el('div', { class: 'grid', style: { gap: '6px' } });
    S.items.forEach(it => {
      const st = Store.S.items[it.id];
      const mods = st ? st.modalities : [];
      sum.append(el('div', { class: 'card tight row' }, [
        el('div', { style: { flex: 1 } }, [el('b', { text: it.form }), el('div', { class: 'small muted', text: it.meaning_pt || '' })]),
        el('div', { class: 'row', style: { gap: '3px' } }, ['heard', 'read', 'retrieved', 'produced'].map(m =>
          el('span', { class: 'pill ' + (mods.includes(m) ? 'ok' : 'ghost'), style: { fontSize: '10px' }, text: ({ heard: '👂', read: '👁', retrieved: '🧠', produced: '🗣' })[m] })))
      ]));
    });
    b.append(sum);
    b.append(el('div', { class: 'small muted', style: { marginTop: '8px' }, text: '👂 ouvir · 👁 ler · 🧠 recuperar · 🗣 produzir — um item só conta como dominado com as quatro.' }));

    if (S.c.resources && S.c.resources.length) {
      const mediaIcon = { audio: '🎧', video: '🎬', series: '📺', podcast: '🎙' };
      const byRole = { listening: [], shadowing: [] };
      S.c.resources.forEach(r => (byRole[r.role === 'shadowing' ? 'shadowing' : 'listening']).push(r));
      b.append(el('div', { class: 'small muted', style: { marginTop: '22px', marginBottom: '4px' }, text: 'A plataforma cobre 3–4% do input que você precisa. Estes links são os outros 96%.' }));

      [['listening', '🎧 Quer mais? Escute sobre o mesmo tema'], ['shadowing', '🗣 Shadowing: repita junto com um falante nativo']].forEach(([role, heading]) => {
        const list = byRole[role];
        if (!list.length) return;
        b.append(el('h3', { style: { marginTop: '16px' }, text: heading }));
        list.forEach(r => {
          const card = el('div', { class: 'card tight', style: { marginBottom: '10px' } });
          card.append(el('div', { class: 'row' }, [
            el('div', { style: { flex: 1 } }, [
              el('a', { href: r.url, target: '_blank', rel: 'noopener', style: { fontWeight: 700 }, text: r.title }),
              el('div', { class: 'row wrap', style: { marginTop: '6px' } }, [
                el('span', { class: 'pill', text: (mediaIcon[r.media] || '') + ' ' + r.provider }),
                r.level ? el('span', { class: 'pill lv', text: r.level }) : null,
                r.duration ? el('span', { class: 'pill', text: r.duration }) : null,
                r.accent ? el('span', { class: 'pill ghost', text: r.accent }) : null,
                r.transcript ? el('span', { class: 'pill ok', text: 'com transcrição' }) : null
              ])
            ])
          ]));
          if (r.why_pt) card.append(el('div', { class: 'small muted', style: { marginTop: '8px' }, text: '↳ ' + r.why_pt }));
          card.append(el('button', {
            class: 'btn sm ok', style: { marginTop: '10px' }, text: '✔️ Já consumi — registrar na Trilha de Input',
            onclick: ev => {
              Store.addInput({ resource: r.title, minutes: parseInt(r.duration) || 6, type: r.media || 'audio', level: r.level, harder: false });
              ev.currentTarget.textContent = '✅ registrado';
              ev.currentTarget.disabled = true;
              UI.toast('Input registrado', 'xp');
            }
          }));
          b.append(card);
        });
      });
    }

    if (S.c.references && S.c.references.length) {
      const d = el('details', { class: 'collapse', style: { marginTop: '18px' } });
      d.append(el('summary', { text: 'Fontes dos fatos citados neste módulo' }));
      const inner = el('div');
      S.c.references.forEach(r => inner.append(el('div', { class: 'small', style: { marginBottom: '6px' } }, [
        el('span', { text: r.claim + ' — ' }), el('a', { href: r.url, target: '_blank', rel: 'noopener', text: r.url })
      ])));
      d.append(inner); b.append(d);
    }

    nav.append(el('button', {
      class: 'btn primary lg', style: { flex: 1 }, text: '🎉 Concluir módulo', onclick: () => {
        const vals = Object.values(self);
        finish(vals.length ? vals.reduce((a, x) => a + x, 0) / vals.length : null);
      }
    }));
  }

  /* ---------- Conclusão ---------- */
  function finish(selfScore) {
    Speech.stop();
    const minutes = Math.round((Date.now() - S.startedAt) / 60000);
    const score = S.score.total ? S.score.correct / S.score.total : (selfScore != null ? selfScore : 1);
    const first = Store.completeModule(S.moduleId, Math.round(score * 100), Math.max(1, minutes));
    Store.bump('modules');
    const bonus = first ? 50 : 15;
    Store.addXP(bonus, 'módulo concluído');
    const got = Store.checkAchievements();

    const host = U.clear(S.host);
    const card = el('div', { class: 'player' }, [
      el('div', { class: 'hero', style: { flexDirection: 'column', textAlign: 'center' } }, [
        el('div', { style: { fontSize: '54px' }, text: '🎉' }),
        el('h1', { text: 'Módulo concluído' }),
        el('div', { class: 'sub', style: { margin: 0 }, text: S.meta.titleEn })
      ]),
      el('div', { class: 'grid g3', style: { marginTop: '18px' } }, [
        stat('XP ganho', '+' + (S.xp + bonus)),
        stat('Acertos', S.score.total ? S.score.correct + '/' + S.score.total : '—'),
        stat('Tempo', Math.max(1, minutes) + ' min')
      ]),
      el('div', { class: 'card', style: { marginTop: '16px' } }, [
        el('h3', { text: '🔁 ' + S.items.length + ' chunks agendados na revisão espaçada' }),
        el('div', { class: 'small muted', text: 'O FSRS vai te lembrar deles pouco antes de você esquecer. Fazer a revisão diária vale mais que estudar um módulo novo.' })
      ])
    ]);

    if (got.length) {
      const ach = el('div', { class: 'card', style: { marginTop: '16px' } }, [el('h3', { text: '🏅 Conquistas desbloqueadas' })]);
      got.forEach(a => ach.append(el('div', { class: 'ach', style: { marginTop: '8px' } }, [
        el('div', { class: 'a-i', text: a.icon }),
        el('div', {}, [el('div', { class: 'a-t', text: a.t }), el('div', { class: 'a-d', text: a.d })])
      ])));
      card.append(ach);
    }

    const nx = Catalog.recommend(2).filter(m => m.id !== S.moduleId);
    const acts = el('div', { class: 'grid', style: { gap: '10px', marginTop: '20px' } });
    acts.append(el('button', { class: 'btn primary lg block', text: '🔁 Fazer as revisões de hoje (' + FSRS.countDue() + ')', onclick: () => App.go('srs') }));
    if (nx.length) acts.append(el('button', { class: 'btn block', text: '➡️ Próximo sugerido: ' + nx[0].titleEn, onclick: () => App.openModule(nx[0].id) }));
    acts.append(el('button', { class: 'btn ghost block', text: 'Voltar ao mapa', onclick: () => App.go('map') }));
    card.append(acts);
    host.append(card);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function stat(k, v) {
    return el('div', { class: 'stat' }, [el('div', { class: 'k', text: k }), el('div', { class: 'v', text: v })]);
  }

  global.Session = { start, itemCard, markTargets, REQUIRED };
})(window);

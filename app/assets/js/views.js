/* =========================================================
   views.js — todas as telas fora do player de módulo
   ========================================================= */
(function (global) {
  'use strict';
  const { el, esc, pct, dayKey, fmtInterval, fmtMin, shuffle, normalize, answerMatch } = U;
  const V = {};

  /* =======================================================
     ONBOARDING
     ======================================================= */
  V.onboarding = function (host) {
    const p = Store.S.profile;
    let step = 0, chosen = { level: null, goals: [], minutes: 20 };
    draw();
    function draw() {
      const h = U.clear(host);
      const wrap = el('div', { class: 'player' });
      if (step === 0) {
        wrap.append(
          el('div', { class: 'hero', style: { flexDirection: 'column', textAlign: 'center' } }, [
            el('div', { style: { fontSize: '52px' }, text: '🗣️' }),
            el('h1', { text: 'Bem-vindo ao Fluent' }),
            el('div', { class: 'sub', style: { margin: '0 auto', maxWidth: '460px' }, text: 'Uma plataforma de inglês baseada em aquisição natural: input compreensível, chunks, repetição espaçada com FSRS e jogos que são episódios de recuperação disfarçados.' })
          ]),
          el('div', { class: 'grid g3', style: { marginTop: '20px' } }, [
            UI.stat('Módulos no catálogo', U.fmtNum(Catalog.count())),
            UI.stat('Módulos escritos', U.fmtNum(Content.coverage().written)),
            UI.stat('Mecânicas de jogo', String(Exercises.ALL.length))
          ]),
          el('div', { class: 'card', style: { marginTop: '16px' } }, [
            el('h3', { text: 'Como isto funciona' }),
            el('div', { class: 'reading', style: { fontSize: '14.5px' }, html:
              '<p>Cada módulo tem 14 seções em ordem fixa: você <b>ouve</b>, <b>lê</b>, então percebe os chunks, treina forma, joga, produz e manda tudo para a revisão espaçada.</p>' +
              '<p>Um item só conta como aprendido depois de passar por <b>quatro modalidades</b>: ouvir, ler, recuperar e produzir. Reconhecer num flashcard não basta.</p>' +
              '<p>Tudo fica salvo no seu navegador. Nenhum login, nenhuma rede.</p>' })
          ]),
          el('button', { class: 'btn primary lg block', style: { marginTop: '18px' }, text: 'Começar →', onclick: () => { step = 1; draw(); } })
        );
      } else if (step === 1) {
        wrap.append(el('h1', { text: 'Qual é o seu nível hoje?' }),
          el('div', { class: 'sub', text: 'Escolha pelo que você consegue fazer, não pelo que já estudou. Dá para mudar depois em Ajustes.' }));
        const g = el('div', { class: 'grid', style: { gap: '10px' } });
        Catalog.LEVELS.forEach(l => {
          const b = el('button', { class: 'card', style: { textAlign: 'left', cursor: 'pointer', width: '100%' } }, [
            el('div', { class: 'row' }, [
              el('span', { class: 'pill lv', text: Catalog.LEVEL_LABEL[l] }),
              el('span', { class: 'small muted', text: Catalog.byLevel(l).length + ' módulos' })
            ]),
            el('div', { class: 'small', style: { marginTop: '8px', lineHeight: 1.5 }, text: Catalog.LEVEL_DESC[l] })
          ]);
          b.addEventListener('click', () => { chosen.level = l; step = 2; draw(); });
          g.append(b);
        });
        wrap.append(g);
      } else {
        wrap.append(el('h1', { text: 'Para que você quer o inglês?' }),
          el('div', { class: 'sub', text: 'Isso orienta quais trilhas eletivas aparecem primeiro. Pode marcar mais de uma.' }));
        const goals = [['travel', '✈️', 'Viagem'], ['work', '💼', 'Trabalho'], ['tech', '💻', 'Tecnologia'],
        ['study', '🎓', 'Estudo'], ['exam', '📝', 'Exames'], ['general', '🌍', 'Geral / conversar']];
        const g = el('div', { class: 'grid g3' });
        goals.forEach(([k, i, t]) => {
          const b = el('button', { class: 'card', style: { textAlign: 'center', cursor: 'pointer' } }, [
            el('div', { style: { fontSize: '26px' }, text: i }), el('div', { style: { fontWeight: 650, marginTop: '5px' }, text: t })
          ]);
          b.addEventListener('click', () => {
            const ix = chosen.goals.indexOf(k);
            if (ix >= 0) { chosen.goals.splice(ix, 1); b.style.boxShadow = ''; }
            else { chosen.goals.push(k); b.style.boxShadow = 'var(--glow)'; }
          });
          g.append(b);
        });
        wrap.append(g);
        wrap.append(el('div', { class: 'card', style: { marginTop: '16px' } }, [
          el('div', { class: 'setting' }, [
            el('div', { class: 's-b' }, [el('div', { class: 's-t', text: 'Meta diária' }), el('div', { class: 's-d', text: 'Consistência importa mais que duração.' })]),
            (() => {
              const s = el('select', { class: 'sel' });
              [10, 15, 20, 30, 45, 60].forEach(m => s.append(el('option', { value: m, text: m + ' min', selected: m === 20 ? 'selected' : null })));
              s.addEventListener('change', () => chosen.minutes = +s.value);
              return s;
            })()
          ])
        ]));
        wrap.append(el('button', {
          class: 'btn primary lg block', style: { marginTop: '18px' }, text: 'Entrar na plataforma →',
          onclick: () => {
            p.level = chosen.level; p.goals = chosen.goals; p.dailyTargetMin = chosen.minutes; p.onboarded = true;
            Store.save(true); App.go('home');
          }
        }));
      }
      h.append(wrap);
    }
  };

  /* =======================================================
     HOME
     ======================================================= */
  V.home = function (host) {
    const S = Store.S, h = U.clear(host);
    const lp = Store.levelProgress();
    const due = FSRS.countDue();
    const streak = Store.streakAlive();
    const todayXP = S.xp.byDay[dayKey()] || 0;

    h.append(el('div', { class: 'hero' }, [
      UI.ring(lp.pct, 'Nv ' + lp.level),
      el('div', { class: 'h-txt' }, [
        el('h1', { style: { marginBottom: '2px' }, text: saudacao() }),
        el('div', { class: 'sub', style: { margin: '0 0 10px' }, text: S.profile.level ? 'Nível declarado: ' + Catalog.LEVEL_LABEL[S.profile.level] + ' · ' + U.fmtNum(S.xp.total) + ' XP acumulados' : '' }),
        el('div', { class: 'row wrap' }, [
          el('span', { class: 'chip fire', html: '🔥 <b>' + streak + '</b> dias' }),
          el('span', { class: 'chip acc', html: '⚡ <b>' + todayXP + '</b> XP hoje' }),
          el('span', { class: 'chip', html: '🔁 <b>' + due + '</b> a revisar' })
        ])
      ])
    ]));

    /* Ação principal */
    const acts = el('div', { class: 'grid g2', style: { marginTop: '16px' } });
    acts.append(el('button', {
      class: 'card', style: { textAlign: 'left', cursor: 'pointer', borderColor: due ? 'var(--acc)' : 'var(--line)' },
      onclick: () => App.go('srs')
    }, [
      el('div', { class: 'row' }, [el('span', { style: { fontSize: '26px' }, text: '🔁' }),
      el('div', { style: { flex: 1 } }, [
        el('div', { style: { fontWeight: 750, fontSize: '16px' }, text: 'Revisão de hoje' }),
        el('div', { class: 'small muted', text: due ? due + ' cards esperando — 5 a 10 minutos' : 'Nada vencido. Volte amanhã.' })
      ])])
    ]));
    const nxt = Catalog.recommend(1)[0];
    acts.append(el('button', {
      class: 'card', style: { textAlign: 'left', cursor: 'pointer' },
      onclick: () => nxt ? App.openModule(nxt.id) : App.go('map')
    }, [
      el('div', { class: 'row' }, [el('span', { style: { fontSize: '26px' }, text: '📘' }),
      el('div', { style: { flex: 1 } }, [
        el('div', { style: { fontWeight: 750, fontSize: '16px' }, text: nxt ? 'Continuar: ' + nxt.titleEn : 'Explorar o mapa' }),
        el('div', { class: 'small muted', text: nxt ? nxt.titlePt : 'Escolha um tema' })
      ])])
    ]));
    h.append(acts);

    /* Missões diárias */
    h.append(UI.sectionTitle('Missões de hoje'));
    const ms = el('div', { class: 'grid', style: { gap: '9px' } });
    Store.missions().forEach(m => {
      const row = el('div', { class: 'mission' + (m.done ? ' done' : '') }, [
        el('span', { class: 'm-i', text: m.icon }),
        el('div', { class: 'm-b' }, [
          el('div', { class: 'm-t', text: m.title }),
          UI.bar(m.cur, m.target, m.done ? 'ok' : ''),
          el('div', { class: 'small muted', style: { marginTop: '3px' }, text: Math.min(m.cur, m.target) + '/' + m.target + ' ' + m.unit })
        ])
      ]);
      row.append(m.claimed
        ? el('span', { class: 'pill ok', text: '✓ ' + m.xp + ' XP' })
        : el('button', {
          class: 'btn sm' + (m.done ? ' primary' : ''), disabled: !m.done, text: '+' + m.xp + ' XP',
          onclick: () => { if (Store.claimMission(m.id)) { UI.toast('+' + m.xp + ' XP', 'xp'); V.home(host); } }
        }));
      ms.append(row);
    });
    h.append(ms);

    /* Recomendados 2:1 */
    const recs = Catalog.recommend(6);
    if (recs.length) {
      h.append(UI.sectionTitle('Sugeridos para você', el('span', { class: 'small muted', text: '2 central : 1 eletiva' })));
      const g = el('div', { class: 'grid g-auto' });
      recs.forEach(m => g.append(UI.moduleCard(m)));
      h.append(g);
    }

    /* Progresso da semana */
    h.append(UI.sectionTitle('Sua semana'));
    h.append(el('div', { class: 'card' }, [weekChart()]));
  };

  function saudacao() {
    const hh = new Date().getHours();
    const n = Store.S.profile.name ? ', ' + Store.S.profile.name : '';
    return (hh < 6 ? 'Boa madrugada' : hh < 12 ? 'Bom dia' : hh < 19 ? 'Boa tarde' : 'Boa noite') + n;
  }

  function weekChart() {
    const box = el('div', { class: 'row', style: { alignItems: 'flex-end', gap: '10px', height: '120px' } });
    const days = [];
    for (let i = 6; i >= 0; i--) days.push(U.dayKey(U.addDays(new Date(), -i)));
    const max = Math.max(60, ...days.map(d => Store.S.xp.byDay[d] || 0));
    days.forEach(d => {
      const v = Store.S.xp.byDay[d] || 0;
      const col = el('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', height: '100%', justifyContent: 'flex-end' } }, [
        el('div', { class: 'small muted', style: { fontSize: '10px' }, text: v || '' }),
        el('div', {
          style: {
            width: '100%', height: Math.max(3, v / max * 80) + 'px', borderRadius: '6px',
            background: v ? 'linear-gradient(180deg,var(--acc),var(--acc2))' : 'var(--surf3)'
          }
        }),
        el('div', { class: 'small muted', style: { fontSize: '10px' }, text: ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'][U.fromDayKey(d).getDay()] })
      ]);
      box.append(col);
    });
    return box;
  }

  /* =======================================================
     MAPA
     ======================================================= */
  V.map = function (host, arg) {
    const h = U.clear(host);
    let level = (arg && arg.level) || Store.S.profile.level || 'A1';
    let onlyWritten = true;

    h.append(el('h1', { text: 'Mapa de temas' }));
    const cov = Content.coverage();
    h.append(el('div', { class: 'sub', text: Catalog.count() + ' módulos especificados em 30 categorias · ' + cov.written + ' escritos e jogáveis' }));

    const tabs = el('div', { class: 'tabs' });
    Catalog.LEVELS.forEach(l => {
      const t = el('button', { class: 'tab' + (l === level ? ' active' : ''), text: Catalog.LEVEL_LABEL[l] });
      t.addEventListener('click', () => { level = l; render(); tabs.querySelectorAll('.tab').forEach(x => x.classList.remove('active')); t.classList.add('active'); });
      tabs.append(t);
    });
    h.append(tabs);

    const filt = el('div', { class: 'row wrap', style: { marginTop: '12px' } });
    const tgl = el('button', { class: 'btn sm primary', text: '✅ Só jogáveis' });
    tgl.addEventListener('click', () => {
      onlyWritten = !onlyWritten;
      tgl.classList.toggle('primary', onlyWritten);
      tgl.textContent = onlyWritten ? '✅ Só jogáveis' : '👁 Mostrar todos';
      render();
    });
    filt.append(tgl);
    const search = el('input', { class: 'txt-inp', style: { flex: '1', minWidth: '180px', maxWidth: '320px' }, placeholder: '🔍 buscar tema…' });
    search.addEventListener('input', U.debounce(render, 200));
    filt.append(search);
    h.append(filt);

    const body = el('div'); h.append(body);
    render();

    function render() {
      U.clear(body);
      const q = normalize(search.value);
      const lv = Catalog.byLevel(level);
      body.append(el('div', { class: 'note info', style: { marginTop: '14px' }, html: '<b>' + Catalog.LEVEL_LABEL[level] + '</b> — ' + esc(Catalog.LEVEL_DESC[level]) }));
      const cats = Catalog.catsOf(level);
      let shown = 0;
      cats.forEach(cat => {
        let mods = lv.filter(m => m.cat === cat.id);
        if (onlyWritten) mods = mods.filter(m => Content.has(m.id));
        if (q) mods = mods.filter(m => normalize(m.titleEn + ' ' + m.titlePt + ' ' + m.id).includes(q));
        if (!mods.length) return;
        shown += mods.length;
        const done = mods.filter(m => Store.S.modules[m.id] && Store.S.modules[m.id].status === 'done').length;
        body.append(el('div', { class: 'cat-head' }, [
          el('span', { class: 'cat-dot', style: { background: cat.color } }),
          el('div', { style: { flex: 1 } }, [
            el('div', { style: { fontWeight: 750 }, text: cat.id + ' — ' + cat.name }),
            el('div', { class: 'small muted', text: cat.desc })
          ]),
          el('span', { class: 'pill', text: done + '/' + mods.length })
        ]));
        const g = el('div', { class: 'grid g-auto' });
        mods.forEach(m => g.append(UI.moduleCard(m)));
        body.append(g);
      });
      if (!shown) body.append(UI.empty('🗺️', 'Nada aqui ainda',
        onlyWritten ? 'Nenhum módulo escrito neste nível com esse filtro. Desligue "só jogáveis" para ver o catálogo completo.' : 'Nenhum módulo bate com a busca.'));
    }
  };

  /* =======================================================
     REVISÃO (SRS)
     ======================================================= */
  V.srs = function (host) {
    const h = U.clear(host);
    const q = FSRS.buildQueue();
    if (!q.queue.length) {
      h.append(el('h1', { text: 'Revisão espaçada' }));
      const done = Store.todayCounters().reviews || 0;
      h.append(UI.empty('✅', done ? 'Revisões de hoje concluídas' : 'Nada para revisar agora',
        done ? 'Você fez ' + done + ' cards hoje. O FSRS já reagendou tudo — voltar amanhã vale mais do que forçar hoje.'
          : 'Conclua um módulo para que os chunks entrem na fila de revisão.',
        el('button', { class: 'btn primary', text: 'Ir para o mapa', onclick: () => App.go('map') })));
      const fc = FSRS.forecast(14);
      if (fc.some(x => x)) {
        h.append(UI.sectionTitle('Próximos 14 dias'));
        const box = el('div', { class: 'card row', style: { alignItems: 'flex-end', gap: '5px', height: '130px' } });
        const max = Math.max(1, ...fc);
        fc.forEach((v, i) => box.append(el('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' } }, [
          el('div', { class: 'small muted', style: { fontSize: '10px' }, text: v || '' }),
          el('div', { style: { width: '100%', height: Math.max(2, v / max * 82) + 'px', background: 'linear-gradient(180deg,var(--acc),var(--acc2))', borderRadius: '4px' } }),
          el('div', { class: 'small muted', style: { fontSize: '9px' }, text: i === 0 ? 'hoje' : '+' + i })
        ])));
        h.append(box);
      }
      return;
    }

    if (q.softRecovery) h.append(el('div', { class: 'note', html: '🛟 <b>Modo recuperação suave.</b> Você tem ' + q.backlog + ' cards atrasados. Em vez de despejar tudo, o sistema libera até ' + q.cap + ' por dia até zerar.' }));

    let i = 0, right = 0;
    const wrap = el('div', { class: 'player' });
    const top = el('div', { class: 'row', style: { marginBottom: '12px' } }, [
      el('button', { class: 'btn sm ghost', text: '← Sair', onclick: () => App.go('home') }),
      el('div', { style: { flex: 1 } }, [el('div', { class: 'bar thin' }, [el('i', { style: { width: '0%' } })])]),
      el('span', { class: 'pill', text: '0/' + q.queue.length })
    ]);
    const stage = el('div');
    wrap.append(top, stage);
    h.append(wrap);
    card();

    function card() {
      if (i >= q.queue.length) return done();
      const c = q.queue[i];
      top.querySelector('.bar i').style.width = (i / q.queue.length * 100) + '%';
      top.lastChild.textContent = i + '/' + q.queue.length;

      const it = c.lex;
      const cz = Exercises.clozeOf(it);
      const typing = (i % 3 === 0);   // ~30% dos cards exigem digitar (verificação objetiva)
      U.clear(stage);

      const box = el('div', { class: 'card srs-card' });
      box.append(el('div', { class: 'small muted', text: (Content.get(it.moduleId) ? Catalog.get(it.moduleId).titleEn : '') + (c.state.due == null ? ' · card novo' : '') }));
      if (cz) {
        box.append(el('div', { class: 'srs-front', html: esc(cz.gapped).replace('____', '<span class="srs-gap"></span>') }));
        if (cz.pt) box.append(el('div', { class: 'small muted', text: cz.pt }));
      } else {
        box.append(el('div', { class: 'srs-front', text: it.meaning_pt || it.meaning_en }));
      }
      box.append(el('div', { class: 'row', style: { justifyContent: 'center' } }, [
        el('button', { class: 'btn', text: '🔊 Ouvir a frase', onclick: () => Speech.speak(cz ? cz.sentence : it.form, { rate: .9 }) })
      ]));
      stage.append(box);

      const acts = el('div', { style: { marginTop: '14px' } });
      stage.append(acts);

      if (typing) {
        const inp = el('input', { class: 'txt-inp', placeholder: 'digite o chunk…', autocomplete: 'off', spellcheck: 'false' });
        acts.append(inp); setTimeout(() => inp.focus(), 80);
        const go = () => {
          const res = answerMatch(inp.value, it.form, it.accept);
          inp.disabled = true; inp.classList.add(res === 'no' ? 'wrong' : 'correct');
          reveal(res === 'no' ? 1 : res === 'close' ? 2 : null);
        };
        acts.append(el('div', { class: 'row', style: { marginTop: '10px' } },
          [el('button', { class: 'btn primary block', text: 'Verificar', onclick: go })]));
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
      } else {
        acts.append(el('button', { class: 'btn primary lg block', text: 'Mostrar resposta', onclick: () => reveal(null) }));
      }

      function reveal(suggest) {
        U.clear(acts);
        const ans = el('div', { class: 'card tight', style: { marginBottom: '12px' } }, [
          el('div', { class: 'row' }, [
            el('div', { style: { flex: 1 } }, [
              el('div', { style: { fontSize: '19px', fontWeight: 700 }, text: it.form }),
              it.ipa ? el('div', { class: 'pron-say', text: '≈ ' + U.respell(it.ipa) }) : null,
              it.ipa ? el('div', { class: 'item-ipa', text: it.ipa }) : null,
              el('div', { class: 'item-pt', text: it.meaning_pt || it.meaning_en })
            ]),
            Exercises.audioBtn(it.form)
          ]),
          cz ? el('div', { class: 'item-ex', style: { marginTop: '8px' }, text: cz.sentence }) : null,
          it.usage_note ? el('div', { class: 'note', style: { marginTop: '8px' }, html: '⚠️ ' + esc(it.usage_note) }) : null
        ]);
        acts.append(ans);
        Speech.speak(it.form, { rate: .95 });

        const prev = FSRS.preview(c.state, Store.S.profile.level);
        const grades = el('div', { class: 'grades' });
        [[1, 'Errei', 'g1'], [2, 'Difícil', 'g2'], [3, 'Bom', 'g3'], [4, 'Fácil', 'g4']].forEach(([g, lbl, cls]) => {
          const b = el('button', { class: 'grade ' + cls + (suggest === g ? ' sel' : '') }, [
            el('b', { text: lbl }), el('span', { text: g === 1 ? '10 min' : fmtInterval(prev[g]) })
          ]);
          b.addEventListener('click', () => grade(g));
          grades.append(b);
        });
        acts.append(grades);
        acts.append(el('div', { class: 'small muted', style: { marginTop: '8px', textAlign: 'center' }, text: 'Atalhos: 1–4' }));

        const onKey = e => { if (['1', '2', '3', '4'].includes(e.key)) { document.removeEventListener('keydown', onKey); grade(+e.key); } };
        document.addEventListener('keydown', onKey);

        function grade(g) {
          document.removeEventListener('keydown', onKey);
          FSRS.schedule(c.state, g, Store.S.profile.level);
          c.state.history.push({ t: Date.now(), ok: g > 1, mech: 'flashcard' });
          if (c.state.history.length > 40) c.state.history.shift();
          if (g > 1) { right++; if (!c.state.modalities.includes('retrieved')) c.state.modalities.push('retrieved'); }
          Store.recomputeMastery(c.state);
          Store.S.stats.reviews++;
          Store.bump('reviews');
          Store.addXP(g > 1 ? 6 : 2, 'revisão');
          Store.save();
          i++; card();
        }
      }
    }

    function done() {
      Store.touchStreak();
      Store.checkAchievements();
      U.clear(stage);
      stage.append(el('div', { class: 'hero', style: { flexDirection: 'column', textAlign: 'center' } }, [
        el('div', { style: { fontSize: '48px' }, text: '🧠' }),
        el('h1', { text: 'Revisão concluída' }),
        el('div', { class: 'sub', style: { margin: 0 }, text: right + ' de ' + q.queue.length + ' recuperados corretamente' })
      ]));
      const rest = FSRS.countDue();
      stage.append(el('div', { class: 'grid', style: { gap: '10px', marginTop: '18px' } }, [
        rest ? el('button', { class: 'btn block', text: 'Continuar revisando (' + rest + ' restantes)', onclick: () => V.srs(host) }) : null,
        el('button', { class: 'btn primary block', text: 'Ir estudar um módulo', onclick: () => App.go('map') }),
        el('button', { class: 'btn ghost block', text: 'Início', onclick: () => App.go('home') })
      ]));
      top.querySelector('.bar i').style.width = '100%';
    }
  };

  /* =======================================================
     DESAFIOS
     ======================================================= */
  V.challenges = function (host) {
    const h = U.clear(host);
    h.append(el('h1', { text: 'Desafios' }));
    h.append(el('div', { class: 'sub', text: 'Prática intercalada e sob pressão: menos confortável, retenção superior. Sem ranking global, sem vidas — só você contra a sua própria memória.' }));

    const pool = Content.seenItems().filter(i => {
      const st = Store.S.items[i.id];
      return st && st.modalities.length;
    });

    /* Desafio semanal */
    const week = weekKey();
    const doneWeek = Store.S.weekly.week === week && Store.S.weekly.done;
    h.append(UI.sectionTitle('Desafio semanal'));
    h.append(el('div', { class: 'card' }, [
      el('div', { class: 'row' }, [
        el('span', { style: { fontSize: '30px' }, text: '🏆' }),
        el('div', { style: { flex: 1 } }, [
          el('h3', { style: { margin: 0 }, text: 'Interleaved Challenge' }),
          el('div', { class: 'small muted', text: 'Itens de temas misturados dos seus últimos módulos. Misturar é o antídoto para o conhecimento que só funciona dentro do módulo em que foi aprendido.' })
        ]),
        doneWeek ? el('span', { class: 'pill ok', text: '✓ ' + Store.S.weekly.score + '%' }) : null
      ]),
      el('button', {
        class: 'btn primary block', style: { marginTop: '14px' },
        disabled: pool.length < 6, text: pool.length < 6 ? 'Estude mais alguns módulos para liberar' : (doneWeek ? 'Refazer (sem XP extra)' : 'Começar — 12 itens'),
        onclick: () => runInterleaved(host, pool, doneWeek)
      })
    ]));

    /* Rodada relâmpago */
    h.append(UI.sectionTitle('Automatização'));
    const est = pool.filter(i => { const s = Store.S.items[i.id]; return s.history.filter(x => x.ok).length >= 3; });
    h.append(el('div', { class: 'card' }, [
      el('div', { class: 'row' }, [
        el('span', { style: { fontSize: '30px' }, text: '⚡' }),
        el('div', { style: { flex: 1 } }, [
          el('h3', { style: { margin: 0 }, text: 'Rodada relâmpago — 60 s' }),
          el('div', { class: 'small muted', text: 'Só itens com histórico consolidado. Fluência é velocidade de acesso, não conhecimento novo.' })
        ]),
        el('span', { class: 'pill', text: est.length + ' itens prontos' })
      ]),
      el('button', {
        class: 'btn primary block', style: { marginTop: '14px' }, disabled: est.length < 4,
        text: est.length < 4 ? 'Precisa de 4 itens consolidados' : 'Começar',
        onclick: () => runSpeed(host, est)
      })
    ]));

    /* Conquistas */
    h.append(UI.sectionTitle('Conquistas', el('span', { class: 'pill', text: Object.keys(Store.S.achievements).length + '/' + Store.ACHIEVEMENTS.length })));
    const g = el('div', { class: 'grid g2' });
    Store.ACHIEVEMENTS.forEach(a => {
      const got = Store.S.achievements[a.id];
      g.append(el('div', { class: 'ach' + (got ? '' : ' locked') }, [
        el('div', { class: 'a-i', text: a.icon }),
        el('div', { style: { flex: 1 } }, [
          el('div', { class: 'a-t', text: a.t }),
          el('div', { class: 'a-d', text: a.d }),
          got ? el('div', { class: 'small muted', style: { marginTop: '3px' }, text: '🏅 ' + U.fmtDate(got) }) : null
        ])
      ]));
    });
    h.append(g);
  };

  function weekKey() {
    const d = new Date(); const y = d.getFullYear();
    const start = new Date(y, 0, 1);
    const w = Math.ceil(((d - start) / 86400000 + start.getDay() + 1) / 7);
    return y + '-W' + w;
  }

  function runInterleaved(host, pool, alreadyDone) {
    const items = U.seededShuffle(pool, weekKey()).slice(0, 12);
    const h = U.clear(host);
    const wrap = el('div', { class: 'player' });
    const bar = el('div', { class: 'bar thin' }, [el('i', { style: { width: '0%' } })]);
    wrap.append(el('div', { class: 'row', style: { marginBottom: '14px' } }, [
      el('button', { class: 'btn sm ghost', text: '← Sair', onclick: () => App.go('challenges') }),
      el('div', { style: { flex: 1 } }, [bar])
    ]));
    const stage = el('div'); wrap.append(stage); h.append(wrap);
    let i = 0, ok = 0;
    step();
    function step() {
      bar.firstChild.style.width = (i / items.length * 100) + '%';
      if (i >= items.length) {
        const score = Math.round(ok / items.length * 100);
        if (!alreadyDone) {
          Store.S.weekly = { week: weekKey(), done: true, score };
          Store.S.weeklyDone = (Store.S.weeklyDone || 0) + 1;
          Store.addXP(60 + score, 'desafio semanal');
          Store.checkAchievements();
          Store.save(true);
        }
        U.clear(stage).append(el('div', { class: 'hero', style: { flexDirection: 'column', textAlign: 'center' } }, [
          el('div', { style: { fontSize: '46px' }, text: score >= 80 ? '🏆' : '💪' }),
          el('h1', { text: score + '%' }),
          el('div', { class: 'sub', style: { margin: 0 }, text: ok + ' de ' + items.length + ' itens recuperados entre temas misturados' })
        ]));
        stage.append(el('button', { class: 'btn primary block', style: { marginTop: '16px' }, text: 'Voltar', onclick: () => App.go('challenges') }));
        return;
      }
      const it = items[i];
      const cz = Exercises.clozeOf(it);
      U.clear(stage);
      stage.append(el('div', { class: 'small muted', text: (i + 1) + ' de ' + items.length + ' · ' + (Catalog.get(it.moduleId) ? Catalog.get(it.moduleId).titleEn : '') }));
      stage.append(el('div', { class: 'ex-prompt', style: { fontSize: '17px' }, text: cz ? cz.gapped : it.meaning_pt }));
      if (cz && cz.pt) stage.append(el('div', { class: 'small muted', style: { marginBottom: '10px' }, text: cz.pt }));
      const inp = el('input', { class: 'txt-inp', placeholder: 'em inglês…', autocomplete: 'off', spellcheck: 'false' });
      stage.append(inp); setTimeout(() => inp.focus(), 60);
      const go = () => {
        const good = answerMatch(inp.value, it.form, it.accept) !== 'no';
        if (good) ok++;
        Store.recordAttempt({ lexId: it.id, ok: good, mech: 'interleaved_challenge', retrieval: 'R3' });
        inp.disabled = true; inp.classList.add(good ? 'correct' : 'wrong');
        stage.append(Exercises.fbBox(good ? 'ok' : 'bad', (good ? '✅ ' : '❌ Era ') + '<b>' + esc(it.form) + '</b>'));
        Speech.speak(it.form, { rate: .95 });
        setTimeout(() => { i++; step(); }, good ? 700 : 1900);
      };
      stage.append(el('div', { class: 'row', style: { marginTop: '12px' } }, [el('button', { class: 'btn primary', text: 'Responder', onclick: go })]));
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    }
  }

  function runSpeed(host, items) {
    const h = U.clear(host);
    const wrap = el('div', { class: 'player' });
    wrap.append(el('div', { class: 'row', style: { marginBottom: '14px' } },
      [el('button', { class: 'btn sm ghost', text: '← Sair', onclick: () => App.go('challenges') })]));
    const box = el('div'); wrap.append(box); h.append(wrap);
    const mech = Exercises.BY_ID.speed_round;
    const payload = { items: shuffle(items), seconds: 60 };
    mech.render(box, payload, {
      attempt: o => Store.recordAttempt(o),
      finish: (ok, tot) => {
        Store.addXP(ok * 9, 'rodada relâmpago');
        Store.checkAchievements();
        U.clear(box).append(el('div', { class: 'hero', style: { flexDirection: 'column', textAlign: 'center' } }, [
          el('div', { style: { fontSize: '44px' }, text: '⚡' }),
          el('h1', { text: ok + ' itens' }),
          el('div', { class: 'sub', style: { margin: 0 }, text: 'em 60 segundos · ' + ok * 9 + ' XP' })
        ]));
        box.append(el('div', { class: 'row', style: { marginTop: '14px' } }, [
          el('button', { class: 'btn primary', text: 'De novo', onclick: () => runSpeed(host, items) }),
          el('button', { class: 'btn ghost', text: 'Voltar', onclick: () => App.go('challenges') })
        ]));
      }
    });
  }

  /* =======================================================
     TRILHA DE INPUT
     ======================================================= */
  const INPUT_SOURCES = [
    { t: 'VOA Learning English — Level 1', u: 'https://learningenglish.voanews.com/z/3613', lv: 'A1–A2', why: 'Fala deliberadamente lenta e vocabulário controlado. A melhor fonte gratuita para começar. Domínio público.' },
    { t: 'VOA Learning English — Level 2 e 3', u: 'https://learningenglish.voanews.com/', lv: 'A2–B2', why: 'Notícias, ciência, "Words and Their Stories" (idioms) e "American Stories". Texto + áudio do mesmo conteúdo.' },
    { t: 'BBC Learning English — 6 Minute English', u: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english', lv: 'B1–B2', why: '6 minutos, com transcrição, worksheet e quiz gratuitos. Contraponto britânico essencial.' },
    { t: 'BBC — Learning English from the News', u: 'https://www.bbc.co.uk/learningenglish/features/learning-english-from-the-news', lv: 'B1–B2', why: 'Notícia atual com foco em três expressões. Formato curto, hábito fácil de manter.' },
    { t: 'TED-Ed', u: 'https://ed.ted.com/', lv: 'B1–B2', why: '4–6 min, roteiro escrito (mais previsível que fala espontânea) e apoio visual forte.' },
    { t: 'TED Talks', u: 'https://www.ted.com/talks', lv: 'B1–C1', why: 'Fala planejada, boa articulação, transcrição oficial. Filtre por velocidade, não só por tema.' },
    { t: 'News in Levels', u: 'https://www.newsinlevels.com/', lv: 'A1–B1', why: 'A mesma notícia em três níveis de dificuldade — ideal para sentir a progressão.' },
    { t: 'Simple English Wikipedia', u: 'https://simple.wikipedia.org/', lv: 'A2–B1', why: 'Enciclopédia inteira em vocabulário controlado. CC BY-SA.' },
    { t: 'ER Central — leitura extensiva', u: 'https://www.er-central.com/', lv: 'A1–B2', why: '1.000+ histórias curtas com áudio e quizzes, com registro de progresso.' },
    { t: 'English e-reader — graded readers', u: 'https://english-e-reader.net/', lv: 'A1–C1', why: 'Leitura extensiva: textos fáceis (≥98% de cobertura), longos, sem dicionário. Melhor custo-benefício para vocabulário.' },
    { t: 'LibriVox — audiolivros', u: 'https://librivox.org/', lv: 'B1–C1', why: 'Domínio público, texto correspondente no Project Gutenberg. Excelente para shadowing longo.' },
    { t: 'Youglish', u: 'https://youglish.com/', lv: 'Todos', why: 'Ouça uma palavra pronunciada em centenas de vídeos reais. Ferramenta subutilizada.' },
    { t: 'Podcasts nativos (The Daily, Planet Money)', u: 'https://www.npr.org/podcasts/', lv: 'B2–C1', why: 'Fala profissional em ritmo real. O passo depois do material graduado.' }
  ];

  V.input = function (host) {
    const h = U.clear(host);
    h.append(el('h1', { text: 'Trilha de Input' }));
    h.append(el('div', { class: 'sub', text: 'Esta plataforma cobre 3–4% do input que você precisa para chegar ao C1. Os outros 96% vêm daqui. Registrar o que você consome fora daqui alinha a métrica do produto com a métrica do aprendizado.' }));

    const total = Store.inputMinutes();
    const wk = Store.S.inputLog.filter(x => U.daysBetween(x.day, dayKey()) < 7).reduce((a, b) => a + (b.minutes || 0), 0);
    h.append(el('div', { class: 'grid g3' }, [
      UI.stat('Total registrado', fmtMin(total)),
      UI.stat('Nesta semana', fmtMin(wk), 'meta: ' + fmtMin(Store.S.profile.dailyTargetMin * 7)),
      UI.stat('Registros', String(Store.S.inputLog.length))
    ]));
    h.append(el('div', { class: 'card', style: { marginTop: '14px' } }, [
      el('div', { class: 'row', style: { marginBottom: '8px' } }, [el('b', { style: { flex: 1 }, text: 'Meta semanal de input' }), el('span', { class: 'pill', text: pct(wk, Store.S.profile.dailyTargetMin * 7) + '%' })]),
      UI.bar(wk, Store.S.profile.dailyTargetMin * 7, wk >= Store.S.profile.dailyTargetMin * 7 ? 'ok' : '')
    ]));

    /* Formulário */
    h.append(UI.sectionTitle('Registrar input'));
    const f = el('div', { class: 'card grid', style: { gap: '10px' } });
    const src = el('input', { class: 'txt-inp', placeholder: 'O que você consumiu? (ex.: 6 Minute English — AI at work)' });
    const min = el('input', { class: 'txt-inp', type: 'number', min: '1', value: '15', style: { maxWidth: '120px' } });
    const type = el('select', { class: 'sel' });
    [['listening', '🎧 Listening'], ['reading', '📖 Leitura'], ['video', '📺 Vídeo/série'], ['speaking', '🗣 Conversa']].forEach(([v, t]) => type.append(el('option', { value: v, text: t })));
    const harder = el('input', { type: 'checkbox' });
    f.append(src);
    f.append(el('div', { class: 'row wrap' }, [
      min, el('span', { class: 'small muted', text: 'minutos' }), type,
      el('label', { class: 'row small', style: { gap: '6px', cursor: 'pointer' } }, [harder, el('span', { text: 'acima do meu nível (+50% XP)' })])
    ]));
    f.append(el('button', {
      class: 'btn primary', text: 'Registrar', onclick: () => {
        if (!src.value.trim()) return UI.toast('Diga o que você consumiu');
        Store.addInput({ resource: src.value.trim(), minutes: Math.max(1, +min.value || 0), type: type.value, harder: harder.checked });
        UI.toast('Input registrado 🎧', 'xp');
        V.input(host);
      }
    }));
    h.append(f);

    /* Histórico */
    if (Store.S.inputLog.length) {
      h.append(UI.sectionTitle('Histórico'));
      const list = el('div', { class: 'grid', style: { gap: '7px' } });
      Store.S.inputLog.slice().reverse().slice(0, 25).forEach(x => list.append(el('div', { class: 'card tight row' }, [
        el('span', { text: ({ listening: '🎧', reading: '📖', video: '📺', speaking: '🗣' })[x.type] || '🎧' }),
        el('div', { style: { flex: 1 } }, [el('div', { style: { fontWeight: 600 }, text: x.resource }), el('div', { class: 'small muted', text: x.day })]),
        el('span', { class: 'pill', text: x.minutes + ' min' })
      ])));
      h.append(list);
    }

    /* Recomendações curadas (Doc 6) */
    h.append(UI.sectionTitle('Onde buscar input', el('span', { class: 'small muted', text: 'curadoria do Documento 6' })));
    const g = el('div', { class: 'grid g2' });
    INPUT_SOURCES.forEach(s => g.append(el('div', { class: 'card tight' }, [
      el('div', { class: 'row' }, [
        el('a', { href: s.u, target: '_blank', rel: 'noopener', style: { fontWeight: 700, flex: 1 }, text: s.t }),
        el('span', { class: 'pill lv', text: s.lv })
      ]),
      el('div', { class: 'small muted', style: { marginTop: '6px', lineHeight: 1.5 }, text: s.why })
    ])));
    h.append(g);

    h.append(el('div', { class: 'note info', style: { marginTop: '18px' }, html: '<b>Posicionamento honesto:</b> nenhum app substitui um interlocutor humano corrigindo você. Quando estiver em B1, procure intercâmbio (Tandem, HelloTalk) ou um tutor (italki, Preply). Esta plataforma serve para você chegar lá preparado.' }));
  };

  /* =======================================================
     PROGRESSO
     ======================================================= */
  V.stats = function (host) {
    const h = U.clear(host);
    const S = Store.S;
    h.append(el('h1', { text: 'Progresso' }));

    const lp = Store.levelProgress();
    const mast = { unseen: 0, encountered: 0, recognized: 0, retrieved: 0, produced: 0, automatic: 0 };
    Object.values(S.items).forEach(i => mast[i.mastery] = (mast[i.mastery] || 0) + 1);
    const totalItems = Object.keys(S.items).length;

    h.append(el('div', { class: 'grid g4' }, [
      UI.stat('XP total', U.fmtNum(S.xp.total), 'nível ' + lp.level),
      UI.stat('Módulos concluídos', String(S.stats.modulesDone), 'de ' + Content.coverage().written + ' escritos'),
      UI.stat('Chunks no repositório', String(totalItems), (mast.produced + mast.automatic) + ' dominados'),
      UI.stat('Revisões feitas', U.fmtNum(S.stats.reviews), pct(S.stats.correct, S.stats.attempts) + '% de acerto')
    ]));

    /* Os 4 portões */
    h.append(UI.sectionTitle('Portões do nível ' + Catalog.LEVEL_LABEL[S.profile.level || 'A1'],
      el('span', { class: 'small muted', text: 'progressão por evidência, não por conclusão' })));
    const lvl = S.profile.level || 'A1';
    const coreMods = Catalog.byLevel(lvl).filter(m => m.track === 'core' && Content.has(m.id));
    const coreDone = coreMods.filter(m => S.modules[m.id] && S.modules[m.id].status === 'done').length;
    const ret = FSRS.durableRetention(lvl);
    const gates = [
      { n: 1, t: 'Cobertura', d: '≥90% dos módulos centrais do nível concluídos', v: pct(coreDone, coreMods.length || 1), th: 90, det: coreDone + '/' + coreMods.length + ' módulos centrais escritos' },
      { n: 2, t: 'Retenção durável', d: '≥80% dos itens com intervalo SRS ≥21 dias e último acerto', v: ret.pct, th: 80, det: ret.durable + '/' + ret.total + ' itens' },
      { n: 3, t: 'Compreensão', d: '≥75% num teste com material inédito do nível', v: pct(S.stats.correct, S.stats.attempts), th: 75, det: 'aproximado pela taxa geral de acerto' },
      { n: 4, t: 'Produção', d: '≥70% na rubrica de uma tarefa produtiva', v: Math.min(100, (S.stats.produced || 0) * 20), th: 70, det: (S.stats.produced || 0) + ' tarefas enviadas' }
    ];
    const gg = el('div', { class: 'grid g2' });
    gates.forEach(g => {
      const passed = g.v >= g.th;
      gg.append(el('div', { class: 'card tight' }, [
        el('div', { class: 'row' }, [
          el('span', { class: 'pill ' + (passed ? 'ok' : 'warn'), text: 'Portão ' + g.n }),
          el('b', { style: { flex: 1 }, text: g.t }),
          el('span', { class: 'pill', text: g.v + '% / ' + g.th + '%' })
        ]),
        el('div', { style: { marginTop: '8px' } }, [UI.bar(g.v, 100, passed ? 'ok' : 'warn')]),
        el('div', { class: 'small muted', style: { marginTop: '6px' }, text: g.d }),
        el('div', { class: 'small', style: { marginTop: '2px', opacity: .7 }, text: g.det })
      ]));
    });
    h.append(gg);
    const allPassed = gates.every(g => g.v >= g.th);
    S.gates[lvl] = { passed: allPassed, at: Date.now() };
    if (allPassed) h.append(el('div', { class: 'note ok', style: { marginTop: '12px' }, html: '🎓 <b>Os quatro portões do ' + Catalog.LEVEL_LABEL[lvl] + ' estão abertos.</b> Você pode subir de nível em Ajustes.' }));

    /* Modalidades */
    h.append(UI.sectionTitle('Domínio por modalidade', el('span', { class: 'small muted', text: 'ouvir → ler → recuperar → produzir' })));
    const order = [['encountered', 'Encontrado', 'var(--surf3)'], ['recognized', 'Reconhecido', '#94a3b8'],
    ['retrieved', 'Recuperado', 'var(--info)'], ['produced', 'Produzido', 'var(--ok)'], ['automatic', 'Automático', 'var(--acc)']];
    const mrow = el('div', { class: 'card' });
    const stack = el('div', { class: 'row', style: { gap: '2px', height: '26px', borderRadius: '8px', overflow: 'hidden', marginBottom: '12px' } });
    order.forEach(([k, lbl, col]) => {
      const n = mast[k] || 0;
      if (!n) return;
      stack.append(el('div', { style: { width: (n / Math.max(1, totalItems) * 100) + '%', background: col }, title: lbl + ': ' + n }));
    });
    mrow.append(stack);
    order.forEach(([k, lbl, col]) => mrow.append(el('div', { class: 'row small', style: { padding: '4px 0' } }, [
      el('span', { style: { width: '11px', height: '11px', borderRadius: '3px', background: col } }),
      el('span', { style: { flex: 1 }, text: lbl }), el('b', { text: mast[k] || 0 })
    ])));
    h.append(mrow);

    /* Heatmap */
    h.append(UI.sectionTitle('Calendário de estudos'));
    const heat = el('div', { class: 'heat' });
    const start = U.addDays(new Date(), -139);
    for (let i = 0; i < 140; i++) {
      const d = U.dayKey(U.addDays(start, i));
      const v = S.xp.byDay[d] || 0;
      const lvl2 = v === 0 ? 0 : v < 40 ? 1 : v < 100 ? 2 : v < 200 ? 3 : 4;
      heat.append(el('div', { class: 'hc', 'data-l': lvl2, title: d + ': ' + v + ' XP' }));
    }
    h.append(el('div', { class: 'card', style: { overflowX: 'auto' } }, [heat,
      el('div', { class: 'row small muted', style: { marginTop: '10px' } }, [
        el('span', { text: 'menos' }),
        ...[0, 1, 2, 3, 4].map(l => el('div', { class: 'hc', 'data-l': l })),
        el('span', { text: 'mais' }),
        el('span', { style: { flex: 1 } }),
        el('span', { text: '🔥 melhor sequência: ' + S.streak.best + ' dias' })
      ])
    ]));

    /* Eficácia por mecânica */
    const mechs = Object.keys(S.mechanics);
    if (mechs.length) {
      h.append(UI.sectionTitle('Eficácia por mecânica', el('span', { class: 'small muted', text: 'permite podar o catálogo com dados, não com opinião' })));
      const t = el('table', { class: 'tbl' });
      t.append(el('thead', {}, [el('tr', {}, [el('th', { text: 'Mecânica' }), el('th', { text: 'Tentativas' }), el('th', { text: 'Acerto' })])]));
      const tb = el('tbody');
      mechs.sort((a, b) => S.mechanics[b].attempts - S.mechanics[a].attempts).forEach(k => {
        const m = S.mechanics[k], def = Exercises.BY_ID[k];
        tb.append(el('tr', {}, [
          el('td', {}, [el('div', { style: { fontWeight: 600 }, text: (def ? def.icon + ' ' + def.name : k) }), def ? el('div', { class: 'small muted', text: def.R }) : null]),
          el('td', { text: m.attempts }),
          el('td', {}, [el('div', { class: 'row' }, [el('b', { text: pct(m.correct, m.attempts) + '%' })]), UI.bar(m.correct, m.attempts)])
        ]));
      });
      t.append(tb);
      h.append(el('div', { class: 'card', style: { overflowX: 'auto' } }, [t]));
    }

    /* Perfil de erro PT→EN */
    const errs = Object.keys(S.errors).filter(k => S.errors[k] > 0);
    if (errs.length) {
      h.append(UI.sectionTitle('Seu perfil de interferência PT→EN'));
      const list = el('div', { class: 'grid', style: { gap: '8px' } });
      errs.sort((a, b) => S.errors[b] - S.errors[a]).slice(0, 10).forEach(k => {
        const x = Content.l1(k);
        list.append(el('div', { class: 'card tight' }, [
          el('div', { class: 'row' }, [
            el('div', { style: { flex: 1 } }, [
              el('div', {}, [el('span', { class: 'wrong', text: x ? x.wrong : k }), el('span', { text: ' → ' }), el('span', { class: 'right', text: x ? x.correct_forms[0] : '' })]),
              x ? el('div', { class: 'small muted', text: x.why_pt || '' }) : null
            ]),
            el('span', { class: 'pill bad', text: S.errors[k] + '×' })
          ])
        ]));
      });
      h.append(list);
    }

    /* Carga futura */
    const fc = FSRS.forecast(14);
    if (fc.some(x => x)) {
      h.append(UI.sectionTitle('Carga de revisão — próximos 14 dias'));
      const box = el('div', { class: 'card row', style: { alignItems: 'flex-end', gap: '5px', height: '140px' } });
      const max = Math.max(1, ...fc);
      fc.forEach((v, i) => box.append(el('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' } }, [
        el('div', { class: 'small muted', style: { fontSize: '10px' }, text: v || '' }),
        el('div', { style: { width: '100%', height: Math.max(2, v / max * 88) + 'px', background: 'linear-gradient(180deg,var(--acc),var(--acc2))', borderRadius: '4px' } }),
        el('div', { class: 'small muted', style: { fontSize: '9px' }, text: i === 0 ? 'hoje' : '+' + i })
      ])));
      h.append(box);
    }
  };

  /* =======================================================
     AJUSTES
     ======================================================= */
  V.settings = function (host) {
    const h = U.clear(host);
    const p = Store.S.profile;
    h.append(el('h1', { text: 'Ajustes' }));

    const s1 = UI.card('Aprendizagem', []);
    s1.append(setting('Nível atual', 'Define o que é sugerido e a retenção-alvo do FSRS (0,90 em A1–A2; 0,85 acima).',
      selectOf(Catalog.LEVELS.map(l => [l, Catalog.LEVEL_LABEL[l]]), p.level || 'A1', v => { p.level = v; Store.save(true); UI.toast('Nível: ' + Catalog.LEVEL_LABEL[v]); })));
    s1.append(setting('Meta diária', 'Minutos por dia. Meta imposta gera abandono; ajuste ao que você sustenta.',
      selectOf([10, 15, 20, 30, 45, 60].map(m => [m, m + ' min']), p.dailyTargetMin, v => { p.dailyTargetMin = +v; Store.save(true); })));
    s1.append(setting('Teto diário de revisões', 'Backlog gigante é a causa nº 1 de abandono em SRS. Acima de 2× o teto, entra o modo recuperação suave.',
      selectOf([20, 30, 40, 60, 80, 120].map(m => [m, m + ' cards']), p.srsDailyCap, v => { p.srsDailyCap = +v; Store.save(true); })));
    h.append(s1);

    const s2 = UI.card('Áudio e voz', []);
    const vs = Speech.enVoices();
    if (!Speech.available || !vs.length) {
      s2.append(el('div', { class: 'note bad', html: 'Nenhuma voz em inglês foi encontrada neste navegador. O áudio usa a Web Speech API do sistema. No Windows, instale vozes em <b>Configurações → Hora e Idioma → Voz</b>, ou abra a plataforma no Chrome/Edge.' }));
    }
    s2.append(setting('Sotaque preferido', 'AmE via vozes en-US, BrE via en-GB. Cobrir as duas variedades é requisito do curso.',
      selectOf([['AmE', 'Americano (en-US)'], ['BrE', 'Britânico (en-GB)'], ['AuE', 'Australiano (en-AU)']], p.accentPref, v => { p.accentPref = v; p.voiceURI = null; Store.save(true); Speech.speak('This is how I sound now.'); })));
    if (vs.length) s2.append(setting('Voz específica', 'Opcional — sobrepõe o sotaque acima.',
      selectOf([['', '(automática)']].concat(vs.map(v => [v.voiceURI, v.name + ' · ' + v.lang])), p.voiceURI || '', v => { p.voiceURI = v || null; Store.save(true); Speech.speak('This is how I sound now.'); })));
    const rng = el('input', { type: 'range', min: '0.6', max: '1.2', step: '0.05', value: p.voiceRate });
    rng.addEventListener('change', () => { p.voiceRate = +rng.value; Store.save(true); Speech.speak('This is my speaking speed.'); });
    s2.append(setting('Velocidade base', 'A1–A2 pede fala mais lenta; a partir do B1, aproxime do natural.', rng));
    s2.append(el('button', { class: 'btn sm', style: { marginTop: '8px' }, text: '🔊 Testar', onclick: () => Speech.speak("I'd rather not talk about it right now, if that's okay.") }));
    h.append(s2);

    const s3 = UI.card('Aparência', []);
    s3.append(setting('Tema', 'Claro ou escuro.',
      selectOf([['dark', 'Escuro'], ['light', 'Claro']], p.theme, v => { p.theme = v; App.applyTheme(); Store.save(true); })));
    h.append(s3);

    const s4 = UI.card('Seus dados', []);
    s4.append(el('div', { class: 'note info', html: 'Tudo fica <b>só neste navegador</b> (localStorage). Nada sai do seu computador. Se você limpar os dados do navegador, o progresso vai junto — exporte um backup de vez em quando.' }));
    if (Store.memoryOnly) s4.append(el('div', { class: 'note bad', html: '⚠️ O navegador está bloqueando o armazenamento local. O progresso <b>não está sendo salvo</b>. Abra a plataforma por um servidor local ou permita cookies/armazenamento para arquivos locais.' }));
    s4.append(el('div', { class: 'row wrap', style: { marginTop: '12px' } }, [
      el('button', {
        class: 'btn primary', text: '⬇️ Exportar backup', onclick: () => {
          UI.download('fluent-backup-' + dayKey() + '.json', Store.exportJSON());
          UI.toast('Backup baixado');
        }
      }),
      (() => {
        const inp = el('input', { type: 'file', accept: '.json', style: { display: 'none' } });
        inp.addEventListener('change', () => {
          const f = inp.files[0]; if (!f) return;
          const r = new FileReader();
          r.onload = () => {
            try { Store.importJSON(r.result); UI.toast('Backup restaurado'); App.go('home'); }
            catch (e) { UI.modal({ title: 'Falhou', body: 'Não consegui ler esse arquivo: ' + esc(e.message) }); }
          };
          r.readAsText(f);
        });
        const b = el('button', { class: 'btn', text: '⬆️ Importar backup', onclick: () => inp.click() });
        const w = el('span'); w.append(b, inp); return w;
      })(),
      el('button', {
        class: 'btn bad', text: '🗑 Apagar tudo', onclick: () => UI.modal({
          title: 'Apagar todo o progresso?', body: 'Isso remove XP, streak, itens no SRS e módulos concluídos. Não dá para desfazer.',
          actions: [{ label: 'Cancelar', class: 'btn' }, { label: 'Apagar', class: 'btn bad', onClick: () => { Store.reset(); location.reload(); } }]
        })
      })
    ]));
    h.append(s4);

    /* Cobertura do conteúdo */
    const cov = Content.coverage();
    const s5 = UI.card('Conteúdo instalado', []);
    s5.append(el('div', { class: 'grid g3', style: { marginBottom: '12px' } }, [
      UI.stat('Módulos escritos', cov.written + '/' + cov.total),
      UI.stat('Itens lexicais', String(cov.lexItems)),
      UI.stat('Armadilhas PT→EN', String(cov.l1Items))
    ]));
    Catalog.LEVELS.forEach(l => {
      const c = cov.byLevel[l];
      s5.append(el('div', { class: 'row', style: { padding: '6px 0' } }, [
        el('span', { class: 'pill lv', text: Catalog.LEVEL_LABEL[l] }),
        el('div', { style: { flex: 1 } }, [UI.bar(c.written, c.total)]),
        el('span', { class: 'small muted', text: c.written + '/' + c.total })
      ]));
    });
    s5.append(el('div', { class: 'small muted', style: { marginTop: '10px' }, text: 'Novos módulos são arquivos .js na pasta /content, registrados em content/_manifest.js. Veja COMO-ADICIONAR-CONTEUDO.md.' }));
    h.append(s5);

    h.append(el('div', { class: 'small muted', style: { marginTop: '20px', textAlign: 'center' }, text: 'Fluent · construído sobre os sete documentos de planejamento · roda 100% local' }));

    function setting(t, d, ctrl) {
      return el('div', { class: 'setting' }, [
        el('div', { class: 's-b' }, [el('div', { class: 's-t', text: t }), el('div', { class: 's-d', text: d })]), ctrl
      ]);
    }
    function selectOf(pairs, cur, onChange) {
      const s = el('select', { class: 'sel' });
      pairs.forEach(([v, t]) => s.append(el('option', { value: v, text: t, selected: String(v) === String(cur) ? 'selected' : null })));
      s.addEventListener('change', () => onChange(s.value));
      return s;
    }
  };

  global.Views = V;
})(window);

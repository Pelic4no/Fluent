/* =========================================================
   content.js — registro e carregamento dos módulos escritos
   Cada arquivo em /content chama Content.register({...}).
   O índice lexical é global: um item existe uma vez e é
   referenciado por vários módulos (Doc 7 §1).
   ========================================================= */
(function (global) {
  'use strict';

  const MODULES = {};   // id do módulo -> conteúdo completo
  const LEX = {};       // id do item lexical -> item (+ moduleId de origem)
  const L1 = {};        // id de interferência PT→EN -> registro
  const GRAMMAR = {};   // id do ponto gramatical

  function register(mod) {
    if (!mod || !mod.id) { console.warn('Módulo sem id ignorado'); return; }
    if (!Catalog.get(mod.id)) console.warn('Módulo fora do catálogo:', mod.id);
    MODULES[mod.id] = mod;

    (mod.items || []).forEach((it, i) => {
      if (!it.id) it.id = mod.id + '#' + String(i + 1).padStart(2, '0');
      it.moduleId = mod.id;
      it.level = it.level || Catalog.levelOf(mod.id);
      LEX[it.id] = it;
    });
    (mod.l1 || []).forEach(x => { if (x.id) L1[x.id] = x; });
    if (mod.grammar && mod.grammar.id) GRAMMAR[mod.grammar.id] = mod.grammar;
  }

  const has = id => !!MODULES[id];
  const get = id => MODULES[id];
  const lex = id => LEX[id];
  const allLex = () => Object.values(LEX);
  const l1 = id => L1[id];
  const allL1 = () => Object.values(L1);

  /* Itens-alvo de um módulo, já resolvidos */
  function targets(moduleId) {
    const m = MODULES[moduleId];
    return m ? (m.items || []) : [];
  }
  /* Itens reciclados: referências a itens de módulos anteriores */
  function recycled(moduleId) {
    const m = MODULES[moduleId];
    if (!m || !m.recycled) return [];
    return m.recycled.map(id => LEX[id]).filter(Boolean);
  }
  function recyclingPct(moduleId) {
    const t = targets(moduleId).length, r = recycled(moduleId).length;
    return t + r ? Math.round(r / (t + r) * 100) : 0;
  }

  /* Distratores de qualidade: erros típicos de brasileiros, nunca aleatórios (Doc 5 §A2) */
  function distractorsFor(item, n) {
    const out = [];
    (item.common_errors || []).forEach(e => out.push({ text: e, errorType: 'common_error' }));
    allL1().forEach(x => {
      if ((x.related || []).includes(item.id) && x.wrong) out.push({ text: x.wrong, errorType: x.category, l1Id: x.id });
    });
    // completa com formas de outros itens do mesmo nível
    if (out.length < (n || 3)) {
      const sameLevel = allLex().filter(i => i.id !== item.id && i.level === item.level);
      U.shuffle(sameLevel).slice(0, (n || 3) - out.length).forEach(i => out.push({ text: i.form, errorType: 'other_item' }));
    }
    return U.shuffle(out).slice(0, n || 3);
  }

  /* Pool global de itens já vistos pelo aluno — usado no desafio intercalado */
  function seenItems() {
    return Object.keys(Store.S.items).map(id => LEX[id]).filter(Boolean);
  }

  /* ---------- Carregador dinâmico (funciona em file:// e http://) ---------- */
  function loadAll(files) {
    return new Promise(resolve => {
      if (!files || !files.length) return resolve(0);
      let pending = files.length, loaded = 0;
      files.forEach(f => {
        const s = document.createElement('script');
        s.src = 'content/' + f;
        s.onload = () => { loaded++; if (--pending === 0) resolve(loaded); };
        s.onerror = () => { console.warn('Falha ao carregar conteúdo:', f); if (--pending === 0) resolve(loaded); };
        document.head.appendChild(s);
      });
    });
  }

  /* ---------- Estatísticas de cobertura do catálogo ---------- */
  function coverage() {
    const total = Catalog.ALL.length;
    const written = Object.keys(MODULES).length;
    const byLevel = {};
    Catalog.LEVELS.forEach(l => {
      const all = Catalog.byLevel(l);
      byLevel[l] = { total: all.length, written: all.filter(m => MODULES[m.id]).length };
    });
    return { total, written, byLevel, lexItems: Object.keys(LEX).length, l1Items: Object.keys(L1).length };
  }

  global.Content = {
    register, has, get, lex, allLex, l1, allL1, targets, recycled, recyclingPct,
    distractorsFor, seenItems, loadAll, coverage,
    get MODULES() { return MODULES; }
  };
})(window);

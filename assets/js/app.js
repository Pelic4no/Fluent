/* =========================================================
   app.js — roteador, chassis e inicialização
   ========================================================= */
(function (global) {
  'use strict';
  const { el, $, $$ } = U;

  let current = 'home';
  const main = () => $('#main');

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', Store.S.profile.theme || 'dark');
  }

  function go(view, arg) {
    Speech.stop();
    current = view;
    $$('.nav-item, .bn-item').forEach(b => b.classList.toggle('active', b.dataset.nav === view));
    closeMenu();
    const fn = Views[view] || Views.home;
    try { fn(main(), arg); } catch (e) { console.error(e); main().innerHTML = '<div class="card">Erro ao abrir esta tela. Veja o console (F12).</div>'; }
    refreshChrome();
    window.scrollTo({ top: 0 });
    try { location.hash = '#' + view; } catch (e) { }
  }

  function openModule(id) {
    Speech.stop();
    current = 'module';
    $$('.nav-item, .bn-item').forEach(b => b.classList.remove('active'));
    closeMenu();
    Session.start(id, main(), () => go('map'));
    refreshChrome();
    try { location.hash = '#m/' + id; } catch (e) { }
  }

  function refreshChrome() {
    const S = Store.S;
    const lp = Store.levelProgress();
    const streak = Store.streakAlive();
    const due = FSRS.countDue();
    U.clear($('#topbar-stats')).append(
      el('span', { class: 'chip fire', html: '🔥 <b>' + streak + '</b>' }),
      el('span', { class: 'chip acc hide-sm', html: '⚡ <b>' + U.fmtNum(S.xp.total) + '</b> XP' }),
      el('span', { class: 'chip hide-sm', html: 'Nv <b>' + lp.level + '</b>' })
    );
    $('#nav-due').textContent = due || '';
    $('#bn-due').textContent = due ? ' ' : '';
  }

  function closeMenu() {
    $('#sidebar').classList.remove('open');
    $('#scrim').classList.remove('on');
  }

  /* ---------- Boot ---------- */
  async function boot() {
    Store.load();
    applyTheme();

    // Durabilidade do progresso: restaura de progress.json se o disco
    // tiver algo mais novo, e liga o espelhamento automático. Roda antes
    // de qualquer tela aparecer, para o aluno nunca ver dado velho.
    if (global.Sync) {
      try { await Sync.init(); }
      catch (e) { console.warn('Sync indisponível; seguindo só com o navegador.', e); }
    }

    // carrega os módulos de conteúdo declarados no manifesto
    await Content.loadAll(global.CONTENT_FILES || []);

    // vozes do TTS podem chegar assincronamente
    if (Speech.available && !Speech.voices.length) await new Promise(r => setTimeout(r, 350));

    $('#boot').classList.add('hidden');
    $('#app').classList.remove('hidden');

    // navegação
    $$('[data-nav]').forEach(b => b.addEventListener('click', () => go(b.dataset.nav)));
    $('#btn-theme').addEventListener('click', () => {
      Store.S.profile.theme = Store.S.profile.theme === 'dark' ? 'light' : 'dark';
      applyTheme(); Store.save(true);
    });
    $('#btn-menu').addEventListener('click', () => {
      $('#sidebar').classList.toggle('open');
      $('#scrim').classList.toggle('on');
    });
    $('#scrim').addEventListener('click', closeMenu);

    // eventos de gamificação
    Store.on('levelup', d => UI.toast('🎉 Você chegou ao nível ' + d.level + '!', 'xp'));
    Store.on('achievement', a => UI.toast(a.icon + ' ' + a.t, 'xp'));
    Store.on('freeze', () => UI.toast('🧊 Congelamento usado — sua sequência continua'));

    window.addEventListener('hashchange', routeFromHash);

    if (!Store.S.profile.onboarded) { Views.onboarding(main()); refreshChrome(); }
    else routeFromHash();

    // salva antes de fechar
    window.addEventListener('beforeunload', () => Store.save(true));
  }

  function routeFromHash() {
    const hash = (location.hash || '#home').slice(1);
    if (hash.startsWith('m/')) {
      const id = hash.slice(2);
      if (Content.has(id)) return openModule(id);
      return go('map');
    }
    go(Views[hash] ? hash : 'home');
  }

  global.App = { go, openModule, applyTheme, refreshChrome, get current() { return current; } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);

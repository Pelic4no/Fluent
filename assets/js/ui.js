/* =========================================================
   ui.js — componentes visuais reutilizáveis
   ========================================================= */
(function (global) {
  'use strict';
  const { el, esc, pct } = U;

  function toast(msg, kind) {
    const root = U.$('#toasts');
    const t = el('div', { class: 'toast' + (kind ? ' ' + kind : ''), text: msg });
    root.append(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(10px)'; }, 2200);
    setTimeout(() => t.remove(), 2600);
  }

  function modal(opts) {
    const root = U.$('#modal-root');
    const bg = el('div', { class: 'modal-bg' });
    const box = el('div', { class: 'modal' });
    if (opts.title) box.append(el('h2', { text: opts.title }));
    if (opts.bodyNode) box.append(opts.bodyNode);
    else if (opts.body) box.append(el('div', { class: 'reading', style: { fontSize: '15px' }, html: opts.body }));
    const acts = el('div', { class: 'row wrap', style: { marginTop: '18px', justifyContent: 'flex-end' } });
    (opts.actions || [{ label: 'Fechar', class: 'btn primary' }]).forEach(a => {
      acts.append(el('button', {
        class: a.class || 'btn', text: a.label,
        onclick: () => { close(); a.onClick && a.onClick(); }
      }));
    });
    box.append(acts);
    bg.append(box);
    bg.addEventListener('click', e => { if (e.target === bg) close(); });
    root.append(bg);
    function close() { bg.remove(); }
    return { close };
  }

  function card(title, children, extra) {
    const c = el('div', Object.assign({ class: 'card' }, extra || {}));
    if (title) c.append(el('h2', { text: title }));
    (Array.isArray(children) ? children : [children]).forEach(x => x && c.append(x));
    return c;
  }

  function stat(k, v, d) {
    return el('div', { class: 'stat' }, [
      el('div', { class: 'k', text: k }),
      el('div', { class: 'v', text: v }),
      d ? el('div', { class: 'd', text: d }) : null
    ]);
  }

  function bar(value, max, cls) {
    return el('div', { class: 'bar ' + (cls || '') }, [el('i', { style: { width: Math.min(100, pct(value, max)) + '%' } })]);
  }

  function ring(percent, label) {
    return el('div', { class: 'ring', style: { '--p': percent } }, [el('span', { text: label != null ? label : percent + '%' })]);
  }

  function sectionTitle(t, right) {
    return el('div', { class: 'section-title' }, [el('h2', { text: t }), right || null]);
  }

  function empty(icon, title, desc, action) {
    return el('div', { class: 'card', style: { textAlign: 'center', padding: '38px 20px' } }, [
      el('div', { style: { fontSize: '40px', marginBottom: '10px' }, text: icon }),
      el('h3', { text: title }),
      el('div', { class: 'small muted', style: { maxWidth: '380px', margin: '0 auto 14px' }, text: desc }),
      action || null
    ]);
  }

  /* Cartão de módulo usado no mapa e na home */
  function moduleCard(m, opts) {
    opts = opts || {};
    const st = Store.S.modules[m.id];
    const written = Content.has(m.id);
    const avail = Catalog.isAvailable(m);
    const done = st && st.status === 'done';
    const cls = 'mod' + (done ? ' done' : '') + (!written ? ' locked' : (avail ? ' ready' : ' locked'));
    const c = el('div', { class: cls });
    c.append(el('div', { class: 'mod-title', text: m.titleEn }));
    c.append(el('div', { class: 'mod-pt', text: m.titlePt }));
    const meta = el('div', { class: 'mod-meta' }, [
      el('span', { class: 'pill lv', text: Catalog.LEVEL_LABEL[m.level] }),
      el('span', { class: 'pill ' + (m.track === 'core' ? 'core' : 'elective'), text: m.track === 'core' ? 'central' : 'eletiva' }),
      !written ? el('span', { class: 'pill warn', text: 'em breve' }) : null,
      written && st && st.status === 'started' && !done ? el('span', { class: 'pill', text: 'começado' }) : null
    ]);
    c.append(meta);
    if (written && Content.get(m.id)) {
      const items = Content.targets(m.id);
      const mast = items.length ? Math.round(items.reduce((a, it) => {
        const s = Store.S.items[it.id]; return a + (s ? Store.masteryPct(s) : 0);
      }, 0) / items.length) : 0;
      if (st) c.append(el('div', { class: 'bar thin' }, [el('i', { style: { width: mast + '%' } })]));
    }
    if (written) c.addEventListener('click', () => {
      if (!avail) { toast('Faça antes: ' + m.prereq); return; }
      App.openModule(m.id);
    });
    else c.addEventListener('click', () => modal({
      title: m.titleEn,
      body: '<p>' + esc(m.titlePt) + '</p><p class="small">Este módulo está especificado no catálogo (Documento 3) mas o conteúdo ainda não foi escrito.</p>' +
        '<p class="small muted">Categoria: ' + esc(Catalog.CATS[m.cat].name) + ' · Nível ' + m.level + ' · Trilha ' + (m.track === 'core' ? 'central' : 'eletiva') +
        (m.prereq ? ' · Pressupõe: ' + esc(m.prereq) : '') + '</p>'
    }));
    return c;
  }

  function download(filename, text) {
    const blob = new Blob([text], { type: 'application/json' });
    const a = el('a', { href: URL.createObjectURL(blob), download: filename });
    document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  global.UI = { toast, modal, card, stat, bar, ring, sectionTitle, empty, moduleCard, download };
})(window);

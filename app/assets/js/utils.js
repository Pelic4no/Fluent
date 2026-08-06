/* =========================================================
   utils.js — helpers de DOM, texto, datas e aleatoriedade
   ========================================================= */
(function (global) {
  'use strict';

  /* ---------- DOM ---------- */
  function el(tag, attrs, children) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else if (k.startsWith('data') || k === 'for') n.setAttribute(k === 'for' ? 'for' : k, v);
      else n.setAttribute(k, v);
    }
    if (children != null) (Array.isArray(children) ? children : [children]).forEach(c => {
      if (c === null || c === undefined || c === false) return;
      n.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return n;
  }
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const clear = n => { while (n.firstChild) n.removeChild(n.firstChild); return n; };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ---------- Aleatoriedade ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* seeded RNG — para desafios diários estáveis dentro do mesmo dia */
  function seededRandom(seed) {
    let s = 0;
    const str = String(seed);
    for (let i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function seededShuffle(arr, seed) {
    const rnd = seededRandom(seed), a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ---------- Datas ---------- */
  const DAY_MS = 86400000;
  function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function dayKey(d) {
    d = d || new Date();
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function fromDayKey(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
  function daysBetween(a, b) { return Math.round((fromDayKey(b) - fromDayKey(a)) / DAY_MS); }
  function addDays(date, n) { const d = new Date(date); d.setDate(d.getDate() + n); return d; }
  function fmtDate(ts) {
    const d = new Date(ts);
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
  }
  function fmtInterval(days) {
    if (days < 1) return Math.max(1, Math.round(days * 24)) + 'h';
    if (days < 30) return Math.round(days) + 'd';
    if (days < 365) return (days / 30).toFixed(days < 90 ? 1 : 0) + 'm';
    return (days / 365).toFixed(1) + 'a';
  }
  function fmtMin(m) {
    if (m < 60) return Math.round(m) + ' min';
    const h = Math.floor(m / 60), r = Math.round(m % 60);
    return h + 'h' + (r ? ' ' + r + 'min' : '');
  }

  /* ---------- Texto / comparação de respostas ---------- */
  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD').replace(new RegExp('[\\u0300-\\u036f]', 'g'), '').replace(/[̀-ͯ]/g, '')
      .replace(/[’‘`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[.,!?;:"()\[\]]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  /* distância de Levenshtein — tolera erro de digitação leve */
  function lev(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = new Array(n + 1), cur = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      cur[0] = i;
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      [prev, cur] = [cur, prev];
    }
    return prev[n];
  }
  /* answerMatch: 'exact' | 'close' | 'no' */
  function answerMatch(given, expected, alts) {
    const g = normalize(given);
    if (!g) return 'no';
    const cands = [expected].concat(alts || []).filter(Boolean).map(normalize);
    if (cands.includes(g)) return 'exact';
    for (const c of cands) {
      const d = lev(g, c);
      const tol = c.length <= 4 ? 0 : c.length <= 8 ? 1 : c.length <= 16 ? 2 : 3;
      if (d <= tol) return 'close';
    }
    return 'no';
  }
  const words = s => String(s || '').trim().split(/\s+/).filter(Boolean);
  const wordCount = s => words(s).length;
  const titleCase = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* Remove pontuação de borda mantendo apóstrofos internos */
  function bareWord(w) { return w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, ''); }

  /* ---------- Números ---------- */
  const pct = (a, b) => b ? Math.round((a / b) * 100) : 0;
  const fmtNum = n => (n || 0).toLocaleString('pt-BR');

  /* ---------- Debounce ---------- */
  function debounce(fn, ms) {
    let t; return function () { clearTimeout(t); const a = arguments, c = this; t = setTimeout(() => fn.apply(c, a), ms); };
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  global.U = {
    el, $, $$, clear, esc,
    shuffle, pick, sample, clamp, seededRandom, seededShuffle,
    DAY_MS, today, dayKey, fromDayKey, daysBetween, addDays, fmtDate, fmtInterval, fmtMin,
    normalize, lev, answerMatch, words, wordCount, titleCase, bareWord,
    pct, fmtNum, debounce, sleep
  };
})(window);

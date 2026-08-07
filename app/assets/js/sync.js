/* =========================================================
   sync.js — durabilidade do progresso

   O problema que este arquivo resolve: localStorage é frágil.
   Some se o usuário limpa os dados do navegador, se troca de
   navegador, ou se abre o app por outra origem (file:// x
   localhost). Perder meses de revisão espaçada por causa disso
   seria inaceitável.

   Estratégia em três camadas, da mais forte para a mais fraca:

     1. ARQUIVO EM DISCO (Fluent.exe / servidor.js)
        O app envia o estado para /api/progress e o servidor grava
        progress.json ao lado do executável. Sobrevive a limpeza
        de dados, troca de navegador e reinstalação do app.

     2. ARMAZENAMENTO PERSISTENTE (PWA / Android)
        Sem servidor, pede navigator.storage.persist(), que marca
        os dados como não-descartáveis pelo sistema.

     3. localStorage
        Sempre presente, é a camada base já implementada no store.

   Atualizar o app nunca toca em nenhuma das três: o service worker
   troca só o código em cache, e o progresso vive fora dele.
   ========================================================= */
(function (global) {
  'use strict';

  const API = 'api/progress';
  let hasServer = false;
  let lastSent = '';
  let sendTimer = null;

  const now = () => Date.now();

  /* ---------- Camada 1: arquivo em disco ---------- */

  async function serverGet() {
    try {
      const r = await fetch(API, { cache: 'no-store' });
      if (!r.ok) return null;
      const body = await r.json();
      hasServer = true;
      return body && body.state ? body : null;
    } catch (e) { return null; }
  }

  async function serverPut(state, savedAt) {
    if (!hasServer) return false;
    try {
      const r = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ savedAt: savedAt || now(), state: state })
      });
      return r.ok;
    } catch (e) { return false; }
  }

  /* Envia com debounce para não gravar em disco a cada clique */
  function scheduleSend() {
    if (!hasServer) return;
    if (sendTimer) clearTimeout(sendTimer);
    sendTimer = setTimeout(() => {
      sendTimer = null;
      let json;
      try { json = JSON.stringify(Store.S); } catch (e) { return; }
      if (json === lastSent) return;      // nada mudou de fato
      lastSent = json;
      serverPut(JSON.parse(json), now());
    }, 1200);
  }

  /* ---------- Camada 2: armazenamento persistente ---------- */

  async function requestPersistence() {
    try {
      if (!navigator.storage || !navigator.storage.persist) return null;
      if (await navigator.storage.persisted()) return true;
      return await navigator.storage.persist();
    } catch (e) { return null; }
  }

  /* ---------- Reconciliação na abertura ---------- */
  /* Regra: vence o mais recente. O disco só substitui o navegador
     se for estritamente mais novo, para nunca reverter progresso
     feito offline no celular. */

  function localSavedAt() {
    const s = Store.S;
    return (s && s.meta && s.meta.savedAt) || 0;
  }

  function stampLocal() {
    const s = Store.S;
    if (!s.meta) s.meta = {};
    s.meta.savedAt = now();
  }

  async function reconcile() {
    const remote = await serverGet();
    if (!remote) return { source: 'local', hasServer: false };

    const localTs = localSavedAt();
    const remoteTs = remote.savedAt || 0;
    const localEmpty = !localTs && !(Store.S && Store.S.xp && Store.S.xp.total);

    if (remoteTs > localTs || localEmpty) {
      try {
        Store.importJSON(JSON.stringify(remote.state));
        lastSent = JSON.stringify(Store.S);
        return { source: 'disk', hasServer: true, restored: true };
      } catch (e) {
        console.warn('Falha ao restaurar do disco; mantendo o navegador.', e);
      }
    }
    // navegador está igual ou mais novo: manda para o disco
    lastSent = JSON.stringify(Store.S);
    serverPut(Store.S, localTs || now());
    return { source: 'local', hasServer: true };
  }

  /* ---------- Instalação ---------- */

  let installed = false;
  function install() {
    if (installed) return;
    installed = true;

    // Intercepta Store.save para carimbar a data e espelhar em disco
    const origSave = Store.save;
    Store.save = function (immediate) {
      stampLocal();
      const out = origSave.apply(Store, arguments);
      scheduleSend();
      return out;
    };

    // Última gravação ao fechar: síncrona, sem debounce
    global.addEventListener('beforeunload', () => {
      if (!hasServer || !navigator.sendBeacon) return;
      try {
        const blob = new Blob(
          [JSON.stringify({ savedAt: now(), state: Store.S })],
          { type: 'application/json' }
        );
        navigator.sendBeacon(API, blob);
      } catch (e) { /* sem drama: o debounce já gravou */ }
    });
  }

  async function init() {
    const persisted = await requestPersistence();
    const result = await reconcile();
    install();
    result.persisted = persisted;
    global.Sync.status = result;
    return result;
  }

  global.Sync = {
    init, reconcile, requestPersistence,
    serverGet, serverPut,
    get hasServer() { return hasServer; },
    status: null
  };
})(window);

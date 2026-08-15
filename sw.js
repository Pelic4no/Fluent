/* sw.js — GERADO por tools/build-sw.js. Não edite à mão.
   Rode "node tools/build-sw.js" depois de mudar qualquer arquivo.

   Contrato deste service worker, e a razão de ele existir:

   1. O app funciona OFFLINE depois da primeira abertura. Isso é o que
      permite estudar no metrô, no avião ou sem dados no celular.

   2. Atualizar o app NUNCA apaga progresso. Este arquivo só mexe no
      Cache Storage, que guarda código. O progresso vive em
      localStorage e em progress.json (via sync.js) — dois lugares que
      nenhuma linha aqui toca. Trocar de versão limpa caches antigos e
      só isso.
*/
const VERSION = 'a07781c37cdf';
const CACHE = 'fluent-' + VERSION;
const ASSETS = [
  "assets/css/app.css",
  "assets/icons/icon-180.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-192.png",
  "assets/icons/icon-maskable-512.png",
  "assets/js/app.js",
  "assets/js/catalog.js",
  "assets/js/content.js",
  "assets/js/exercises.js",
  "assets/js/fsrs.js",
  "assets/js/session.js",
  "assets/js/speech.js",
  "assets/js/store.js",
  "assets/js/sync.js",
  "assets/js/ui.js",
  "assets/js/utils.js",
  "assets/js/views.js",
  "content/_manifest.js",
  "content/bod-a1-01.js",
  "content/bod-a1-02.js",
  "content/day-a1-01.js",
  "content/day-a1-02.js",
  "content/day-a1-03.js",
  "content/day-a1-04.js",
  "content/day-a1-05.js",
  "content/day-a1-06.js",
  "content/day-a2-01.js",
  "content/day-b1-03.js",
  "content/day-b1-04.js",
  "content/day-p0-01.js",
  "content/emo-a2-01.js",
  "content/emo-a2-02.js",
  "content/ent-a1-01.js",
  "content/foo-a1-01.js",
  "content/foo-a1-02.js",
  "content/foo-a1-03.js",
  "content/foo-a2-01.js",
  "content/foo-a2-03.js",
  "content/foo-a2-04.js",
  "content/fun-a1-01.js",
  "content/fun-a1-02.js",
  "content/fun-a1-03.js",
  "content/fun-a2-01.js",
  "content/fun-a2-02.js",
  "content/fun-a2-03.js",
  "content/fun-a2-04.js",
  "content/fun-b2-03.js",
  "content/fun-c1-01.js",
  "content/gov-a2-01.js",
  "content/gov-a2-02.js",
  "content/hea-a1-01.js",
  "content/hea-a1-02.js",
  "content/hea-a2-01.js",
  "content/hom-a1-01.js",
  "content/hom-a1-02.js",
  "content/hom-a2-01.js",
  "content/nat-a1-01.js",
  "content/nat-a1-02.js",
  "content/pro-a1-01.js",
  "content/pro-a1-02.js",
  "content/pro-a1-03.js",
  "content/pro-a1-04.js",
  "content/pro-a2-01.js",
  "content/pro-a2-02.js",
  "content/pro-a2-03.js",
  "content/pro-a2-04.js",
  "content/pro-b1-03.js",
  "content/ptx-a1-01.js",
  "content/ptx-a1-02.js",
  "content/ptx-a1-03.js",
  "content/ptx-a2-01.js",
  "content/ptx-a2-02.js",
  "content/ptx-a2-03.js",
  "content/ptx-b1-01.js",
  "content/rel-a1-01.js",
  "content/rel-a1-02.js",
  "content/rel-a2-01.js",
  "content/rel-a2-02.js",
  "content/rel-a2-03.js",
  "content/rel-b1-03.js",
  "content/sho-a1-01.js",
  "content/sho-a1-02.js",
  "content/sho-a2-01.js",
  "content/sho-a2-02.js",
  "content/tec-a1-01.js",
  "content/tec-a2-01.js",
  "content/tec-a2-02.js",
  "content/tra-a1-01.js",
  "content/tra-a1-02.js",
  "content/trv-a1-01.js",
  "content/trv-a1-02.js",
  "content/trv-a1-03.js",
  "content/trv-a1-04.js",
  "content/trv-a2-05.js",
  "content/wrk-a2-01.js",
  "content/wrk-a2-02.js",
  "content/wrk-b1-01.js",
  "content/wrk-b1-02.js",
  "index.html",
  "manifest.webmanifest"
];

self.addEventListener('install', e => {
  // Baixa tudo antes de assumir. Se um arquivo falhar, a instalação
  // falha inteira e a versão antiga continua servindo — melhor um app
  // desatualizado que funciona do que um atualizado pela metade.
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS.map(a => './' + a)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('fluent-') && k !== CACHE)
            .map(k => caches.delete(k))          // só código, nunca dados
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;                 // POST /api/progress passa direto

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;  // recursos externos: rede
  if (url.pathname.includes('/api/')) return;       // progresso: sempre rede, nunca cache

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        // guarda o que vier novo e for nosso
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));  // offline e sem cache: casca do app
    })
  );
});

/* tools/build-sw.js — gera app/sw.js com a lista de arquivos e uma
   versão derivada do conteúdo. Rode sempre que adicionar um módulo:

       node tools/build-sw.js

   A versão muda só quando algum arquivo muda, então o navegador
   baixa a atualização exatamente quando existe uma — e nunca à toa. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const APP = path.join(__dirname, '..', 'app');
const CACHEABLE = /\.(js|css|html|webmanifest|png|svg|woff2)$/;

function walk(dir, base = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'sw.js') continue;
    const full = path.join(dir, e.name);
    const rel = base ? base + '/' + e.name : e.name;
    if (e.isDirectory()) out.push(...walk(full, rel));
    else if (CACHEABLE.test(e.name)) out.push(rel);
  }
  return out;
}

const files = walk(APP).sort();
const hash = crypto.createHash('sha1');
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(APP, f)));
const version = hash.digest('hex').slice(0, 12);

const sw = `/* sw.js — GERADO por tools/build-sw.js. Não edite à mão.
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
const VERSION = '${version}';
const CACHE = 'fluent-' + VERSION;
const ASSETS = ${JSON.stringify(files, null, 2)};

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
`;

fs.writeFileSync(path.join(APP, 'sw.js'), sw);
console.log('sw.js gerado — versão ' + version + ', ' + files.length + ' arquivos em cache.');

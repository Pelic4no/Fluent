/* servidor.js — alternativa em Node ao Fluent.exe.
   Use este se preferir Node, ou fora do Windows (Linux/macOS).
   Comportamento idêntico ao executável, inclusive a API de progresso.

       node servidor.js     ->  http://localhost:8123
*/
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, 'app');
const PROGRESS = path.join(__dirname, 'progress.json');
const PORT = process.env.PORT || 8123;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon'
};

/* Gravação atômica: escreve num temporário e só então substitui, para
   uma queda de energia no meio nunca corromper o progresso. */
function writeProgressAtomic(buf) {
  const tmp = PROGRESS + '.tmp';
  fs.writeFileSync(tmp, buf);
  if (fs.existsSync(PROGRESS)) fs.copyFileSync(PROGRESS, PROGRESS + '.bak');
  fs.renameSync(tmp, PROGRESS);
}

function handleProgress(req, res) {
  if (req.method === 'GET') {
    let body = '{}';
    try { if (fs.existsSync(PROGRESS)) body = fs.readFileSync(PROGRESS, 'utf8'); } catch (e) { }
    res.writeHead(200, { 'Content-Type': TYPES['.json'], 'Cache-Control': 'no-store' });
    return res.end(body);
  }
  if (req.method === 'POST') {
    const chunks = [];
    let size = 0;
    req.on('data', c => {
      size += c.length;
      if (size > 40 * 1024 * 1024) { req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        const buf = Buffer.concat(chunks);
        JSON.parse(buf.toString('utf8'));       // valida antes de gravar
        writeProgressAtomic(buf);
        res.writeHead(200, { 'Content-Type': TYPES['.json'], 'Cache-Control': 'no-store' });
        res.end('{"ok":true}');
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('JSON inválido');
      }
    });
    return;
  }
  res.writeHead(405); res.end('Method Not Allowed');
}

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);

  if (url.startsWith('/api/progress')) return handleProgress(req, res);

  let p = url === '/' ? '/index.html' : url;
  const file = path.join(ROOT, path.normalize(p).replace(/^(\.\.[\/\\])+/, ''));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }

  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Não encontrado: ' + p);
    }
    // ETag para o navegador não servir código velho depois de atualizar
    const etag = '"' + st.size.toString(16) + '-' + st.mtimeMs.toString(16) + '"';
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, { 'ETag': etag, 'Cache-Control': 'no-cache' });
      return res.end();
    }
    fs.readFile(file, (e2, data) => {
      if (e2) { res.writeHead(500); return res.end('Erro'); }
      res.writeHead(200, {
        'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
        'ETag': etag
      });
      res.end(data);
    });
  });
}).listen(PORT, () => {
  console.log('');
  console.log('  Fluent rodando em http://localhost:' + PORT);
  console.log('  Progresso salvo em: ' + PROGRESS);
  console.log('  Seu progresso NÃO se perde quando o app é atualizado.');
  console.log('');
  console.log('  Ctrl+C para encerrar.');
});

/* servidor.js — alternativa em Node ao Fluent.exe.
   Use este se preferir Node, ou fora do Windows (Linux/macOS).
   Comportamento idêntico ao executável, inclusive a API de progresso.

       node servidor.js     ->  http://localhost:8123
*/
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

/* Endereços da máquina na rede local, para estudar pelo celular.
   Só interessa IPv4 de interface física: loopback o celular não
   alcança, e 169.254.x.x é endereço de "não consegui DHCP". */
function lanAddresses() {
  const out = [];
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const a of ifaces[name] || []) {
      if (a.family !== 'IPv4' && a.family !== 4) continue;
      if (a.internal) continue;
      if (a.address.startsWith('169.254.')) continue;
      out.push({ name, address: a.address });
    }
  }
  // Wi-Fi primeiro: é por onde o celular quase sempre chega
  return out.sort((x, y) => (/wi-?fi|wlan/i.test(y.name) ? 1 : 0) - (/wi-?fi|wlan/i.test(x.name) ? 1 : 0));
}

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
/* 0.0.0.0 e não 127.0.0.1: sem isso o celular nunca alcança o servidor,
   por mais certo que esteja o IP digitado nele. */
}).listen(PORT, '0.0.0.0', () => {
  const lan = lanAddresses();
  console.log('');
  console.log('  Fluent rodando.');
  console.log('');
  console.log('  Neste computador:  http://localhost:' + PORT);
  if (lan.length) {
    console.log('');
    console.log('  No celular (mesma rede Wi-Fi):');
    lan.forEach(i => console.log('     http://' + i.address + ':' + PORT + '      (' + i.name + ')'));
    console.log('');
    console.log('  Se o celular não abrir, é o Firewall do Windows. Abra o');
    console.log('  PowerShell como administrador e rode uma vez:');
    console.log('');
    console.log('     New-NetFirewallRule -DisplayName "Fluent ' + PORT + '" -Direction Inbound -Protocol TCP -LocalPort ' + PORT + ' -Action Allow');
  } else {
    console.log('  (Nenhuma rede local detectada — só dá para usar neste computador.)');
  }
  console.log('');
  console.log('  Progresso salvo em: ' + PROGRESS);
  console.log('  Seu progresso NÃO se perde quando o app é atualizado.');
  console.log('');
  console.log('  Ctrl+C para encerrar.');
});

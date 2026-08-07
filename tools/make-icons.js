/* tools/make-icons.js — gera os PNGs do PWA sem nenhuma dependência.
   Node traz zlib embutido; o resto é montar os chunks do PNG à mão.
   Rode com: node tools/make-icons.js                                   */
const zlib = require('zlib');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'app', 'assets', 'icons');

/* ---------- PNG mínimo (RGBA, sem interlace) ---------- */
function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = c ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  // cada linha precisa do byte de filtro (0 = None)
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0;
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([
    sig, chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

/* ---------- desenho ---------- */
const lerp = (a, b, t) => a + (b - a) * t;

function draw(size, maskable) {
  const rgba = Buffer.alloc(size * size * 4);
  // "maskable" precisa de margem: o Android recorta em círculo
  const pad = maskable ? size * 0.10 : 0;
  const inner = size - pad * 2;
  const radius = maskable ? inner * 0.5 : inner * 0.22;

  const put = (x, y, r, g, b, a) => {
    const i = (y * size + x) * 4;
    const na = a / 255, ia = 1 - na;
    rgba[i]     = Math.round(r * na + rgba[i] * ia);
    rgba[i + 1] = Math.round(g * na + rgba[i + 1] * ia);
    rgba[i + 2] = Math.round(b * na + rgba[i + 2] * ia);
    rgba[i + 3] = Math.min(255, rgba[i + 3] + a);
  };

  // fundo: gradiente indigo -> violeta, com cantos arredondados suavizados
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const lx = x - pad, ly = y - pad;
      if (lx < 0 || ly < 0 || lx >= inner || ly >= inner) continue;
      // distância ao retângulo arredondado
      const cx = Math.min(Math.max(lx, radius), inner - radius);
      const cy = Math.min(Math.max(ly, radius), inner - radius);
      const d = Math.hypot(lx - cx, ly - cy);
      const edge = radius - d;
      if (edge < -1) continue;
      const alpha = Math.round(255 * Math.min(1, Math.max(0, edge + 1)));
      const t = (lx / inner) * 0.5 + (ly / inner) * 0.5;
      put(x, y,
        Math.round(lerp(99, 139, t)),
        Math.round(lerp(102, 92, t)),
        Math.round(lerp(241, 246, t)),
        alpha);
    }
  }

  // letra F em branco, desenhada com retângulos (sem depender de fonte)
  const s = inner;
  const bar = Math.round(s * 0.115);           // espessura do traço
  const left = Math.round(pad + s * 0.34);
  const top = Math.round(pad + s * 0.26);
  const bottom = Math.round(pad + s * 0.74);
  const rightTop = Math.round(pad + s * 0.68);
  const rightMid = Math.round(pad + s * 0.60);
  const midY = Math.round(pad + s * 0.46);

  const rect = (x0, y0, x1, y1) => {
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++)
        if (x >= 0 && y >= 0 && x < size && y < size) put(x, y, 255, 255, 255, 255);
  };
  rect(left, top, left + bar, bottom);          // haste vertical
  rect(left, top, rightTop, top + bar);         // braço superior
  rect(left, midY, rightMid, midY + bar);       // braço do meio

  return png(size, size, rgba);
}

fs.mkdirSync(OUT, { recursive: true });
const jobs = [
  ['icon-192.png', 192, false],
  ['icon-512.png', 512, false],
  ['icon-maskable-192.png', 192, true],
  ['icon-maskable-512.png', 512, true],
  ['icon-180.png', 180, false]   // apple-touch-icon
];
for (const [name, size, maskable] of jobs) {
  fs.writeFileSync(path.join(OUT, name), draw(size, maskable));
  console.log('  ' + name + '  ' + size + 'x' + size + (maskable ? '  (maskable)' : ''));
}
console.log('Ícones gerados em app/assets/icons/');

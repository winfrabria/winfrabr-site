// Bake the signed distance to each ink boundary from the official transparent wordmark.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const origem = new URL('../../public/assets/winfra-logo.webp', import.meta.url);
const { data, info } = await sharp(fileURLToPath(origem))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
let x0 = info.width,
  y0 = info.height,
  x1 = 0,
  y1 = 0;
for (let y = 0; y < info.height; y++)
  for (let x = 0; x < info.width; x++) {
    if (data[(y * info.width + x) * 4 + 3] < 128) continue;
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
const margem = 44,
  w = x1 - x0 + 1 + 2 * margem,
  h = y1 - y0 + 1 + 2 * margem;
const preto = new Uint8Array(w * h),
  azul = new Uint8Array(w * h);
for (let y = margem; y < h - margem; y++)
  for (let x = margem; x < w - margem; x++) {
    const i = 4 * ((y + y0 - margem) * info.width + x + x0 - margem),
      k = y * w + x;
    if (data[i + 3] < 128) continue;
    const seta = data[i + 2] > data[i] + 45 && data[i + 2] > data[i + 1] + 28;
    (seta ? azul : preto)[k] = 1;
  }

// Exact separable squared Euclidean distance transform.
const n = Math.max(w, h),
  locais = new Int32Array(n),
  limites = new Float64Array(n + 1),
  f = new Float64Array(n),
  d = new Float64Array(n);
function linha(tamanho) {
  let k = 0;
  locais[0] = 0;
  limites[0] = -Infinity;
  limites[1] = Infinity;
  for (let q = 1; q < tamanho; q++) {
    let s;
    do {
      const p = locais[k];
      s = (f[q] + q * q - (f[p] + p * p)) / (2 * (q - p));
      if (s > limites[k]) break;
      k--;
    } while (k >= 0);
    locais[++k] = q;
    limites[k] = s;
    limites[k + 1] = Infinity;
  }
  k = 0;
  for (let q = 0; q < tamanho; q++) {
    while (limites[k + 1] < q) k++;
    d[q] = (q - locais[k]) ** 2 + f[locais[k]];
  }
}
function distancia(mask, alvo) {
  const t = new Float64Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = mask[y * w + x] === alvo ? 0 : 1e8;
    linha(w);
    t.set(d.subarray(0, w), y * w);
  }
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = t[y * w + x];
    linha(h);
    for (let y = 0; y < h; y++) t[y * w + x] = Math.sqrt(d[y]);
  }
  return t;
}
const mapa = Buffer.alloc(w * h * 3);
for (const [j, mask] of [preto, azul].entries()) {
  const ateDentro = distancia(mask, 1),
    ateFora = distancia(mask, 0);
  for (let i = 0; i < w * h; i++) {
    const s = mask[i] ? 0.5 - ateFora[i] : ateDentro[i] - 0.5;
    mapa[i * 3 + j] = Math.min(255, Math.max(0, Math.round(128 + 3 * s)));
  }
}
await sharp(mapa, { raw: { width: w, height: h, channels: 3 } })
  .blur(1.55)
  .png({ compressionLevel: 9 })
  .toFile(fileURLToPath(new URL('./campo-marca.png', import.meta.url)));
const largura = (6 * w) / (w - 2 * margem);
await writeFile(
  new URL('./campo-marca.json', import.meta.url),
  JSON.stringify({
    largura,
    altura: (largura * h) / w,
    porPixel: largura / w,
  }) + '\n',
);
console.log(w, h);

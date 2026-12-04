// Produz os contornos da extrusão a partir do mesmo WebP oficial usado no cabeçalho.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const logo = fileURLToPath(
  new URL('../../public/assets/winfra-logo.webp', import.meta.url),
);
const {
  data,
  info: { width, height },
} = await sharp(logo)
  .resize({ width: 800 })
  .blur(0.9)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const stride = width + 1;
const masks = [new Uint8Array(width * height), new Uint8Array(width * height)];
let left = width,
  right = 0,
  top = height,
  bottom = 0;
for (let y = 0; y < height; y++)
  for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 4;
    if (data[i + 3] < 128) continue;
    const azul = data[i + 2] > data[i] + 45 && data[i + 2] > data[i + 1] + 28;
    masks[Number(azul)][y * width + x] = 1;
    left = Math.min(left, x);
    right = Math.max(right, x + 1);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y + 1);
  }
function simplified(points, from, to, keep) {
  const [ax, ay] = points[from],
    [bx, by] = points[to],
    dx = bx - ax,
    dy = by - ay;
  let max = 1.12 * 1.12,
    split = -1;
  for (let i = from + 1; i < to; i++) {
    const [x, y] = points[i],
      t = Math.max(
        0,
        Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)),
      );
    const d = (x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2;
    if (d > max) {
      max = d;
      split = i;
    }
  }
  if (split < 0) return;
  keep.add(split);
  simplified(points, from, split, keep);
  simplified(points, split, to, keep);
}
function trace(mask) {
  const edges = new Map();
  function add(a, b) {
    if (!edges.has(a)) edges.set(a, []);
    edges.get(a).push(b);
  }
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = y * width + x,
        a = y * stride + x;
      if (!mask[i]) continue;
      if (!mask[i - width]) add(a, a + 1);
      if (!mask[i + 1]) add(a + 1, a + 1 + stride);
      if (!mask[i + width]) add(a + 1 + stride, a + stride);
      if (!mask[i - 1]) add(a + stride, a);
    }
  const loops = [];
  while (edges.size) {
    const start = edges.keys().next().value,
      points = [];
    let node = start;
    do {
      points.push([(node % stride) - left, Math.floor(node / stride) - top]);
      const out = edges.get(node),
        next = out.pop();
      if (!out.length) edges.delete(node);
      node = next;
    } while (node !== start);
    if (points.length < 8) continue;
    points.push(points[0]);
    const half = Math.floor((points.length - 1) / 2),
      keep = new Set([0, half]);
    simplified(points, 0, half, keep);
    simplified(points, half, points.length - 1, keep);
    const ring = [...keep].sort((a, b) => a - b).map((i) => points[i]);
    const area =
      ring.reduce((s, [x, y], i) => {
        const [u, v] = ring[(i + 1) % ring.length];
        return s + x * v - u * y;
      }, 0) / 2;
    if (Math.abs(area) > 8) loops.push({ ring, area });
  }
  return loops;
}
function contains(ring, [x, y]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[i],
      [bx, by] = ring[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax)
      inside = !inside;
  }
  return inside;
}
const shapes = masks.flatMap((mask, ink) => {
  const paths = trace(mask),
    outs = paths.filter((p) => p.area > 0);
  return outs.map(({ ring }) => ({
    ink,
    loops: [
      ring,
      ...paths
        .filter((p) => p.area < 0 && contains(ring, p.ring[0]))
        .map((p) => p.ring),
    ],
  }));
});
await writeFile(
  new URL('./contornos-marca.json', import.meta.url),
  JSON.stringify({ width: right - left, height: bottom - top, shapes }) + '\n',
);
console.log(
  shapes.length +
    ' peças, ' +
    shapes.reduce((s, p) => s + p.loops.flat().length, 0) +
    ' vértices',
);

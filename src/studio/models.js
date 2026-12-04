// Positions are in model space. The front of every printed surface faces +Z.
// Each part also carries its travel vector for the exploded view.
const PI = Math.PI,
  HALF = PI / 2;
const ivory = '#eee8d8',
  shadow = '#a9a79e',
  metal = '#b6bdc5',
  dark = '#252a3a';
const blue = '#365df5',
  navy = '#1e327b',
  white = '#f5f2e7',
  gold = '#dabe83';
const idle = [0, 0, 0],
  top = [-HALF, 0, 0],
  right = [0, HALF, 0];
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

function rotate([x, y, z], [rx, ry, rz]) {
  const a = y * Math.cos(rx) - z * Math.sin(rx),
    b = y * Math.sin(rx) + z * Math.cos(rx);
  const c = x * Math.cos(ry) + b * Math.sin(ry),
    d = b * Math.cos(ry) - x * Math.sin(ry);
  return [c * Math.cos(rz) - a * Math.sin(rz), c * Math.sin(rz) + a * Math.cos(rz), d];
}

function builder() {
  const vertices = [],
    faces = [],
    bounds = [];
  let travel = idle;
  function box(center, size, finish, options = {}) {
    const [w, h, d] = size,
      angle = options.rot || idle,
      tint = rgb(finish);
    const radius = Math.min(options.round ?? 0.035, w * 0.49, h * 0.49);
    const bevel = Math.min(options.bevel ?? radius * 0.48, radius * 0.96, d * 0.44);
    const transform = (p) => rotate(p, angle).map((v, i) => v + center[i]);
    for (const x of [-w / 2, w / 2])
      for (const y of [-h / 2, h / 2])
        for (const z of [-d / 2, d / 2]) bounds.push(...transform([x, y, z]), ...travel);
    const perimeter = [];
    const steps = options.steps ?? 4;
    for (let corner = 0; corner < 4; corner++) {
      const sx = corner === 0 || corner === 3 ? 1 : -1,
        sy = corner < 2 ? 1 : -1;
      for (let j = 0; j <= steps; j++) {
        const a = (corner + j / steps) * HALF;
        perimeter.push([sx * (w / 2 - radius), sy * (h / 2 - radius), Math.cos(a), Math.sin(a)]);
      }
    }
    const ring = (z, inset, nz) =>
      perimeter.map(([cx, cy, nx, ny]) => {
        const x = cx + (radius - inset) * nx,
          y = cy + (radius - inset) * ny,
          side = Math.sqrt(Math.max(0, 1 - nz * nz));
        const u = x / w + 0.5,
          v = 0.5 - y / h,
          key = options.key;
        const uv = key === undefined ? [u, v] : [((key % 8) + u) / 8, (Math.floor(key / 8) + v) / 8];
        return { p: transform([x, y, z]), n: rotate([nx * side, ny * side, nz], angle), uv };
      });
    const rings = [
      ring(-d / 2, bevel, -0.9),
      ring(-d / 2 + bevel, 0, 0),
      ring(d / 2 - bevel, 0, 0),
      ring(d / 2, bevel, 0.9),
    ];
    function vertex(v, tile, flat) {
      vertices.push(...v.p, ...(flat || v.n), ...tint, ...v.uv, tile, ...travel);
    }
    const flatFront = rotate([0, 0, 1], angle),
      flatBack = flatFront.map((x) => -x);
    for (let i = 0; i < perimeter.length; i++) {
      const j = (i + 1) % perimeter.length;
      for (let k = 0; k < 3; k++) {
        const a = rings[k][i],
          b = rings[k][j],
          c = rings[k + 1][j],
          e = rings[k + 1][i];
        for (const v of [a, b, c, a, c, e]) vertex(v, -1);
      }
      if (i > 0 && j !== 0) {
        for (const v of [rings[3][0], rings[3][i], rings[3][j]])
          vertex(v, options.tile ?? -1, flatFront);
        for (const v of [rings[0][0], rings[0][j], rings[0][i]]) vertex(v, -1, flatBack);
      }
    }
    // A cheaper polygon representation also runs interactively on software-only browsers.
    const face = (points, n, tile = -1, quad = null) =>
      faces.push({ p: points, n: rotate(n, angle), color: tint, tile, travel, quad });
    const quad = (z) =>
      [
        [-w / 2, h / 2, z],
        [w / 2, h / 2, z],
        [w / 2, -h / 2, z],
        [-w / 2, -h / 2, z],
      ].map(transform);
    face(
      rings[3].map((v) => v.p),
      [0, 0, 1],
      options.tile,
      quad(d / 2),
    );
    face(
      rings[0].map((v) => v.p),
      [0, 0, -1],
    );
    for (let i = 0; i < perimeter.length; i++) {
      const j = (i + 1) % perimeter.length,
        a = perimeter[i],
        b = perimeter[j];
      if (i % 2 && i % (steps + 1) !== steps) continue;
      const end =
        i % (steps + 1) === steps || !(j % 2) || j % (steps + 1) === steps
          ? j
          : (j + 1) % perimeter.length;
      face(
        [rings[0][i].p, rings[0][end].p, rings[3][end].p, rings[3][i].p],
        [(a[2] + b[2]) / 2, (a[3] + b[3]) / 2, 0],
      );
    }
  }
  function cable(path, radius, finish) {
    const color = rgb(finish),
      rings = [];
    for (let span = 0; span + 3 < path.length; span += 3) {
      for (let j = span ? 1 : 0; j <= 12; j++) {
        const t = j / 12,
          u = 1 - t;
        const at = [0, 1, 2].map(
          (a) =>
            u ** 3 * path[span][a] +
            3 * u * u * t * path[span + 1][a] +
            3 * u * t * t * path[span + 2][a] +
            t ** 3 * path[span + 3][a],
        );
        const dir = [0, 1, 2].map(
          (a) =>
            u * u * (path[span + 1][a] - path[span][a]) +
            2 * u * t * (path[span + 2][a] - path[span + 1][a]) +
            t * t * (path[span + 3][a] - path[span + 2][a]),
        );
        const length = Math.hypot(...dir),
          h = Math.hypot(dir[0], dir[2]);
        const a = [dir[2] / h, 0, -dir[0] / h],
          b = [(-dir[0] * dir[1]) / (h * length), h / length, (-dir[2] * dir[1]) / (h * length)];
        const ring = Array.from({ length: 8 }, (_, k) => {
          const angle = (k * PI) / 4,
            n = a.map((x, i) => x * Math.cos(angle) + b[i] * Math.sin(angle));
          return { n, p: at.map((x, i) => x + radius * n[i]) };
        });
        rings.push(ring);
        bounds.push(...at, ...travel);
      }
    }
    for (let i = 1; i < rings.length; i++)
      for (let j = 0; j < 8; j++) {
        const k = (j + 1) % 8,
          a = rings[i - 1][j],
          b = rings[i][j],
          c = rings[i][k],
          d = rings[i - 1][k];
        for (const v of [a, b, c, a, c, d]) vertices.push(...v.p, ...v.n, ...color, 0, 0, -1, ...travel);
        faces.push({ p: [a.p, b.p, c.p, d.p], n: a.n, color, travel, tile: -1 });
      }
  }
  return {
    box,
    cable,
    spread(v) {
      travel = v;
    },
    finish() {
      return { vertices: new Float32Array(vertices), bounds: new Float32Array(bounds), faces };
    },
  };
}

function terminal(m) {
  const { box, spread } = m;
  const cx = -0.18;
  spread([0.2, 0.69, -1.05]);
  box([cx, 0.24, -0.29], [2.59, 2.03, 1.27], ivory, { round: 0.21, bevel: 0.125 });
  box([cx, 0.24, -0.87], [2.41, 1.88, 0.18], shadow, { round: 0.16, bevel: 0.08 });
  for (let i = 0; i < 13; i++) {
    box([cx + 1.296, 0.48, -0.71 + i * 0.069], [0.031, 0.66, 0.012], dark, { rot: right, round: 0.015 });
    box([cx - 1.296, 0.48, -0.71 + i * 0.069], [0.031, 0.66, 0.012], shadow, {
      rot: [0, -HALF, 0],
      round: 0.015,
    });
  }
  for (let i = 0; i < 10; i++)
    box([cx - 0.66 + i * 0.145, 0.24, -0.968], [0.083, 0.76, 0.01], dark, { round: 0.035 });
  box([cx, -0.51, -0.97], [0.6, 0.17, 0.015], dark, { round: 0.03 });
  spread([-0.03, 0.12, 0.04]);
  box([cx, 0.24, 0.315], [2.35, 1.85, 0.085], '#233743', { round: 0.12, tile: 6 });
  box([cx, 0.18, 0.38], [1.03, 0.79, 0.08], dark, { round: 0.05 });
  for (let i = 0; i < 10; i++)
    box([cx - 0.45 + i * 0.1, 0.18, 0.46], [0.045, 0.64, 0.125], metal, { round: 0.012 });
  for (let i = 0; i < 5; i++)
    box([cx - 0.83, 0.65 - i * 0.23, 0.39], [0.24, 0.1, 0.095], blue, { round: 0.018 });
  spread([-0.13, -0.03, 0.72]);
  box([cx, 0.24, 0.418], [2.58, 2.01, 0.23], ivory, { round: 0.18, bevel: 0.09 });
  box([cx, 0.385, 0.551], [2.31, 1.48, 0.12], '#858781', { round: 0.13 });
  box([cx, 0.392, 0.613], [2.22, 1.395, 0.126], dark, { round: 0.12, bevel: 0.048 });
  spread([-0.23, -0.055, 1.08]);
  box([cx, 0.396, 0.683], [2.105, 1.295, 0.067], '#151e3a', { round: 0.111, bevel: 0.023, tile: 0 });
  spread([-0.13, -0.03, 0.72]);
  box([cx - 0.72, -0.465, 0.54], [0.61, 0.206, 0.018], ivory, { round: 0.013, tile: 5 });
  for (let i = 0; i < 6; i++)
    box([cx + 0.115 + i * 0.066, -0.459, 0.546], [0.03, 0.202, 0.021], '#747773', { round: 0.015 });
  box([cx + 0.965, -0.445, 0.566], [0.22, 0.17, 0.074], blue, { round: 0.045 });
  box([cx + 0.73, -0.44, 0.549], [0.071, 0.041, 0.022], '#79aaff', { round: 0.016 });
  spread([0.03, -0.36, -0.14]);
  box([cx, -0.804, -0.08], [1.95, 0.16, 1.01], dark, { round: 0.06 });
  box([cx, -0.938, -0.015], [2.38, 0.16, 1.29], shadow, { round: 0.1 });
  spread([-0.1, -0.34, 0.63]);
  box([-0.08, -0.935, 1.25], [2.76, 1.01, 0.17], ivory, { rot: top, round: 0.115, bevel: 0.059 });
  box([-0.08, -0.842, 1.255], [2.51, 0.819, 0.048], '#747878', { rot: top, round: 0.053 });
  for (let row = 0; row < 4; row++) {
    const count = row === 3 ? 7 : 13;
    for (let i = 0; i < count; i++) {
      const wide = row === 3 && i === 3;
      const x = row === 3 ? [-1.12, -0.9, -0.66, -0.08, 0.5, 0.75, 1.02][i] : -1.195 + i * 0.185;
      const color =
        (i === 12 && row > 0) || (row === 3 && i === 6) ? blue : row === 0 ? '#cccac1' : white;
      box(
        [x, -0.778, 0.967 + row * 0.196],
        [wide ? 0.89 : row === 3 ? 0.215 : 0.156, 0.142, 0.094],
        color,
        { rot: top, round: 0.023, bevel: 0.021, steps: 2, tile: 7, key: row * 13 + i },
      );
    }
  }
  spread([0.38, -0.25, 0.55]);
  box([1.57, -0.898, 1.06], [0.365, 0.6, 0.19], ivory, { rot: top, round: 0.16, bevel: 0.073 });
  box([1.57, -0.796, 0.952], [0.043, 0.115, 0.022], blue, { rot: top, round: 0.021 });
  m.cable(
    [
      [1.57, -0.9, 0.78],
      [1.51, -1, 0.24],
      [2.19, -0.98, 0.12],
      [2.01, -0.98, -0.54],
      [1.82, -0.98, -1.2],
      [1.38, -1.04, -1.27],
      [0.74, -0.61, -0.94],
    ],
    0.026,
    '#7484b8',
  );
}

function browserModel({ box, spread }) {
  spread([-0.25, 0.05, -0.4]);
  box([-0.17, 0.1, -0.28], [2.8, 1.95, 0.17], blue, { round: 0.14 });
  spread([0.1, 0.05, 0.2]);
  box([0.05, 0.04, 0.08], [2.84, 1.94, 0.15], ivory, { round: 0.13 });
  box([0.05, -0.012, 0.169], [2.63, 1.67, 0.018], white, { round: 0.065, tile: 1 });
  for (let i = 0; i < 3; i++)
    box([-1.17 + i * 0.09, 0.919, 0.166], [0.042, 0.042, 0.012], i === 0 ? blue : shadow, {
      round: 0.02,
    });
  // A tactile blue cursor in front of the window.
  spread([0.4, -0.12, 0.65]);
  box([1.21, -0.72, 0.48], [0.18, 0.68, 0.14], blue, { round: 0.047, rot: [0, 0, 0.55] });
  box([1.09, -0.58, 0.48], [0.4, 0.16, 0.14], blue, { round: 0.045, rot: [0, 0, -0.18] });
}

function systemsModel({ box, spread }) {
  for (let i = 0; i < 3; i++) {
    spread([-0.13 * i, i * 0.29, -0.07 * i]);
    const y = -0.68 + i * 0.48;
    box([0, y, 0], [2.45, 0.4, 1.31], i === 1 ? blue : ivory, { round: 0.11, bevel: 0.08 });
    box([0, y, 0.665], [2.15, 0.235, 0.04], dark, { round: 0.06 });
    for (let j = 0; j < 8; j++)
      box([-0.84 + j * 0.115, y, 0.692], [0.058, 0.081, 0.013], j <= i + 2 ? '#8ea7ff' : '#596071', {
        round: 0.016,
      });
    box([0.82, y, 0.694], [0.16, 0.055, 0.014], white, { round: 0.018 });
  }
  spread([0.12, 0.7, 0.03]);
  box([0, 0.65, -0.12], [2.04, 1.26, 0.095], navy, { rot: [-0.15, 0, 0], round: 0.09, tile: 2 });
}

function phoneModel({ box, spread }) {
  spread([-0.35, 0, -0.45]);
  box([-0.13, 0.05, -0.19], [1.19, 2.32, 0.15], blue, { round: 0.2 });
  spread([0.1, 0, 0.2]);
  box([0.16, 0, 0.09], [1.22, 2.41, 0.17], metal, { round: 0.2, bevel: 0.073, rot: [0, 0, -0.07] });
  box([0.16, 0, 0.185], [1.158, 2.34, 0.078], dark, { round: 0.171, rot: [0, 0, -0.07] });
  box([0.16, 0, 0.232], [1.074, 2.245, 0.029], white, { round: 0.14, tile: 3, rot: [0, 0, -0.07] });
  spread([0.3, 0.1, 0.42]);
  box([0.87, 0.72, 0.36], [0.42, 0.43, 0.12], blue, { round: 0.107 });
  box([0.85, 0.73, 0.431], [0.06, 0.196, 0.012], white, { round: 0.02, rot: [0, 0, -0.65] });
  box([0.906, 0.756, 0.432], [0.058, 0.238, 0.013], white, { round: 0.02, rot: [0, 0, -0.65 - 1.57] });
}

function chipModel({ box, spread }) {
  const tilt = [-0.7, 0, -0.12];
  spread([0, -0.32, -0.37]);
  box([0, -0.26, -0.22], [2.16, 2.12, 0.13], '#29414d', { rot: tilt, round: 0.12, tile: 6 });
  spread([0, 0.12, 0.15]);
  for (let j = 0; j < 11; j++) {
    const a = -0.75 + j * 0.15;
    for (const s of [-1, 1]) {
      for (const v of [
        [a, s * 0.91, 0.216, 0.064, 0.27],
        [s * 0.91, a, 0.216, 0.27, 0.064],
      ]) {
        const p = rotate(v.slice(0, 3), tilt);
        box(p, [v[3], v[4], 0.068], gold, { rot: tilt, round: 0.016 });
      }
    }
  }
  box([0, 0.14, 0.166], [1.66, 1.66, 0.24], dark, { rot: tilt, round: 0.12 });
  spread([0, 0.42, 0.5]);
  box([0, 0.27, 0.312], [1.43, 1.43, 0.12], metal, { rot: tilt, round: 0.12 });
  box([0, 0.331, 0.378], [1.32, 1.32, 0.075], blue, { rot: tilt, round: 0.09, tile: 4 });
}
const models = { terminal, sites: browserModel, systems: systemsModel, apps: phoneModel, ai: chipModel };
export function buildModel(id) {
  const model = builder();
  models[id](model);
  return model.finish();
}

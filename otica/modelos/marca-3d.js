import marca from './contornos-marca.json';

// The front, back and metal edges all use the contours of the official wordmark.
const pecas = marca.shapes.map(({ ink, loops }) => {
  const aneis = loops.map((anel) =>
    anel.map(([x, y]) => [x - marca.width / 2, y - marca.height / 2]),
  );
  const xs = aneis[0].map((p) => p[0]);
  const lados = [];
  for (const anel of aneis)
    anel.forEach(([x, y], i) => {
      const [u, v] = anel[(i + 1) % anel.length];
      const l = Math.hypot(u - x, v - y);
      if (l) lados.push({ x, y, u, v, nx: (v - y) / l, ny: (x - u) / l });
    });
  return {
    azul: Boolean(ink),
    aneis,
    lados,
    centro: (Math.min(...xs) + Math.max(...xs)) / 2,
  };
});
const camadas = [
  { de: -53, ate: -39, cor: 'traseira' },
  { de: -39, ate: -34, cor: 'filete' },
  { de: -34, ate: -7, cor: 'metal' },
  { de: -7, ate: 24, cor: 'frente' },
];
function tonalidade(base, luz) {
  return (
    'rgb(' +
    base.map((c) => Math.max(0, Math.min(255, Math.round(c * luz)))).join(',') +
    ')'
  );
}
const materias = {
  traseira: [53, 56, 62],
  filete: [48, 85, 214],
  metal: [174, 177, 185],
  frente: [51, 54, 61],
  azul: [38, 70, 197],
  azulEscuro: [22, 39, 109],
};
function caminho(ctx, pontos) {
  ctx.moveTo(pontos[0][0], pontos[0][1]);
  for (let i = 1; i < pontos.length; i++)
    ctx.lineTo(pontos[i][0], pontos[i][1]);
  ctx.closePath();
}
export function desenharMarca(ctx, w, h, angulo, tempo, luzCursor = 0) {
  const yaw = -0.39 + angulo;
  const pitch = 0.32 + 0.045 * Math.sin(tempo * 0.57);
  const roll = -0.135 + 0.016 * Math.sin(tempo * 0.48);
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw),
    cx = Math.cos(pitch),
    sx = Math.sin(pitch),
    cz = Math.cos(roll),
    sz = Math.sin(roll);
  // Include the full range of user rotation, including the far corner of the R.
  const k = Math.min(w / 770, h / 397);
  const centroX = w * 0.495,
    centroY = h * 0.55 - 3.8 * k * Math.sin(tempo * 0.83);
  // Basis of the rotated model; z increases toward the camera.
  const ax = cz * cy - sz * sx * sy,
    bx = -sz * cx,
    ex = cz * sy + sz * sx * cy;
  const ay = sz * cy + cz * sx * sy,
    by = cz * cx,
    ey = sz * sy - cz * sx * cy;
  const az = -cx * sy,
    bz = sx,
    ez = cx * cy;
  function ponto(x, y, z) {
    const cameraZ = az * x + bz * y + ez * z,
      zoom = (k * 1430) / (1430 - cameraZ);
    return [
      centroX + (ax * x + bx * y + ex * z) * zoom,
      centroY + (ay * x + by * y + ey * z) * zoom,
      cameraZ,
    ];
  }
  ctx.clearRect(0, 0, w, h);
  // Contact shadow sits on the floor and stays independent of the rotating letters.
  ctx.save();
  ctx.translate(w * 0.51, h * 0.55 + 154 * k);
  ctx.scale(245 * k, 16 * k);
  const sombra = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  sombra.addColorStop(0, 'rgba(49,49,53,.25)');
  sombra.addColorStop(0.48, 'rgba(55,54,58,.14)');
  sombra.addColorStop(1, 'rgba(61,57,52,0)');
  ctx.fillStyle = sombra;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
  const faces = {};
  const reflexo = 0.46 + 0.1 * Math.sin(tempo * 0.6) + 0.14 * luzCursor;
  for (const tinta of ['grafite', 'cobalto']) {
    const g = ctx.createLinearGradient(w * 0.2, h * 0.15, w * 0.79, h * 0.8);
    const colors =
      tinta === 'grafite'
        ? ['#393d46', '#25282f', '#454b55', '#20232a', '#2a2d34']
        : ['#4c70ff', '#2b55e8', '#6385ff', '#2549cf', '#385cec'];
    [0, reflexo - 0.17, reflexo, reflexo + 0.2, 1].forEach((stop, i) =>
      g.addColorStop(stop, colors[i]),
    );
    faces[tinta] = g;
  }
  const ordem = [...pecas].sort((a, b) => az * (a.centro - b.centro));
  for (const peca of ordem) {
    const subir = peca.azul ? -2.3 * Math.sin(tempo * 0.83) : 0;
    const frenteZ = peca.azul ? 6 : 0;
    for (const camada of camadas) {
      const de = camada.de + frenteZ,
        ate = camada.ate + frenteZ;
      const base =
        peca.azul && camada.cor !== 'metal'
          ? materias[camada.cor === 'traseira' ? 'azulEscuro' : 'azul']
          : materias[camada.cor];
      const facesLaterais = [];
      for (const lado of peca.lados) {
        const nx = ax * lado.nx + bx * lado.ny,
          ny = ay * lado.nx + by * lado.ny,
          nz = az * lado.nx + bz * lado.ny;
        const wx = (lado.x + lado.u) * 0.5,
          wy = (lado.y + lado.v) * 0.5 + subir;
        // Back-face culling in perspective, including the inner walls of a, B and R.
        if (nz * 1430 <= lado.nx * wx + lado.ny * wy) continue;
        const reflexo = Math.pow(
          Math.max(0, -0.55 * nx - 0.53 * ny + 0.64 * nz),
          8,
        );
        const faixaClara = Math.exp(-(((ny + 0.31 * nx + 0.34) / 0.31) ** 2));
        const luz =
          camada.cor === 'metal'
            ? 0.48 + 0.3 * (1 - ny) + 0.48 * faixaClara + 0.22 * reflexo
            : 0.52 + 0.24 * (1 - ny) + 0.19 * Math.max(0, nz) + 0.29 * reflexo;
        facesLaterais.push({
          lado,
          z: az * wx + bz * wy,
          cor: tonalidade(base, luz),
        });
      }
      facesLaterais.sort((a, b) => a.z - b.z);
      for (const { lado: l, cor } of facesLaterais) {
        ctx.beginPath();
        caminho(ctx, [
          ponto(l.x, l.y + subir, de),
          ponto(l.u, l.v + subir, de),
          ponto(l.u, l.v + subir, ate),
          ponto(l.x, l.y + subir, ate),
        ]);
        ctx.fillStyle = cor;
        ctx.fill();
        ctx.strokeStyle = cor;
        ctx.lineWidth = 0.48;
        ctx.stroke();
      }
    }
    ctx.beginPath();
    for (const anel of peca.aneis)
      caminho(
        ctx,
        anel.map(([x, y]) => ponto(x, y + subir, 24 + frenteZ)),
      );
    ctx.fillStyle = faces[peca.azul ? 'cobalto' : 'grafite'];
    ctx.fill('evenodd');
    ctx.save();
    ctx.clip('evenodd');
    // A narrow, directionally lit bevel follows the silhouette, including its counters.
    for (const l of peca.lados) {
      const incid =
        (ax * l.nx + bx * l.ny) * -0.47 + (ay * l.nx + by * l.ny) * -0.88;
      const a = ponto(l.x, l.y + subir, 24 + frenteZ),
        b = ponto(l.u, l.v + subir, 24 + frenteZ);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineWidth = Math.max(0.75, 2.4 * k);
      ctx.strokeStyle =
        incid > 0
          ? 'rgba(230,236,248,' + (0.13 + 0.55 * incid) + ')'
          : 'rgba(4,7,12,' + (0.12 - 0.5 * incid) + ')';
      ctx.stroke();
    }
    ctx.restore();
  }
}

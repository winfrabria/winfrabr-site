import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Esta maquete é fotografada na compilação das mídias. Three não vai para o site.
export function criarMaquete(canvas) {
  const render = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  render.setClearColor(0x000000, 0);
  render.shadowMap.enabled = true;
  render.shadowMap.type = T.PCFSoftShadowMap;
  render.outputColorSpace = T.SRGBColorSpace;
  render.toneMapping = T.ACESFilmicToneMapping;
  render.toneMappingExposure = 1.04;
  const scene = new T.Scene();
  const estudio = new RoomEnvironment();
  const pmrem = new T.PMREMGenerator(render);
  scene.environment = pmrem.fromScene(estudio, 0.045).texture;
  scene.environmentIntensity = 0.42;
  estudio.dispose();
  pmrem.dispose();
  const grupo = (p) => {
    const g = new T.Group();
    p.add(g);
    return g;
  };
  const maquete = grupo(scene);
  const material = (color, roughness = 0.68, metalness = 0) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const porcelana = material('#eee7d5'),
    gesso = material('#fff8e9'),
    bordo = material('#bfab8c'),
    pedra = material('#c7c2b4'),
    azul = material('#214cdd', 0.36, 0.08),
    azulEscuro = material('#122751'),
    moldura = material('#3557a5', 0.38, 0.2),
    aco = material('#909baa', 0.32, 0.65),
    borracha = material('#2f3238'),
    carvalho = material('#c59e71'),
    carvalhoEscuro = material('#886345'),
    tinta = material('#f1eddf');
  function granulado(mat, madeira = false) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d'),
      pixels = ctx.createImageData(256, 256);
    let seed = 45;
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 256; x++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const n = (seed / 4294967296 - 0.5) * (madeira ? 12 : 15);
        const v =
          235 +
          n +
          (madeira
            ? Math.sin(y * 0.53 + Math.sin(x / 35) * 0.75) * 7 +
              Math.cos(y / 7) * 3
            : 0);
        const i = (y * 256 + x) * 4;
        pixels.data.set([v, v, v, 255], i);
      }
    ctx.putImageData(pixels, 0, 0);
    const tex = new T.CanvasTexture(c);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(madeira ? 1 : 3, madeira ? 2 : 3);
    tex.colorSpace = T.SRGBColorSpace;
    mat.map = tex;
  }
  granulado(pedra);
  granulado(carvalho, true);
  const cache = new Map();
  function caixa(p, w, h, d, x, y, z, mat, raio = 0.025) {
    const key = [w, h, d, raio].join(':');
    if (!cache.has(key))
      cache.set(
        key,
        raio
          ? new RoundedBoxGeometry(
              w,
              h,
              d,
              2,
              Math.min(raio, w / 2, h / 2, d / 2),
            )
          : new T.BoxGeometry(w, h, d),
      );
    const m = new T.Mesh(cache.get(key), mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    p.add(m);
    return m;
  }
  function haste(p, a, b, r, mat) {
    const i = new T.Vector3(...a),
      f = new T.Vector3(...b),
      dir = f.clone().sub(i),
      len = dir.length();
    const key = 'cil:' + len.toFixed(4) + ':' + r;
    if (!cache.has(key)) cache.set(key, new T.CylinderGeometry(r, r, len, 10));
    const m = new T.Mesh(cache.get(key), mat);
    m.position.copy(i.add(f).multiplyScalar(0.5));
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
    m.castShadow = m.receiveShadow = true;
    p.add(m);
    return m;
  }
  const sombraTela = document.createElement('canvas');
  sombraTela.width = sombraTela.height = 128;
  const sx = sombraTela.getContext('2d'),
    rad = sx.createRadialGradient(64, 64, 2, 64, 64, 64);
  rad.addColorStop(0, 'rgba(38,35,32,.4)');
  rad.addColorStop(0.55, 'rgba(38,35,32,.16)');
  rad.addColorStop(1, 'rgba(38,35,32,0)');
  sx.fillStyle = rad;
  sx.fillRect(0, 0, 128, 128);
  const tm = new T.CanvasTexture(sombraTela);
  function sombra(p, x, y, z, w, d, op) {
    const m = new T.Mesh(
      new T.PlaneGeometry(w, d),
      new T.MeshBasicMaterial({
        map: tm,
        transparent: true,
        opacity: op,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    p.add(m);
    return m;
  }
  // Plinto de bétula e piso claro, abertos na frente como uma maquete de arquitetura.
  caixa(maquete, 6.88, 0.235, 5.07, 0, -0.14, 0, bordo, 0.075);
  caixa(maquete, 6.83, 0.09, 5.02, 0, 0.006, 0, pedra, 0.046);
  for (const y of [-0.112, -0.165, -0.21])
    caixa(maquete, 6.77, 0.012, 0.012, 0, y, 2.535, carvalhoEscuro, 0.004);
  // Parede de apresentação à esquerda e três vãos na parede dos fundos.
  caixa(maquete, 0.16, 2.26, 4.88, -3.33, 1.17, -0.02, porcelana, 0.045);
  caixa(maquete, 6.77, 0.43, 0.2, 0, 0.26, -2.39, porcelana, 0.045);
  caixa(maquete, 6.76, 0.22, 0.23, 0, 2.22, -2.39, porcelana, 0.04);
  for (const x of [-3.23, -1.08, 1.07, 3.24])
    caixa(maquete, 0.18, 1.8, 0.2, x, 1.32, -2.39, porcelana, 0.025);
  for (const x of [-2.15, 0, 2.15]) {
    caixa(maquete, 1.99, 0.055, 0.18, x, 2.085, -2.39, moldura, 0.012);
    caixa(maquete, 1.99, 0.06, 0.21, x, 0.515, -2.385, moldura, 0.014);
    for (const dx of [-0.972, 0.972])
      caixa(maquete, 0.049, 1.6, 0.12, x + dx, 1.302, -2.39, moldura, 0.009);
    caixa(maquete, 0.034, 1.55, 0.055, x + 0.235, 1.3, -2.405, moldura, 0.005);
    caixa(maquete, 1.93, 0.032, 0.055, x, 1.79, -2.405, moldura, 0.005);
  }
  caixa(maquete, 6.65, 0.07, 0.32, 0, 0.46, -2.29, carvalho, 0.015);
  const quadro = grupo(maquete);
  quadro.position.set(-3.232, 1.31, -0.03);
  quadro.rotation.y = Math.PI / 2;
  caixa(quadro, 2.55, 1.1, 0.07, 0, 0, 0, carvalhoEscuro, 0.026);
  caixa(quadro, 2.48, 1.035, 0.025, 0, 0, 0.052, azulEscuro, 0.019);
  // Gráfico de lugares na parede, sem texto ilegível fotografado na maquete.
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++)
      caixa(
        quadro,
        0.105,
        0.1,
        0.009,
        -0.77 + i * 0.205,
        0.235 - j * 0.206,
        0.072,
        tinta,
        0.019,
      );
  for (const [x, y, w] of [
    [0.63, 0.2, 0.61],
    [0.54, 0.0, 0.43],
    [0.66, -0.2, 0.67],
  ])
    caixa(quadro, w, 0.026, 0.009, x, y, 0.072, tinta, 0.007);
  caixa(quadro, 2.46, 0.047, 0.14, 0, -0.54, 0.1, carvalho, 0.014);
  const cadeiras = [],
    mesas = [];
  function cadeira() {
    const p = grupo(maquete);
    sombra(p, 0, 0.061, 0, 0.91, 0.81, 0.63);
    for (const x of [-0.245, 0.245])
      for (const z of [-0.225, 0.225]) {
        const bx = x * 1.18,
          bz = z * 1.23;
        haste(p, [bx, 0.08, bz], [x, 0.55, z], 0.026, aco);
        haste(p, [bx, 0.065, bz], [bx, 0.103, bz], 0.031, borracha);
      }
    for (const x of [-0.245, 0.245])
      haste(p, [x, 0.48, 0.216], [x, 0.92, 0.28], 0.027, aco);
    caixa(p, 0.666, 0.091, 0.61, 0, 0.546, -0.014, azul, 0.055);
    const encosto = caixa(p, 0.671, 0.33, 0.086, 0, 0.856, 0.264, azul, 0.078);
    encosto.rotation.x = 0.127;
    for (const x of [-0.238, 0.238])
      caixa(p, 0.031, 0.031, 0.017, x, 0.845, 0.315, aco, 0.008);
    return p;
  }
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 4; col++) {
      const lado = col < 2 ? -1 : 1,
        idx = row * 2 + (col % 2),
        cx = lado * 1.48,
        cz = 0.02;
      const roda = [
        [-0.56, -0.69, Math.PI],
        [0.56, -0.69, Math.PI],
        [-0.56, 0.8, 0],
        [0.56, 0.8, 0],
        [-1.16, 0, -Math.PI / 2],
        [1.16, 0, Math.PI / 2],
      ];
      const destino = roda[idx];
      // Pequenos corredores separam as fileiras em dois blocos.
      cadeiras.push({
        m: cadeira(),
        de: [[-1.86, -0.6, 0.72, 1.93][col], -0.66 + row * 1.1, Math.PI / 2],
        para: [cx + destino[0], cz + destino[1], destino[2]],
        ordem: row * 4 + col,
      });
    }
  for (const x of [-1.48, 1.48]) {
    const g = grupo(maquete);
    sombra(g, 0, 0.058, 0, 2.58, 1.48, 0.5);
    caixa(g, 1.78, 0.105, 1.07, 0, 0.885, 0, carvalho, 0.07);
    caixa(g, 1.59, 0.085, 0.88, 0, 0.805, 0, carvalhoEscuro, 0.027);
    for (const a of [-0.72, 0.72])
      for (const b of [-0.37, 0.37])
        haste(g, [a * 1.06, 0.065, b * 1.16], [a, 0.81, b], 0.041, carvalho);
    mesas.push({ g, x });
  }
  const keyLight = new T.DirectionalLight('#fff1d9', 3.0);
  keyLight.position.set(-3.6, 7, -3.8);
  keyLight.target.position.set(0, 0, 0.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  Object.assign(keyLight.shadow.camera, {
    left: -5.5,
    right: 5.5,
    top: 5.6,
    bottom: -5.6,
    near: 0.5,
    far: 21,
  });
  keyLight.shadow.normalBias = 0.018;
  keyLight.shadow.bias = -0.00017;
  scene.add(
    keyLight,
    keyLight.target,
    new T.HemisphereLight('#f0f4ff', '#a79784', 1.1),
  );
  const fill = new T.DirectionalLight('#e4edff', 1.1);
  fill.position.set(4, 5.5, 7);
  scene.add(fill);
  const sol = new T.Mesh(
    new T.PlaneGeometry(60, 60),
    new T.ShadowMaterial({ opacity: 0.14 }),
  );
  sol.rotation.x = -Math.PI / 2;
  sol.position.y = -0.271;
  sol.receiveShadow = true;
  scene.add(sol);
  sombra(scene, 0, -0.266, 0, 9.5, 7.1, 0.75);
  const camera = new T.OrthographicCamera(-5, 5, 3.2, -3.2, 0.1, 65);
  camera.position.set(7.8, 7.75, 10.8);
  camera.lookAt(0, 0.63, 0);
  camera.updateMatrixWorld();
  function enquadrar(w, h) {
    render.setSize(w, h, false);
    const limites = new T.Box3();
    for (const x of [-3.44, 3.44])
      for (const z of [-2.54, 2.54])
        for (const y of [-0.25, z < 0 || x < 0 ? 2.33 : 0.1]) {
          const ponto = new T.Vector3(x, y, z).applyMatrix4(
            camera.matrixWorldInverse,
          );
          limites.expandByPoint(ponto);
        }
    const centro = limites.getCenter(new T.Vector3()),
      tam = limites.getSize(new T.Vector3());
    const alt = Math.max(tam.y * 1.1, (tam.x / (w / h)) * 1.12);
    camera.left = centro.x - (alt * w) / h / 2;
    camera.right = centro.x + (alt * w) / h / 2;
    camera.top = centro.y + alt * 0.49;
    camera.bottom = centro.y - alt * 0.51;
    camera.updateProjectionMatrix();
  }
  const suavizar = (t) => t * t * (3 - 2 * t);
  return {
    renderizar(t, w, h) {
      if (canvas.width !== w || canvas.height !== h) enquadrar(w, h);
      const s = suavizar(t);
      for (const { m, de, para, ordem } of cadeiras) {
        const u = suavizar(
          T.MathUtils.clamp((t - (ordem % 4) * 0.018) / 0.946, 0, 1),
        );
        m.position.set(
          T.MathUtils.lerp(de[0], para[0], u),
          Math.sin(Math.PI * u) * 0.16,
          T.MathUtils.lerp(de[1], para[1], u),
        );
        m.rotation.y = T.MathUtils.lerp(de[2], para[2], u);
      }
      for (const { g, x } of mesas)
        g.position.set(x, 0, T.MathUtils.lerp(-1.72, 0.07, s));
      render.render(scene, camera);
      return canvas.toDataURL('image/png');
    },
  };
}

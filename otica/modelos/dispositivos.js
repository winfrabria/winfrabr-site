import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import foto from '../midia/capas/pulso.webp';
import { criarTelas } from './telas-pulso.js';

const rad = T.MathUtils.degToRad;
export async function criarDispositivos(canvas, preservar = false) {
  const fontes = await criarTelas(foto);
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: preservar,
    powerPreference: 'low-power',
  });
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new T.Scene(),
    est = new RoomEnvironment(),
    pm = new T.PMREMGenerator(renderer);
  const ambiente = pm.fromScene(est, 0.04);
  scene.environment = ambiente.texture;
  scene.environmentIntensity = 0.88;
  est.dispose();
  pm.dispose();
  const materiais = new Set(),
    geometrias = new Map(),
    mapas = [];
  function material(c, metalness = 0, roughness = 0.42) {
    const m = new T.MeshStandardMaterial({ color: c, metalness, roughness });
    materiais.add(m);
    return m;
  }
  function caixa(p, w, h, d, x, y, z, m, r = 0.02) {
    const chave = [w, h, d, r].join('/');
    if (!geometrias.has(chave))
      geometrias.set(
        chave,
        new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)),
      );
    const o = new T.Mesh(geometrias.get(chave), m);
    o.position.set(x, y, z);
    p.add(o);
    return o;
  }
  function perfil(p, w, h, d, x, y, z, mat, raio) {
    const a = w / 2,
      b = h / 2,
      r = raio,
      forma = new T.Shape();
    forma.moveTo(-a + r, -b);
    forma.lineTo(a - r, -b);
    forma.quadraticCurveTo(a, -b, a, -b + r);
    forma.lineTo(a, b - r);
    forma.quadraticCurveTo(a, b, a - r, b);
    forma.lineTo(-a + r, b);
    forma.quadraticCurveTo(-a, b, -a, b - r);
    forma.lineTo(-a, -b + r);
    forma.quadraticCurveTo(-a, -b, -a + r, -b);
    const g = new T.ExtrudeGeometry(forma, {
      depth: d,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
      curveSegments: 8,
    });
    g.translate(0, 0, -d / 2);
    const mesh = new T.Mesh(g, mat);
    mesh.position.set(x, y, z);
    p.add(mesh);
    return mesh;
  }
  function plano(p, w, h, x, y, z, m) {
    const g = new T.PlaneGeometry(w, h);
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    p.add(o);
    return o;
  }
  function textura(c) {
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    mapas.push(t);
    return t;
  }
  function impresso(t) {
    const m = new T.MeshBasicMaterial({ map: t, toneMapped: false });
    materiais.add(m);
    return m;
  }
  function grupo(p) {
    const g = new T.Group();
    p.add(g);
    return g;
  }
  const prata = material('#8792a3', 0.86, 0.28),
    aresta = material('#d6d9e0', 0.75, 0.24),
    preto = material('#10151d', 0.28, 0.24),
    borracha = material('#22262d', 0.03, 0.78),
    grafite = material('#353e49', 0.86, 0.27),
    tecla = material('#161b23', 0.14, 0.45),
    fundo = material('#353e4c', 0.65, 0.43),
    vidro = material('#121824', 0.27, 0.16),
    azul = material('#385cf0', 0.52, 0.34);
  const ilhas = grupo(scene),
    notebook = grupo(ilhas);
  notebook.position.set(0.66, 0, -0.07);
  notebook.rotation.y = rad(-12);
  // Base usinada, pés, dobradiças e portas laterais.
  caixa(notebook, 4.45, 0.13, 2.78, 0, 0.15, 0.04, prata, 0.063);
  caixa(notebook, 4.38, 0.041, 2.66, 0, 0.082, 0.05, grafite, 0.019);
  for (const x of [-1.72, 1.72])
    for (const z of [-0.97, 0.99])
      caixa(notebook, 0.31, 0.055, 0.18, x, 0.038, z, borracha, 0.025);
  caixa(notebook, 0.69, 0.037, 0.035, 0.02, 0.177, 1.43, fundo, 0.015);
  for (const x of [-1.41, 1.41])
    caixa(notebook, 0.69, 0.15, 0.18, x, 0.234, -1.14, grafite, 0.07);
  for (const z of [-0.8, -0.48])
    caixa(notebook, 0.009, 0.039, 0.16, 2.226, 0.151, z, preto, 0.004);
  caixa(notebook, 3.83, 0.014, 1.22, 0, 0.222, -0.42, fundo, 0.006);
  // As teclas têm altura, vãos e legendas impressas na sua face superior.
  const linhas = [
    [['esc', 1.4], ...Array.from({ length: 12 }, (_, i) => ['F' + (i + 1), 1])],
    [...'1234567890-='.split('').map((n) => [n, 1]), ['⌫', 1.55]],
    [['tab', 1.45], ...'QWERTYUIOP[]'.split('').map((n) => [n, 1])],
    [
      ['caps', 1.65],
      ...'ASDFGHJKL;'.split('').map((n) => [n, 1]),
      ['enter', 1.75],
    ],
    [
      ['shift', 2],
      ...'ZXCVBNM,./'.split('').map((n) => [n, 1]),
      ['shift', 1.9],
    ],
    [
      ['ctrl', 1.25],
      ['fn', 1],
      ['alt', 1.2],
      ['', 5.4],
      ['alt', 1.2],
      ['◂', 0.9],
      ['▴', 0.9],
      ['▸', 0.9],
    ],
  ];
  const keyCanvas = document.createElement('canvas');
  keyCanvas.width = 1408;
  keyCanvas.height = 520;
  const kc = keyCanvas.getContext('2d');
  kc.fillStyle = '#e8edf4';
  kc.textAlign = 'center';
  kc.textBaseline = 'middle';
  const parteTraseira = -1.0,
    profundidade = 1.28,
    area = 3.74;
  for (let linha = 0; linha < linhas.length; linha++) {
    const itens = linhas[linha],
      soma = itens.reduce((n, t) => n + t[1], 0);
    const z = parteTraseira + 0.09 + linha * 0.213;
    let lado = -area / 2;
    for (const [legenda, unidades] of itens) {
      const largura = (area * unidades) / soma,
        centro = lado + largura / 2;
      caixa(
        notebook,
        largura - 0.027,
        0.044,
        0.181,
        centro,
        0.254,
        z,
        tecla,
        0.013,
      );
      kc.font = '500 ' + (legenda.length === 1 ? 30 : 20) + 'px Arial';
      kc.fillText(
        legenda,
        (centro / area + 0.5) * 1408,
        ((z - parteTraseira) / profundidade) * 520,
      );
      lado += largura;
    }
  }
  const letrasMat = new T.MeshBasicMaterial({
    map: textura(keyCanvas),
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  materiais.add(letrasMat);
  const glifos = plano(
    notebook,
    area,
    profundidade,
    0,
    0.278,
    parteTraseira + profundidade / 2,
    letrasMat,
  );
  glifos.rotation.x = -Math.PI / 2;
  caixa(notebook, 1.47, 0.012, 0.73, 0, 0.221, 0.839, fundo, 0.006);
  caixa(notebook, 1.44, 0.009, 0.7, 0, 0.229, 0.839, prata, 0.004);
  const tampa = grupo(notebook);
  tampa.position.set(0, 0.246, -1.17);
  tampa.rotation.x = rad(-15);
  perfil(tampa, 4.43, 2.77, 0.105, 0, 1.39, 0, prata, 0.11);
  perfil(tampa, 4.39, 2.73, 0.03, 0, 1.39, 0.069, vidro, 0.105);
  const mapasSistema = fontes.sistema.map(textura),
    mapasSite = fontes.celular.map(textura);
  const desktop = plano(
    tampa,
    4.14,
    2.5875,
    0,
    1.403,
    0.099,
    impresso(mapasSistema[0]),
  );
  caixa(tampa, 0.08, 0.024, 0.008, 0, 2.733, 0.096, preto, 0.004);
  // Celular em primeiro plano, apoiado em uma base de alumínio azul.
  const aparelho = grupo(ilhas);
  aparelho.position.set(-2.13, 0, 0.74);
  aparelho.rotation.y = rad(18);
  caixa(aparelho, 1.49, 0.178, 0.87, 0, 0.108, 0.03, azul, 0.085);
  caixa(aparelho, 1.23, 0.047, 0.66, 0, 0.033, 0.035, borracha, 0.02);
  const suporte = caixa(
    aparelho,
    0.84,
    0.86,
    0.16,
    0,
    0.533,
    -0.21,
    azul,
    0.066,
  );
  suporte.rotation.x = -0.27;
  const celular = grupo(aparelho);
  celular.position.set(0, 0.23, 0.16);
  celular.rotation.x = rad(-9);
  celular.rotation.z = rad(-3);
  perfil(celular, 1.19, 2.38, 0.138, 0, 1.19, 0, grafite, 0.145);
  perfil(celular, 1.167, 2.35, 0.03, 0, 1.19, 0.075, preto, 0.137);
  const site = plano(
    celular,
    1.077,
    2.225,
    0,
    1.19,
    0.102,
    impresso(mapasSite[0]),
  );
  caixa(celular, 0.226, 0.036, 0.007, 0, 2.245, 0.11, preto, 0.003);
  caixa(celular, 0.026, 0.25, 0.059, 0.603, 1.45, 0.006, aresta, 0.012);
  caixa(celular, 0.024, 0.146, 0.054, -0.602, 1.69, 0.006, aresta, 0.011);
  const luz = new T.DirectionalLight('#fff6eb', 2.55);
  luz.position.set(-4.3, 6.7, 5);
  scene.add(luz);
  scene.add(new T.HemisphereLight('#e9f1ff', '#a1a6b2', 0.84));
  const recorte = new T.DirectionalLight('#bacdff', 1.7);
  recorte.position.set(4, 3, -4);
  scene.add(recorte);
  const sombra = document.createElement('canvas');
  sombra.width = sombra.height = 160;
  const sc = sombra.getContext('2d'),
    grad = sc.createRadialGradient(80, 80, 1, 80, 80, 80);
  grad.addColorStop(0, 'rgba(30,37,56,.30)');
  grad.addColorStop(0.52, 'rgba(35,40,52,.18)');
  grad.addColorStop(1, 'rgba(50,56,67,0)');
  sc.fillStyle = grad;
  sc.fillRect(0, 0, 160, 160);
  const matS = new T.MeshBasicMaterial({
    map: textura(sombra),
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  materiais.add(matS);
  for (const [x, z, w, d] of [
    [0.5, 0.12, 5.3, 3.45],
    [-1.99, 0.67, 1.88, 1.38],
  ]) {
    const s = plano(scene, w, d, x, 0.008, z, matS);
    s.rotation.x = -Math.PI / 2;
  }
  const camera = new T.PerspectiveCamera(22, 1, 0.1, 45);
  ilhas.updateMatrixWorld(true);
  const pontos = [];
  ilhas.traverse((o) => {
    if (!o.geometry) return;
    o.geometry.computeBoundingBox();
    const { min, max } = o.geometry.boundingBox;
    for (const x of [min.x, max.x])
      for (const y of [min.y, max.y])
        for (const z of [min.z, max.z])
          pontos.push(new T.Vector3(x, y, z).applyMatrix4(o.matrixWorld));
  });
  const ponto = new T.Vector3();
  let ultimoEstado = -1;
  return {
    desenhar(graus, inscrito, largura, altura) {
      const estado = Number(inscrito);
      if (ultimoEstado !== estado) {
        site.material.map = mapasSite[estado];
        desktop.material.map = mapasSistema[estado];
        ultimoEstado = estado;
      }
      if (canvas.width !== largura || canvas.height !== altura)
        renderer.setSize(largura, altura, false);
      camera.aspect = largura / altura;
      const yaw = rad(12 + graus),
        pitch = rad(15.8),
        dist = Math.max(9.35, 15.05 / camera.aspect);
      const alvo = new T.Vector3(-0.035, 1.38, -0.05);
      camera.position.set(
        alvo.x + Math.sin(yaw) * Math.cos(pitch) * dist,
        alvo.y + Math.sin(pitch) * dist,
        alvo.z + Math.cos(yaw) * Math.cos(pitch) * dist,
      );
      camera.lookAt(alvo);
      camera.zoom = 1;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      let l = Infinity,
        r = -Infinity,
        t = -Infinity,
        b = Infinity;
      for (const p of pontos) {
        ponto.copy(p).project(camera);
        l = Math.min(l, ponto.x);
        r = Math.max(r, ponto.x);
        t = Math.max(t, ponto.y);
        b = Math.min(b, ponto.y);
      }
      camera.zoom = Math.min(1.9 / (r - l), 1.78 / (t - b));
      camera.updateProjectionMatrix();
      camera.projectionMatrix.elements[8] += ((r + l) * camera.zoom) / 2;
      camera.projectionMatrix.elements[9] += ((t + b) * camera.zoom) / 2;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      renderer.render(scene, camera);
    },
    destruir() {
      const gs = new Set();
      scene.traverse((o) => {
        if (o.geometry) gs.add(o.geometry);
      });
      gs.forEach((g) => g.dispose());
      materiais.forEach((m) => m.dispose());
      mapas.forEach((t) => t.dispose());
      ambiente.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

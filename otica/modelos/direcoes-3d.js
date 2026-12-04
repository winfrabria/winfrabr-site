import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { desenharInterfaces } from './interfaces-direcoes.js';
const rad = T.MathUtils.degToRad;
export async function criarCenario(canvas, id, preservar = false) {
  const fontes = await desenharInterfaces(id);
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
  const scene = new T.Scene(),
    ambiente = new RoomEnvironment(),
    pm = new T.PMREMGenerator(renderer),
    env = pm.fromScene(ambiente, 0.04);
  ambiente.dispose();
  pm.dispose();
  scene.environment = env.texture;
  scene.environmentIntensity = 0.88;
  function group(p = scene) {
    const g = new T.Group();
    p.add(g);
    return g;
  }
  const objeto = group(),
    materiais = [],
    texturas = {},
    cache = new Map();
  for (const [nome, arte] of Object.entries(fontes)) {
    const t = new T.CanvasTexture(arte);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    texturas[nome] = t;
  }
  function mat(c, metal = 0.1, r = 0.43) {
    const m = new T.MeshStandardMaterial({
      color: c,
      metalness: metal,
      roughness: r,
    });
    materiais.push(m);
    return m;
  }
  const marfim = mat('#f5ede2'),
    aco = mat('#a7b0c1', 0.89, 0.25),
    grafite = mat('#263145', 0.55, 0.28),
    azul = mat('#3156dd', 0.32, 0.32),
    papel = mat('#faf5e8', 0.01, 0.8),
    borla = mat('#c8bea8', 0.12, 0.52);
  function malha(p, g, m, x = 0, y = 0, z = 0) {
    const a = new T.Mesh(g, m);
    a.position.set(x, y, z);
    p.add(a);
    return a;
  }
  function caixa(p, w, h, d, x, y, z, m, r = 0.04) {
    const k = [w, h, d, r].join(':');
    if (!cache.has(k))
      cache.set(
        k,
        new RoundedBoxGeometry(w, h, d, 2, Math.min(r, d / 2, h / 2, w / 2)),
      );
    return malha(p, cache.get(k), m, x, y, z);
  }
  function placa(p, w, h, d, x, y, z, k, matBase = grafite, r = 0.055) {
    const g = group(p);
    g.position.set(x, y, z);
    caixa(g, w, h, d, 0, 0, 0, matBase, r);
    const m = new T.MeshBasicMaterial({ map: texturas[k], toneMapped: false });
    materiais.push(m);
    const face = malha(
      g,
      new T.PlaneGeometry(w - 0.09, h - 0.09),
      m,
      0,
      0,
      d / 2 + 0.003,
    );
    return { g, face };
  }
  function cilindro(p, top, base, h, m, x, y, z, n = 48) {
    return malha(p, new T.CylinderGeometry(top, base, h, n), m, x, y, z);
  }
  function cabo(p, pontos, m, r) {
    const linha = new T.CatmullRomCurve3(
      pontos.map((v) => new T.Vector3(...v)),
    );
    malha(p, new T.TubeGeometry(linha, 50, r, 10, false), m);
    return linha;
  }
  function mapa(face, k) {
    face.material.map = texturas[k];
  }
  let mover, alvo, dist, yaw, pitch;
  if (id === 'camadas') {
    const layers = ['grade', 'tipo', 'site'].map((t, i) =>
      placa(objeto, 3.55, 2.3, 0.085, i, 1, 0, t, [aco, borla, grafite][i]),
    );
    mover = (u) =>
      layers.forEach(({ g }, i) => {
        g.position.set(
          (i - 1) * (1 - u) * 1.23,
          1.43 + (2 - i) * 0.095,
          (i - 1) * (0.55 * (1 - u) + 0.12),
        );
        g.rotation.y = rad(-20 + (i - 1) * (1 - u) * 14);
        g.rotation.z = rad((i - 1) * (1 - u) * 3);
      });
    alvo = [0, 1.48, 0];
    dist = 8.5;
    yaw = 18;
    pitch = 14;
  } else if (id === 'agenda') {
    const app = placa(
      objeto,
      1.46,
      2.84,
      0.14,
      -0.92,
      1.52,
      0.4,
      'app0',
      grafite,
      0.085,
    );
    app.g.rotation.y = rad(14);
    app.g.rotation.z = rad(-6);
    caixa(app.g, 0.25, 0.026, 0.009, 0, 1.35, 0.075, grafite, 0.005);
    const calendario = group(objeto);
    calendario.position.set(0.91, 1.12, -0.14);
    calendario.rotation.x = rad(-12);
    calendario.rotation.y = rad(-15);
    caixa(calendario, 2.0, 2.04, 0.27, 0, -0.03, -0.18, borla);
    for (let i = 0; i < 4; i++)
      caixa(
        calendario,
        1.97,
        1.98,
        0.055,
        0,
        -0.021 * i,
        -i * 0.057,
        papel,
        0.02,
      );
    placa(calendario, 1.99, 1.99, 0.05, 0, 0, 0.045, 'dia', papel);
    for (const x of [-0.63, 0.63]) {
      const anel = malha(
        calendario,
        new T.TorusGeometry(0.142, 0.026, 12, 32),
        aco,
        x,
        0.985,
        -0.06,
      );
      anel.rotation.y = Math.PI / 2;
    }
    mover = (u) => {
      mapa(app.face, 'app' + Number(u > 0.49));
      app.g.rotation.y = rad(14 + u * 14);
      app.g.position.y = 1.52 + u * 0.1;
      calendario.rotation.z = rad(-3 + u * 5);
    };
    alvo = [0, 1.43, 0];
    dist = 7.55;
    yaw = 8;
    pitch = 13;
  } else if (id === 'assinatura') {
    const base = group(objeto);
    base.position.set(-0.13, 1.03, 0);
    base.rotation.x = rad(-34);
    base.rotation.z = rad(-8);
    caixa(base, 4.0, 2.73, 0.14, 0, 0, -0.05, grafite, 0.06);
    for (let i = 0; i < 4; i++)
      caixa(
        base,
        3.77,
        2.49,
        0.023,
        0,
        0,
        0.035 + i * 0.024,
        i % 2 ? borla : papel,
        0.01,
      );
    const doc = placa(
      base,
      3.76,
      2.5,
      0.03,
      0,
      0,
      0.139,
      'prova0',
      papel,
      0.012,
    );
    const clip = caixa(base, 1.14, 0.26, 0.12, 0, 1.23, 0.19, aco, 0.06);
    clip.rotation.z = 0.015;
    const caneta = group(base);
    const corpo = cilindro(caneta, 0.068, 0.076, 1.4, grafite, 0, 0.82, 0);
    corpo.rotation.y = 0.18;
    cilindro(caneta, 0.068, 0.012, 0.22, aco, 0, 0.1, 0);
    cilindro(caneta, 0.074, 0.074, 0.09, azul, 0, 1.57, 0);
    caixa(caneta, 0.024, 0.44, 0.029, 0.072, 1.29, 0.025, aco, 0.012);
    mover = (u) => {
      mapa(doc.face, 'prova' + Number(u > 0.53));
      caneta.position.set(
        -0.28 + u * 0.81,
        -0.66 + 0.06 * Math.sin(u * Math.PI * 5),
        0.27 + 0.23 * (1 - u),
      );
      caneta.rotation.set(0.27, -0.1, -0.68 + 0.12 * u);
    };
    alvo = [0, 1.13, 0];
    dist = 8.55;
    yaw = 12;
    pitch = 19;
  } else if (id === 'fluxo') {
    const partes = [
      [-1.78, 1.2, 0.03],
      [-0.04, 1.77, -0.7],
      [1.77, 0.99, 0.16],
    ];
    const linha = cabo(
      objeto,
      [
        [-1.78, 0.82, 0.1],
        [-1, 0.66, 0.17],
        [-0.35, 0.77, -0.31],
        [-0.04, 1.15, -0.6],
        [0.54, 0.87, -0.07],
        [1.05, 0.5, 0.35],
        [1.78, 0.7, 0.21],
      ],
      mat('#9cb5ff', 0.42, 0.24),
      0.045,
    );
    const nos = ['entrada', 'regra', 'espera'].map((n, i) => {
      const [x, y, z] = partes[i];
      const p = placa(
        objeto,
        1.77,
        1.38,
        0.22,
        x,
        y,
        z,
        n,
        i === 1 ? azul : aco,
        0.1,
      );
      p.g.rotation.set(
        rad(-12),
        rad(i === 0 ? 17 : i === 2 ? -13 : 4),
        rad(i === 1 ? -4 : 0),
      );
      return p;
    });
    const pulso = malha(
      objeto,
      new T.SphereGeometry(0.12, 20, 16),
      mat('#8ba7ff', 0.16, 0.14),
    );
    mover = (u) => {
      pulso.position.copy(linha.getPointAt(u));
      mapa(nos[2].face, u > 0.72 ? 'saida' : 'espera');
      nos[2].g.position.y = 0.99 + u * 0.17;
    };
    alvo = [0, 1.28, -0.15];
    dist = 8.6;
    yaw = 2;
    pitch = 13;
  } else if (id === 'loja') {
    const garrafa = group(objeto);
    garrafa.position.set(-1.0, 0.08, 0.04);
    const contorno = [
      [0.0, 0],
      [0.43, 0],
      [0.52, 0.055],
      [0.555, 0.16],
      [0.555, 1.79],
      [0.54, 1.95],
      [0.43, 2.08],
      [0.33, 2.22],
      [0.32, 2.36],
      [0, 2.36],
    ].map((a) => new T.Vector2(...a));
    const acabamento = mat('#254ac8', 0.63, 0.27);
    malha(garrafa, new T.LatheGeometry(contorno, 80), acabamento);
    cilindro(garrafa, 0.355, 0.348, 0.25, aco, 0, 2.46, 0);
    cilindro(garrafa, 0.35, 0.35, 0.035, grafite, 0, 2.337, 0);
    const argola = malha(
      garrafa,
      new T.TorusGeometry(0.186, 0.044, 14, 42),
      grafite,
      0,
      2.68,
      0,
    );
    argola.rotation.y = rad(10);
    cilindro(objeto, 0.86, 0.94, 0.12, marfim, -1.0, 0.015, 0.05);
    const produto = placa(
      objeto,
      2.04,
      1.89,
      0.16,
      0.82,
      1.11,
      -0.09,
      'loja0',
      aco,
    );
    produto.g.rotation.set(rad(-11), rad(-16), rad(3));
    mover = (u) => {
      acabamento.color.set('#254ac8').lerp(new T.Color('#bfc5cc'), u);
      garrafa.rotation.y = rad(-16 + u * 90);
      mapa(produto.face, 'loja' + Number(u > 0.5));
    };
    alvo = [-0.1, 1.37, 0];
    dist = 7.48;
    yaw = 12;
    pitch = 12;
  } else {
    const guia = group(objeto);
    guia.position.set(0.98, 1.48, -0.25);
    guia.rotation.y = rad(-20);
    guia.rotation.z = rad(3);
    caixa(guia, 2.11, 2.53, 0.22, 0, 0, -0.1, azul, 0.04);
    for (let i = 0; i < 5; i++)
      caixa(
        guia,
        2.03,
        2.44,
        0.034,
        0,
        -i * 0.009,
        0.009 + i * 0.035,
        i % 2 ? borla : papel,
        0.012,
      );
    placa(guia, 2.06, 2.46, 0.032, 0, 0, 0.2, 'guia', papel, 0.014);
    const busca = placa(
      objeto,
      2.95,
      1.76,
      0.13,
      -0.89,
      1.22,
      0.37,
      'busca0',
      grafite,
    );
    busca.g.rotation.set(rad(-11), rad(12), rad(-3));
    mover = (u) => {
      mapa(busca.face, 'busca' + Number(u > 0.47));
      guia.rotation.y = rad(-24 + u * 18);
      guia.position.y = 1.38 + u * 0.22;
      busca.g.position.x = -0.89 - u * 0.13;
    };
    alvo = [0, 1.43, 0];
    dist = 8.1;
    yaw = 11;
    pitch = 13;
  }
  const luz = new T.DirectionalLight('#fff7ee', 2.55);
  luz.position.set(-4, 7, 5);
  scene.add(luz);
  scene.add(new T.HemisphereLight('#e6edff', '#777c88', 0.95));
  const azulLuz = new T.DirectionalLight('#c2d2ff', 1.55);
  azulLuz.position.set(4, 2, -4);
  scene.add(azulLuz);
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d'),
    gr = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(19,29,51,.30)');
  gr.addColorStop(0.52, 'rgba(24,36,54,.16)');
  gr.addColorStop(1, 'rgba(32,45,64,0)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 128, 128);
  const sombra = new T.CanvasTexture(c);
  const sm = new T.MeshBasicMaterial({
    map: sombra,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  materiais.push(sm);
  const chao = malha(scene, new T.PlaneGeometry(6.2, 3.3), sm, 0, -0.01, 0);
  chao.rotation.x = -Math.PI / 2;
  const camera = new T.PerspectiveCamera(24, 1, 0.1, 45),
    centro = new T.Vector3(...alvo),
    alvoCamera = new T.Vector3();
  const ponto = new T.Vector3();
  // Enquadramento comum aos dois estados, sem zoom quando o usuário opera a interface.
  const limites = [];
  for (const u of [0, 0.5, 1]) {
    mover(u);
    objeto.updateMatrixWorld(true);
    objeto.traverse((o) => {
      if (!o.geometry) return;
      o.geometry.computeBoundingBox();
      const { min, max } = o.geometry.boundingBox;
      for (const x of [min.x, max.x])
        for (const y of [min.y, max.y])
          for (const z of [min.z, max.z])
            limites.push(new T.Vector3(x, y, z).applyMatrix4(o.matrixWorld));
    });
  }
  return {
    desenhar(graus, estado, w, h) {
      if (canvas.width !== w || canvas.height !== h)
        renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const a = rad(yaw + graus),
        p = rad(pitch);
      alvoCamera.set(
        Math.sin(a) * Math.cos(p) * dist,
        Math.sin(p) * dist,
        Math.cos(a) * Math.cos(p) * dist,
      );
      camera.position.copy(centro).add(alvoCamera);
      camera.lookAt(centro);
      camera.zoom = 1;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      let l = Infinity,
        r = -Infinity,
        t = -Infinity,
        b = Infinity;
      for (const v of limites) {
        ponto.copy(v).project(camera);
        l = Math.min(l, ponto.x);
        r = Math.max(r, ponto.x);
        t = Math.max(t, ponto.y);
        b = Math.min(b, ponto.y);
      }
      camera.zoom = Math.min(1.89 / (r - l), 1.73 / (t - b));
      camera.updateProjectionMatrix();
      camera.projectionMatrix.elements[8] += ((r + l) * camera.zoom) / 2;
      camera.projectionMatrix.elements[9] += ((t + b) * camera.zoom) / 2;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      mover(Number(estado));
      renderer.render(scene, camera);
    },
    destruir() {
      const geos = new Set();
      scene.traverse((o) => {
        if (o.geometry) geos.add(o.geometry);
      });
      geos.forEach((g) => g.dispose());
      materiais.forEach((m) => m.dispose());
      Object.values(texturas).forEach((t) => t.dispose());
      sombra.dispose();
      env.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

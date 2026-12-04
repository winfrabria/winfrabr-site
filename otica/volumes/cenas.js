import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { criarTextura, recortarTextura, texturaTeclado } from "./texturas.js";
const blue = "#315df4",
  ink = "#1a1d26",
  ivory = "#f5f2ea";
const mat = (color, metalness = 0.15, roughness = 0.35) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness });
export function volume(w, h, d, color = ivory, r = 0.12) {
  const mesh = new THREE.Mesh(
    new RoundedBoxGeometry(w, h, d, 3, Math.min(r, d * 0.45)),
    typeof color === "string" ? mat(color) : color,
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
function em(parent, obj, x = 0, y = 0, z = 0) {
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
function tela(texture, w, h, z = 0.1) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
  );
  m.position.z = z;
  return m;
}
function janela(
  texture,
  w,
  h,
  { color = blue, thick = 0.23, chrome = true } = {},
) {
  const g = new THREE.Group();
  em(g, volume(w, h, thick, color, 0.16));
  const inset = 0.13,
    top = chrome ? 0.27 : 0.13;
  em(
    g,
    tela(texture, w - inset * 2, h - inset - top, thick / 2 + 0.008),
    0,
    -(top - inset) / 2,
    thick / 2 + 0.01,
  );
  if (chrome) {
    for (let i = 0; i < 3; i++)
      em(
        g,
        new THREE.Mesh(
          new THREE.SphereGeometry(0.037, 10, 8),
          mat(i === 0 ? "#b0c1ff" : "#fff"),
        ),
        -w / 2 + 0.2 + i * 0.13,
        h / 2 - 0.14,
        thick / 2 + 0.012,
      );
  }
  return g;
}
function folha(texture, w, h) {
  const g = new THREE.Group();
  em(g, volume(w, h, 0.045, "#fff", 0.018));
  em(g, tela(texture, w - 0.025, h - 0.025), 0, 0, 0.026);
  return g;
}
function capsulePhone(texture, w = 2.6, h = 5.2, color = ink) {
  const g = new THREE.Group();
  em(g, volume(w, h, 0.28, color, 0.19));
  em(g, volume(w - 0.09, h - 0.09, 0.295, mat("#b2b6c0", 0.85, 0.18), 0.15));
  em(g, volume(w - 0.17, h - 0.17, 0.31, ink, 0.15));
  em(g, tela(texture, w - 0.29, h - 0.32), 0, 0, 0.163);
  em(g, volume(0.71, 0.14, 0.035, "#090b11", 0.02), 0, h / 2 - 0.25, 0.192);
  em(g, volume(0.8, 0.04, 0.024, "#30343f", 0.01), 0, -h / 2 + 0.2, 0.195);
  em(g, volume(0.045, 0.44, 0.08, color, 0.01), -w / 2 - 0.005, 0.75, 0);
  return g;
}
function fil(t, a, b) {
  return a + (b - a) * t;
}
function smooth(x) {
  return x * x * (3 - 2 * x);
}
function swing(t) {
  return (1 - Math.cos(t)) / 2;
}
function tube(points, r = 0.032, color = blue) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(...p)),
  );
  const mesh = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 60, r, 8, false),
    mat(color, 0.35, 0.25),
  );
  mesh.castShadow = true;
  return { mesh, curve };
}
function montagem(root) {
  const g = em(root, new THREE.Group());
  g.rotation.set(-0.09, -0.28, -0.07);
  const texture = criarTextura("site");
  const back = em(g, volume(6.8, 4.65, 0.42, mat(blue, 0.4, 0.23), 0.19));
  const nav = em(
    g,
    janela(recortarTextura(texture, 0, 0.15), 6.5, 0.77, {
      color: "#fff",
      chrome: false,
      thick: 0.12,
    }),
    0,
    1.82,
    0.35,
  );
  const top = em(
    g,
    janela(recortarTextura(texture, 0.15, 0.83), 6.5, 3.05, {
      color: "#fff",
      chrome: false,
      thick: 0.13,
    }),
    0,
    -0.09,
    0.4,
  );
  const bottom = em(
    g,
    janela(recortarTextura(texture, 0.83, 1), 6.5, 0.75, {
      color: "#fff",
      chrome: false,
      thick: 0.12,
    }),
    0,
    -1.96,
    0.35,
  );
  const pieces = [nav, top, bottom];
  // The front remains readable while the component depths show how a page is made.
  return (t) => {
    const amount = 0.5 + 0.5 * Math.sin(t * 0.42);
    pieces.forEach((p, i) => {
      p.position.z = 0.31 + amount * [0.22, 0.95, 0.47][i];
      p.position.x = amount * [0.05, 0.28, -0.1][i];
    });
    g.rotation.y = -0.28 + Math.sin(t * 0.25) * 0.07;
    g.position.y = Math.sin(t * 0.6) * 0.055;
    back.rotation.z = 0;
  };
}
function notebook(root) {
  const base = em(root, new THREE.Group(), 0, -0.65, 0.7);
  base.rotation.y = -0.17;
  em(base, volume(7.3, 0.2, 4.7, mat("#e8e8e5", 0.65, 0.26), 0.09));
  const keyboard = em(
    base,
    volume(6.6, 0.028, 2.25, "#aeb4bc", 0.01),
    0,
    0.125,
    -0.65,
  );
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 13; i++) {
      const key = em(
        base,
        volume(0.43, 0.085, 0.42, i === 12 ? blue : "#e9e8e3", 0.035),
        (i - 6) * 0.49,
        0.16,
        -1.48 + r * 0.49,
      );
      key.userData.row = r;
    }
  const legends = new THREE.Mesh(
    new THREE.PlaneGeometry(6.37, 1.96),
    new THREE.MeshBasicMaterial({
      map: texturaTeclado(),
      transparent: true,
      toneMapped: false,
      depthWrite: false,
    }),
  );
  legends.rotation.x = -Math.PI / 2;
  em(base, legends, 0, 0.205, -0.745);
  em(base, volume(2.4, 0.078, 0.37, blue, 0.035), 0, 0.165, 0.48);
  em(base, volume(2.25, 0.018, 1.12, "#cbd0d4", 0.008), 0, 0.115, 1.48);
  const hinge = em(base, new THREE.Group(), 0, 0.16, -2.06);
  const screen = janela(criarTextura("publicador"), 7.18, 4.65, {
    color: "#e5e6e5",
    thick: 0.22,
    chrome: false,
  });
  em(hinge, screen, 0, 2.32, 0);
  em(screen, volume(0.045, 0.045, 0.014, ink, 0.005), 0, 2.22, 0.13);
  const display = screen.children.find((o) => o.isMesh && o.material.map);
  const textures = [
    criarTextura("publicador", 0),
    criarTextura("publicador", 1),
  ];
  let current = -1;
  return (t) => {
    hinge.rotation.x = -0.16 + Math.sin(t * 0.28) * 0.055;
    base.rotation.y = -0.17 + Math.sin(t * 0.18) * 0.08;
    const idx = Math.floor(t / 6) % 2;
    if (idx !== current) {
      display.material.map = textures[idx];
      current = idx;
    }
  };
}
function conexoes(root) {
  const cards = [];
  const all = em(root, new THREE.Group());
  all.rotation.set(-0.1, -0.15, -0.035);
  const spots = [
    [-3, 1.1, 0],
    [0, -0.38, 0.38],
    [3, 1.05, -0.05],
  ];
  for (let i = 0; i < 3; i++) {
    const card = janela(criarTextura("etapa", i * 10 + 2), 2.65, 3.55, {
      color: i === 1 ? "#2044cb" : "#fff",
      chrome: false,
      thick: 0.35,
    });
    em(all, card, ...spots[i]);
    card.rotation.y = i === 0 ? 0.17 : i === 2 ? -0.15 : 0;
    cards.push(card);
  }
  const wires = [
    tube(
      [
        [-2.9, -0.8, -0.05],
        [-2.8, -2.65, 0],
        [-0.2, -2.65, 0.2],
        [0, -2.2, 0.5],
      ],
      0.055,
    ),
    tube(
      [
        [0, -2.2, 0.5],
        [0.3, -2.9, 0.2],
        [3, -2.45, -0.1],
        [3, -0.7, -0.1],
      ],
      0.055,
    ),
  ];
  const balls = wires.map(({ mesh }) => {
    all.add(mesh);
    return em(
      all,
      new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 18, 12),
        new THREE.MeshStandardMaterial({
          color: "#fff",
          emissive: blue,
          emissiveIntensity: 0.3,
          metalness: 0.3,
          roughness: 0.2,
        }),
      ),
    );
  });
  const stages = [0, 1, 2].map((i) => criarTextura("etapa", 10 + i));
  const display = cards[1].children.find((o) => o.material?.map);
  let current = -1;
  return (t) => {
    wires.forEach(({ curve }, i) => {
      balls[i].position.copy(curve.getPointAt((t * 0.11 + i * 0.4) % 1));
    });
    cards.forEach((c, i) => {
      c.position.y = spots[i][1] + Math.sin(t * 0.65 + i * 1.2) * 0.06;
    });
    const idx = Math.floor(t / 2.8) % 3;
    if (idx !== current) {
      display.material.map = stages[idx];
      current = idx;
    }
  };
}
function desdobrar(root) {
  const texture = criarTextura("longa");
  const g = em(root, new THREE.Group(), 0, 0.1, 0);
  g.rotation.set(0.04, -0.28, -0.08);
  const middle = folha(recortarTextura(texture, 1 / 3, 2 / 3), 4.6, 2.67);
  em(g, middle);
  const topH = em(g, new THREE.Group(), 0, 1.335, 0);
  const top = folha(recortarTextura(texture, 0, 1 / 3), 4.6, 2.67);
  em(topH, top, 0, 1.335, 0);
  const botH = em(g, new THREE.Group(), 0, -1.335, 0);
  const bot = folha(recortarTextura(texture, 2 / 3, 1), 4.6, 2.67);
  em(botH, bot, 0, -1.335, 0);
  const shell = em(g, volume(4.82, 2.85, 0.24, blue, 0.1), 0, 0, -0.17);
  return (t) => {
    topH.rotation.x = -0.77 + Math.sin(t * 0.36) * 0.2;
    botH.rotation.x = 0.84 + Math.sin(t * 0.36 + 1) * 0.15;
    g.rotation.y = -0.28 + Math.sin(t * 0.2) * 0.06;
    shell.position.z = -0.18;
  };
}
function aplicativo(root) {
  const g = em(root, new THREE.Group(), 0, 0, 0);
  g.rotation.set(0.03, 0.36, -0.12);
  const back = em(
    g,
    volume(2.9, 5.75, 0.35, mat(blue, 0.55, 0.2), 0.15),
    0,
    0,
    -0.55,
  );
  const logic = em(
    g,
    janela(criarTextura("funcoes"), 2.7, 5.55, {
      color: "#202633",
      chrome: false,
      thick: 0.13,
    }),
    0,
    0,
    -0.1,
  );
  const phone = em(
    g,
    capsulePhone(criarTextura("celular", 1), 2.86, 5.72),
    0,
    0,
    0.63,
  );
  return (t) => {
    const open = 0.67 + 0.33 * Math.sin(t * 0.4);
    phone.position.x = open * 0.94;
    phone.position.z = 0.56 + open * 0.6;
    logic.position.x = -open * 0.18;
    logic.position.z = -0.12 + open * 0.18;
    back.position.x = -open * 0.58;
    g.rotation.y = 0.36 + Math.sin(t * 0.22) * 0.09;
    g.position.x = -0.35;
  };
}
function sintonia(root) {
  const g = em(root, new THREE.Group());
  g.rotation.y = -0.18;
  const monitor = em(g, new THREE.Group(), -0.72, 0.44, -0.15);
  const monitorBody = em(
    monitor,
    janela(criarTextura("comunidade"), 6.9, 4.5, {
      color: "#f0f0e9",
      chrome: false,
      thick: 0.3,
    }),
  );
  const stand = em(
    g,
    volume(0.4, 1.6, 0.4, mat("#b6c0ce", 0.72, 0.22), 0.07),
    -0.72,
    -2.48,
    -0.24,
  );
  stand.rotation.x = -0.17;
  em(
    g,
    volume(3.4, 0.14, 1.65, mat("#dfe3e8", 0.7, 0.22), 0.06),
    -0.72,
    -3.23,
    0.02,
  );
  const phone = em(
    g,
    capsulePhone(criarTextura("mini", 0), 2.12, 4.25),
    3,
    -0.82,
    1.28,
  );
  phone.rotation.y = -0.24;
  phone.rotation.z = -0.06;
  const wire = tube(
    [
      [2.9, -2.9, 0.9],
      [2.9, -3.25, 0.7],
      [1.2, -3.28, 0.6],
      [0.38, -3.18, 0.25],
    ],
    0.04,
    blue,
  );
  g.add(wire.mesh);
  const dot = em(
    g,
    new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 16, 12),
      mat("#fff", 0.3, 0.2),
    ),
  );
  const screen = monitorBody.children.find((o) => o.material?.map),
    mobile = phone.children.find((o) => o.material?.map),
    screenTextures = [
      criarTextura("comunidade", 0),
      criarTextura("comunidade", 1),
    ],
    phoneTextures = [criarTextura("mini", 0), criarTextura("mini", 1)];
  let current = -1;
  return (t) => {
    phone.position.y = -0.82 + Math.sin(t * 0.5) * 0.06;
    dot.position.copy(wire.curve.getPointAt((t * 0.12) % 1));
    g.rotation.y = -0.18 + Math.sin(t * 0.2) * 0.06;
    const idx = Math.floor(t / 6) % 2;
    if (idx !== current) {
      screen.material.map = screenTextures[idx];
      mobile.material.map = phoneTextures[idx];
      current = idx;
    }
  };
}
export const construirCena = {
  montagem,
  notebook,
  conexoes,
  desdobrar,
  aplicativo,
  sintonia,
};

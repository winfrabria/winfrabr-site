import * as T from 'three';
import {
  metal,
  edge,
  blue,
  ice,
  ink,
  grip,
  paper,
  amber,
  material,
  part,
  box,
  groupIn,
  band,
  canvasMap,
  print,
  face,
  tube,
  ring,
} from './base.js';
export async function loadImage(path) {
  const image = new Image();
  image.src = path;
  await image.decode();
  return image;
}
function txt(c, value, x, y, size, color = '#15202c', weight = 500) {
  c.font = weight + ' ' + size + 'px Arial';
  c.fillStyle = color;
  c.fillText(value, x, y);
}
function pill(c, x, y, w, h, color, r = 10) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function screen(group, w, h, tex, z) {
  face(group, w, h, print(tex, true), 0, 0, z);
}
const tmaps = new Map();
function texture(key, draw, w, h) {
  if (!tmaps.has(key)) tmaps.set(key, canvasMap(draw, w, h));
  return tmaps.get(key);
}
let patioImage;
async function siteMap() {
  patioImage ||= loadImage('/assets/patio-1040.webp').catch(() => null);
  const photo = await patioImage;
  return texture(
    'site',
    (c, w, h) => {
      c.fillStyle = '#b8b5aa';
      c.fillRect(0, 0, w, h);
      if (photo) c.drawImage(photo, 0, -70, w, h + 110);
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#18212455');
      g.addColorStop(0.45, '#00000000');
      g.addColorStop(1, '#151e23a0');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      txt(c, 'Pátio.', 36, 68, 53, '#ffffff', 600);
      txt(c, 'ARQUITETURA', w - 172, 54, 16, '#ffffff', 600);
      txt(c, 'Casa Pátio', 38, h - 34, 69, '#ffffff', 400);
      c.strokeStyle = '#ffffff99';
      c.beginPath();
      c.moveTo(38, 88);
      c.lineTo(w - 36, 88);
      c.stroke();
    },
    960,
    580
  );
}
function systemMap() {
  return texture(
    'system',
    (c, w, h) => {
      c.fillStyle = '#f2f4ed';
      c.fillRect(0, 0, w, h);
      pill(c, 0, 0, 165, h, '#1d2737', 0);
      txt(c, 'Mesa.', 21, 70, 46, '#ffffff', 700);
      for (let i = 0; i < 4; i++)
        txt(
          c,
          ['Visão geral', 'Propostas', 'Tarefas', 'Equipe'][i],
          22,
          155 + i * 47,
          17,
          i ? '#acb6c4' : '#ffffff',
          600
        );
      txt(c, 'Operação', 207, 75, 50);
      txt(c, 'Tarefas da equipe', 210, 144, 27);
      for (let i = 0; i < 3; i++) {
        pill(c, 210, 174 + i * 78, 470, 60, '#ffffff');
        pill(c, 231, 194 + i * 78, 19, 19, i === 1 ? '#3457e1' : '#d8ddd6', 5);
        txt(
          c,
          ['Revisar proposta', 'Conferir materiais', 'Preparar entrega'][i],
          273,
          212 + i * 78,
          21
        );
      }
      pill(c, 507, 55, 175, 39, '#dce6d9', 18);
      txt(c, 'Em andamento', 529, 81, 16, '#354c3d', 600);
    },
    730,
    440
  );
}
function phoneMap() {
  return texture(
    'phone',
    (c, w, h) => {
      c.fillStyle = '#f5f3ea';
      c.fillRect(0, 0, w, h);
      txt(c, '09:41', 23, 44, 18);
      txt(c, 'Rota.', 26, 126, 53, '#112a42', 700);
      txt(c, 'Agenda de campo', 28, 158, 20, '#58616d');
      txt(c, 'Minha semana', 26, 234, 33, '#162d47', 600);
      for (let i = 0; i < 3; i++) {
        pill(c, 26 + i * 88, 260, 73, 79, i === 0 ? '#315df4' : '#e0e3dd', 12);
        const k = i === 0 ? '#ffffff' : '#313b48';
        txt(c, ['SEG', 'TER', 'QUA'][i], 38 + i * 88, 285, 13, k, 600);
        txt(c, [15, 16, 17][i], 38 + i * 88, 317, 25, k, 600);
      }
      txt(c, 'Visitas', 26, 405, 29, '#162d47', 600);
      for (let j = 0; j < 2; j++) {
        pill(c, 25, 432 + j * 74, 252, 53, '#ffffff');
        txt(c, ['09h  Visita técnica', '14h  Revisão'][j], 39, 466 + j * 74, 20);
      }
    },
    312,
    636
  );
}
function laptop(tex) {
  const root = new T.Group();
  const hinge = groupIn(root);
  hinge.position.set(0, 0.53, -0.22);
  hinge.rotation.x = -0.17;
  box(hinge, 3.95, 2.5, 0.14, 0.12, metal);
  box(hinge, 3.88, 2.43, 0.11, 0.09, ink, 0, 0, 0.048);
  screen(hinge, 3.66, 2.21, tex, 0.108);
  part(hinge, new T.SphereGeometry(0.025, 12, 8), grip, 0, 1.156, 0.11);
  const base = groupIn(root);
  base.position.set(0, -0.7, 0.76);
  box(base, 3.98, 0.14, 2.04, 0.12, metal);
  box(base, 3.62, 0.027, 1.03, 0.052, ink, 0, 0.081, -0.34);
  const keyg = new T.BoxGeometry(0.199, 0.025, 0.17),
    keys = new T.InstancedMesh(keyg, grip, 15 * 5);
  const m = new T.Matrix4();
  let k = 0;
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 15; i++) {
      m.makeTranslation(-1.64 + i * 0.235, 0.109, -0.748 + j * 0.202);
      keys.setMatrixAt(k++, m);
    }
  base.add(keys);
  box(base, 1.36, 0.014, 0.53, 0.06, grip, 0, 0.08, 0.53);
  box(base, 1.345, 0.017, 0.513, 0.05, metal, 0, 0.084, 0.53);
  return root;
}
function monitor() {
  const root = new T.Group();
  box(root, 3.77, 2.43, 0.23, 0.11, metal, 0, 0.41, 0);
  const panel = groupIn(root);
  panel.position.set(0, 0.44, 0.12);
  box(panel, 3.7, 2.34, 0.04, 0.06, ink);
  screen(panel, 3.52, 2.12, systemMap(), 0.025);
  box(root, 0.35, 0.9, 0.3, 0.1, metal, 0, -1.09, -0.12);
  box(root, 1.53, 0.115, 0.84, 0.07, grip, 0, -1.55, 0.05);
  for (let i = 0; i < 3; i++)
    box(root, 1.18, 0.18, 1.03, 0.07, i === 1 ? blue : grip, 1.36, -1.42 + 0.18 * i, 0.6);
  for (let i = 0; i < 4; i++)
    box(root, 0.16, 0.04, 0.012, 0.004, ice, 0.99 + i * 0.18, -1.41, 1.122);
  return root;
}
function phones() {
  const root = new T.Group(),
    back = groupIn(root);
  back.position.set(-0.72, 0.12, -0.42);
  back.rotation.set(0.02, -0.3, -0.19);
  box(back, 1.49, 3.03, 0.17, 0.18, metal);
  box(back, 1.44, 2.98, 0.07, 0.16, blue, 0, 0, 0.095);
  box(back, 0.59, 0.69, 0.08, 0.11, ice, -0.32, 0.97, 0.155);
  [
    [-0.46, 1.14],
    [-0.19, 0.93],
    [-0.46, 0.83],
  ].forEach(([x, y]) => {
    const g = groupIn(back);
    g.position.set(x, y, 0.23);
    band(g, 0.12, 0.085, 0.06, edge);
    band(g, 0.09, 0.001, 0.036, ink);
  });
  const front = groupIn(root);
  front.position.set(0.44, -0.1, 0.29);
  front.rotation.z = 0.14;
  box(front, 1.52, 3.13, 0.185, 0.18, edge);
  box(front, 1.48, 3.09, 0.12, 0.16, ink, 0, 0, 0.05);
  screen(front, 1.35, 2.82, phoneMap(), 0.116);
  box(front, 0.3, 0.082, 0.014, 0.038, ink, 0, 1.33, 0.13);
  return root;
}
function patchPanel() {
  const root = new T.Group();
  box(root, 3.32, 1.91, 0.6, 0.17, ink);
  box(root, 3.18, 1.77, 0.13, 0.1, metal, 0, 0, 0.32);
  const ports = [
    [-1.01, 0.22],
    [-0.32, 0.22],
    [0.38, 0.22],
    [1.07, 0.22],
  ];
  ports.forEach(([x, y], i) => {
    const g = groupIn(root);
    g.position.set(x, y, 0.44);
    band(g, 0.235, 0.139, 0.12, i % 2 ? blue : grip);
    band(g, 0.148, 0.001, 0.08, ink);
    const light = part(g, new T.SphereGeometry(0.045, 12, 8), i % 2 ? amber : ice, 0, 0.38, 0);
    light.scale.z = 0.35;
  });
  tube(
    root,
    [
      [-1.01, 0.22, 0.48],
      [-1.14, 0.04, 0.91],
      [-1.1, -0.89, 1.03],
      [-0.43, -1.34, 0.91],
      [0.35, -0.99, 0.86],
      [0.38, 0.22, 0.53],
    ],
    0.081,
    blue
  );
  tube(
    root,
    [
      [-0.32, 0.22, 0.5],
      [-0.37, -0.08, 0.73],
      [-0.12, -0.68, 1.19],
      [0.77, -0.84, 1.22],
      [1.11, -0.32, 0.77],
      [1.07, 0.22, 0.51],
    ],
    0.072,
    amber
  );
  for (let i = 0; i < 12; i++)
    box(root, 0.027, 0.17, 0.013, 0.006, grip, -1.09 + i * 0.061, -0.52, 0.397);
  return root;
}
export async function product(index) {
  const root =
    index === 0
      ? laptop(await siteMap())
      : index === 1
        ? monitor()
        : index === 2
          ? phones()
          : patchPanel();
  return {
    root,
    fit: [4.45, 4.5, 3.75, 4.27][index],
    rotation: [index === 0 ? 0.16 : 0.09, -0.33, index === 2 ? 0.07 : -0.065],
    pose() {},
  };
}

import * as T from 'three';
import { CLIENTS } from '../../src/content.js';
import {
  tau,
  metal,
  edge,
  blue,
  ice,
  ink,
  grip,
  paper,
  amber,
  material,
  groupIn,
  part,
  box,
  face,
  frame,
  extrude,
  band,
  ring,
  tube,
  canvasMap,
  print,
} from './base.js';
import { loadImage } from './telas.js';

let plates;
function slideMap(client, image, index) {
  return canvasMap(
    (c, w, h) => {
      c.fillStyle = index === 1 ? '#232122' : '#fff';
      c.fillRect(0, 0, w, h);
      const maxW = w * 0.75,
        maxH = h * 0.67;
      const scale = image ? Math.min(maxW / image.naturalWidth, maxH / image.naturalHeight) : 1;
      if (image)
        c.drawImage(
          image,
          (w - image.naturalWidth * scale) / 2,
          (h - image.naturalHeight * scale) / 2,
          image.naturalWidth * scale,
          image.naturalHeight * scale
        );
      else {
        c.fillStyle = index === 1 ? 'white' : '#101527';
        c.font = '40px Arial';
        c.textAlign = 'center';
        c.fillText(client.name, w / 2, h / 2);
      }
    },
    800,
    480
  );
}
export async function clientWall() {
  plates ||= Promise.all(
    CLIENTS.map(async (c, i) => slideMap(c, await loadImage(c.logo).catch(() => null), i))
  );
  const maps = await plates;
  const root = new T.Group();
  const cards = maps.map((map, i) => {
    const card = groupIn(root);
    box(card, 3.34, 2.29, 0.128, 0.09, i === 1 ? grip : paper);
    box(card, 3.32, 2.27, 0.025, 0.085, i === 1 ? ink : paper, 0, 0, 0.07);
    face(card, 2.86, 1.69, print(map, true), 0, 0.065, 0.09);
    box(card, 3.12, 0.026, 0.008, 0.003, i === 1 ? metal : grip, 0, -0.84, 0.091);
    for (let j = 0; j < 4; j++)
      box(card, 0.15, 0.045, 0.009, 0.004, j === i ? blue : metal, -1.45 + 0.21 * j, -0.983, 0.092);
    const dot = groupIn(card);
    dot.position.set(1.43, -0.95, 0.09);
    band(dot, 0.045, 0.02, 0.01, metal);
    return card;
  });
  return {
    root,
    rotation: [0.09, -0.29, -0.11],
    fit: 4.85,
    pose(v) {
      cards.forEach((g, i) => {
        const a = ((i - v) * tau) / cards.length;
        const raised = (1 + Math.cos(a)) * 0.5;
        g.position.set(
          Math.sin(a) * 0.5 + (1 - raised) * 0.44,
          (1 - raised) * 0.36,
          -0.65 + raised * 1.48
        );
        g.rotation.z = (1 - raised) * 0.21 + Math.sin(a) * 0.12;
        g.rotation.y = Math.sin(a) * 0.13;
      });
    },
  };
}
function boardPattern() {
  return canvasMap(
    (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = '#b7bdde';
      c.lineWidth = 3;
      for (let i = 0; i < 8; i++) {
        const s = 27 + i * 13;
        c.beginPath();
        c.moveTo(s, 16);
        c.lineTo(s, 104 + i * 4);
        c.lineTo(s + 42, 145 + i * 4);
        c.lineTo(s + 42, 183);
        c.stroke();
        c.beginPath();
        c.arc(s + 42, 185, 4, 0, tau);
        c.stroke();
      }
      for (let i = 0; i < 11; i++) {
        c.fillStyle = i % 3 ? '#9faac9' : '#facc73';
        c.fillRect(300 + i * 12, 381, 6, 33);
      }
    },
    490,
    450
  );
}
let bp;
export function layers() {
  const root = new T.Group(),
    pieces = [];
  for (let i = 0; i < 4; i++) {
    const ob = groupIn(root),
      m = i === 0 ? ink : i === 1 ? metal : i === 2 ? blue : paper;
    const s = frame(-1.26, -0.99, 2.52, 1.98, 0.23);
    const hole = new T.Path();
    hole.absarc(0.1, 0.015, i === 2 ? 0.65 : 0.57, 0, tau, true);
    s.holes.push(hole);
    const body = extrude(ob, s, 0.09, m, 0.045);
    body.rotation.x = -Math.PI / 2;
    const bezel = groupIn(ob);
    bezel.position.set(0.1, 0.13, 0);
    bezel.rotation.x = -Math.PI / 2;
    band(bezel, i === 2 ? 0.71 : 0.63, i === 2 ? 0.655 : 0.58, 0.043, i === 2 ? edge : grip);
    for (const x of [-1.07, 1.07])
      for (const z of [-0.77, 0.77]) {
        const post = groupIn(ob);
        post.position.set(x, 0.145, z);
        post.rotation.x = -Math.PI / 2;
        band(post, 0.06, 0.024, 0.025, i === 3 ? grip : edge);
      }
    if (i === 1 || i === 3) {
      const p = face(ob, 2.43, 1.85, print((bp ||= boardPattern())), 0, 0.147, 0);
      p.rotation.x = -Math.PI / 2;
    }
    if (i === 0) {
      for (let j = 0; j < 13; j++)
        box(ob, 0.104, 0.085, 0.035, 0.01, amber, -0.75 + j * 0.123, 0.073, 1.012);
    }
    pieces.push(ob);
  }
  return {
    root,
    rotation: [0.52, -0.53, -0.07],
    fit: 4.45,
    pose(v) {
      pieces.forEach((p, i) => {
        const gap = 0.21 + v * 0.14;
        p.position.set((i - 1.5) * v * 0.058, (i - 1.5) * gap * 1.68, (i - 1.5) * -0.075);
        p.rotation.y = (i - 1.5) * (0.032 + 0.024 * v);
      });
    },
  };
}
function loop(mat, thickness = 0.22) {
  const root = new T.Group();
  const w = 0.9,
    h = 0.59,
    r = 0.39;
  const pts = [];
  for (const [x, y, start] of [
    [w - r, h - r, 0],
    [-w + r, h - r, Math.PI / 2],
    [-w + r, -h + r, Math.PI],
    [w - r, -h + r, 1.5 * Math.PI],
  ]) {
    for (let i = 0; i <= 14; i++) {
      const a = start + (Math.PI * 0.5 * i) / 14;
      pts.push(new T.Vector3(x + r * Math.cos(a), y + r * Math.sin(a), 0));
    }
  }
  const curve = new T.CatmullRomCurve3(pts, true, 'centripetal');
  part(root, new T.TubeGeometry(curve, 152, thickness, 22, true), mat);
  return root;
}
export function links() {
  const root = new T.Group(),
    one = loop(blue, 0.234),
    two = loop(edge, 0.232);
  root.add(one, two);
  return {
    root,
    rotation: [0.12, -0.22, -0.46],
    fit: 3.87,
    pose(v) {
      one.position.set(-0.61 - v * 0.055, 0.08, 0.03);
      one.rotation.set(0.08, 0.06 + v * 0.1, 0.04);
      two.position.set(0.68 + v * 0.055, 0.05, 0.02);
      two.rotation.set(0.98 + v * 0.075, -0.12, -0.13);
    },
  };
}
function arrowOutline() {
  const s = new T.Shape();
  const p = [
    [-1.26, -0.74],
    [-0.78, -1.22],
    [0.63, 0.19],
    [0.63, -0.61],
    [1.26, -0.61],
    [1.26, 1.27],
    [-0.62, 1.27],
    [-0.62, 0.65],
    [0.15, 0.65],
  ];
  p.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}
export function direction() {
  const root = new T.Group(),
    parts = [];
  const s = arrowOutline();
  for (let i = 0; i < 5; i++) {
    const g = groupIn(root);
    extrude(
      g,
      s,
      i === 4 ? 0.18 : 0.07,
      i === 4 ? blue : i === 3 ? ice : i === 1 ? ink : metal,
      0.043
    );
    parts.push(g);
  }
  return {
    root,
    rotation: [0.27, -0.56, -0.12],
    fit: 3.83,
    pose(v) {
      parts.forEach((g, i) => {
        g.position.set(0, 0, (i - 2) * (0.17 + v * 0.068));
      });
    },
  };
}
let folioPrint;
export function folio() {
  const root = new T.Group(),
    pages = [];
  const tex = (folioPrint ||= canvasMap(
    (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#244ad3';
      c.fillRect(28, 28, 61, 13);
      c.fillStyle = '#2c3546';
      c.font = '600 42px Arial';
      c.fillText('Briefing', 27, 107);
      c.strokeStyle = '#8c98a2';
      c.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.moveTo(29, 162 + i * 36);
        c.lineTo(i % 3 === 1 ? 244 : w - 32, 162 + i * 36);
        c.stroke();
      }
    },
    360,
    490
  ));
  for (let i = 0; i < 4; i++) {
    const p = groupIn(root);
    box(p, 1.9, 2.55, 0.055, 0.057, i === 3 ? paper : i === 2 ? metal : blue);
    box(p, 0.48, 0.28, 0.05, 0.03, i === 3 ? paper : ice, -0.63 + i * 0.37, 1.27, 0);
    if (i === 3) face(p, 1.73, 2.34, print(tex), 0, 0, 0.03);
    pages.push(p);
  }
  return {
    root,
    rotation: [0.13, -0.34, -0.13],
    fit: 3.52,
    pose(v) {
      pages.forEach((p, i) => {
        const fan = (3 - v) / 3;
        p.rotation.z = (i - 3) * (0.045 + fan * 0.073);
        p.position.set(
          (i - 1.5) * (0.1 + fan * 0.09),
          (i - 1.5) * 0.032,
          (i - 1.5) * (0.07 + fan * 0.06)
        );
      });
    },
  };
}

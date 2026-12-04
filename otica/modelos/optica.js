import * as T from 'three';
import {
  tau,
  metal,
  edge,
  blue,
  ice,
  ink,
  grip,
  amber,
  material,
  groupIn,
  band,
  ribs,
  ring,
  circleFace,
  canvasMap,
  circleText,
  part,
  face,
  print,
} from './base.js';

let labelMap, glassMap, scaleMap;
function inscription() {
  return (labelMap ||= canvasMap((c, w) => {
    const h = w / 2;
    c.translate(h, h);
    c.fillStyle = '#222831';
    c.beginPath();
    c.arc(0, 0, h, 0, tau);
    c.fill();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath();
    c.arc(0, 0, h * 0.813, 0, tau);
    c.fill();
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#eaf2f5';
    circleText(
      c,
      'W I N F R A B R    •    Ó P T I C A    D I G I T A L',
      h * 0.907,
      Math.PI * 1.08,
      Math.PI * 1.92,
      w * 0.028
    );
    circleText(
      c,
      'P R O J E T O    S O B    M E D I D A',
      h * 0.9,
      Math.PI * 0.84,
      Math.PI * 0.16,
      w * 0.023,
      true
    );
    for (let i = 0; i < 3; i++) {
      c.fillStyle = i === 1 ? '#ffc67d' : '#91a5ff';
      c.fillRect(h * (0.901 + i * 0.018), -7, 4, 14);
    }
  }));
}
function opticsMap() {
  return (glassMap ||= canvasMap((c, w) => {
    const h = w * 0.5;
    c.translate(h, h);
    const base = c.createRadialGradient(-h * 0.15, -h * 0.1, h * 0.06, 0, 0, h);
    [
      [0, '#060c1d'],
      [0.28, '#091226'],
      [0.46, '#122245'],
      [0.55, '#0f1e3b'],
      [0.65, '#13345b'],
      [0.75, '#253b65'],
      [0.84, '#1c2647'],
      [0.91, '#3a3163'],
      [0.965, '#244359'],
      [1, '#10172c'],
    ].forEach(([s, k]) => base.addColorStop(s, k));
    c.fillStyle = base;
    c.fillRect(-h, -h, w, w);
    for (let i = 0; i < 14; i++) {
      c.beginPath();
      c.arc(0, 0, h * (0.46 + i * 0.038), 0, tau);
      c.strokeStyle = 'rgba(159,191,255,' + (i % 3 === 0 ? 0.18 : 0.07) + ')';
      c.lineWidth = i % 3 === 0 ? 2.9 : 1.2;
      c.stroke();
    }
    for (let i = 0; i < 9; i++) {
      const a = (tau * i) / 9;
      c.save();
      c.rotate(a);
      c.beginPath();
      c.moveTo(h * 0.3, 0);
      c.quadraticCurveTo(h * 0.45, -h * 0.12, h * 0.48, -h * 0.34);
      c.strokeStyle = 'rgba(157,182,206,.21)';
      c.lineWidth = 1.8;
      c.stroke();
      c.restore();
    }
    c.fillStyle = '#060b1e';
    c.beginPath();
    for (let i = 0; i < 9; i++) {
      const a = (tau * i) / 9;
      const x = Math.cos(a) * h * 0.3,
        y = Math.sin(a) * h * 0.3;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath();
    c.fill();
    function glint(x, y, rx, ry, angle, rgb, alpha) {
      c.save();
      c.translate(x * h, y * h);
      c.rotate(angle);
      c.scale(rx * h, ry * h);
      const glow = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      glow.addColorStop(0, 'rgba(' + rgb + ',' + alpha + ')');
      glow.addColorStop(0.52, 'rgba(' + rgb + ',' + alpha * 0.51 + ')');
      glow.addColorStop(1, 'rgba(' + rgb + ',0)');
      c.fillStyle = glow;
      c.fillRect(-1, -1, 2, 2);
      c.restore();
    }
    glint(-0.34, -0.51, 0.64, 0.13, -0.55, '123,234,219', 0.93);
    glint(-0.49, -0.42, 0.31, 0.023, -0.59, '225,252,233', 0.9);
    glint(0.47, 0.38, 0.57, 0.074, -0.9, '162,122,236', 0.7);
    glint(0.5, 0.47, 0.39, 0.027, -0.8, '255,201,131', 0.59);
    glint(-0.09, -0.1, 0.19, 0.085, -0.48, '71,169,215', 0.61);
    glint(0.13, 0.15, 0.09, 0.04, -0.52, '126,232,210', 0.5);
    glint(0.23, 0.24, 0.033, 0.02, -0.45, '241,216,167', 0.74);
  }, 768));
}
function scaleTexture() {
  return (scaleMap ||= canvasMap(
    (c, w, h) => {
      c.fillStyle = '#274ada';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#e5edff';
      c.fillStyle = '#eef3ff';
      c.font = '500 28px Arial';
      c.textAlign = 'center';
      for (let i = 0; i < 100; i++) {
        const x = (w * i) / 100;
        c.fillRect(x, 0, i % 5 === 0 ? 3 : 1.2, i % 5 === 0 ? h * 0.36 : h * 0.18);
        if (i % 10 === 0) c.fillText(String(i === 0 ? '∞' : i), x + 7, h * 0.74);
      }
    },
    1024,
    88
  ));
}
function blueBarrel(group, r, z, depth) {
  band(group, r, 0.94, depth, blue, z);
  const g = new T.CylinderGeometry(r + 0.006, r + 0.006, depth * 0.52, 112, 1, true);
  g.rotateX(Math.PI / 2);
  part(
    group,
    g,
    new T.MeshStandardMaterial({
      map: scaleTexture(),
      roughness: 0.32,
      metalness: 0.25,
      side: T.DoubleSide,
    }),
    0,
    0,
    z + 0.01
  );
}
function glass(group, r, z) {
  const tex = opticsMap();
  // A polar grid gives the polished front element both circular UVs and curvature.
  const pos = [],
    uv = [],
    idx = [];
  const rings = 14,
    segs = 88;
  for (let j = 0; j <= rings; j++) {
    const rr = j / rings;
    for (let i = 0; i <= segs; i++) {
      const a = (i * tau) / segs,
        x = Math.cos(a) * rr,
        y = Math.sin(a) * rr;
      pos.push(x * r, y * r, (1 - rr * rr) * 0.095);
      uv.push(0.5 + x * 0.5, 0.5 + y * 0.5);
    }
  }
  for (let j = 0; j < rings; j++)
    for (let i = 0; i < segs; i++) {
      const a = j * (segs + 1) + i;
      idx.push(a, a + segs + 1, a + 1, a + 1, a + segs + 1, a + segs + 2);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new T.MeshPhysicalMaterial({
    map: tex,
    metalness: 0.27,
    roughness: 0.24,
    emissiveMap: tex,
    emissive: '#ffffff',
    emissiveIntensity: 0.26,
    clearcoat: 0.68,
    clearcoatRoughness: 0.13,
    side: T.DoubleSide,
  });
  part(group, g, m, 0, 0, z);
}
function mount(group, mat) {
  band(group, 1.28, 0.93, 0.18, mat);
  ring(group, 1.18, 0.018, edge, 0.095);
  for (let i = 0; i < 6; i++) {
    const a = (tau * i) / 6;
    const screw = groupIn(group);
    screw.position.set(1.114 * Math.cos(a), 1.114 * Math.sin(a), 0.1);
    band(screw, 0.045, 0.001, 0.015, grip);
    const slit = part(screw, new T.BoxGeometry(0.053, 0.008, 0.004), ink, 0, 0, 0.009);
    slit.rotation.z = a + 0.6;
  }
}
export function lens() {
  const root = new T.Group(),
    layers = [];
  const layer = (z, dz) => {
    const g = groupIn(root);
    layers.push({ g, z, dz });
    return g;
  };
  const rear = layer(-0.95, -1.02);
  mount(rear, metal);
  band(rear, 1.01, 0.75, 0.18, ink, -0.14);
  ribs(rear, 1.027, -0.12, 0.1, 64, 0.025, metal);
  const body = layer(-0.59, -0.58);
  band(body, 1.43, 0.93, 0.49, ink);
  ribs(body, 1.43, 0, 0.41, 120, 0.039, grip);
  ring(body, 1.422, 0.023, edge, -0.23);
  ring(body, 1.432, 0.02, ink, 0.22);
  const scale = layer(-0.13, -0.1);
  blueBarrel(scale, 1.46, 0, 0.37);
  band(scale, 1.44, 1, 0.06, edge, -0.214);
  ring(scale, 1.45, 0.017, ice, 0.16);
  const mechanism = layer(0.17, 0.37);
  band(mechanism, 1.39, 0.95, 0.14, grip);
  ribs(mechanism, 1.39, 0, 0.11, 112, 0.026, metal);
  band(mechanism, 1.31, 0.9, 0.07, edge, 0.07);
  const front = layer(0.46, 0.78);
  band(front, 1.46, 0.99, 0.31, ink);
  ribs(front, 1.462, 0.01, 0.18, 144, 0.026, grip);
  band(front, 1.47, 1.06, 0.08, edge, 0.151);
  band(front, 1.425, 1.13, 0.081, ink, 0.202);
  circleFace(front, 1.422, inscription(), 0.244, false);
  ring(front, 1.153, 0.033, ink, 0.211);
  ring(front, 1.12, 0.013, ice, 0.175);
  const optic = layer(0.51, 1.45);
  band(optic, 1.124, 1.027, 0.085, grip);
  ring(optic, 1.065, 0.025, amber, 0.01);
  glass(optic, 1.055, 0.019);
  const marker = groupIn(scale);
  marker.rotation.z = 0.47;
  part(marker, new T.BoxGeometry(0.052, 0.038, 0.092), amber, 0, 1.461, 0.08);
  return {
    root,
    rotation: [0.24, -0.77, -0.25],
    fit: 3.68,
    pose(v) {
      for (const { g, z, dz } of layers) g.position.z = z + v * dz;
      root.position.z = 0.14 - v * 0.3;
    },
  };
}
export function shutter() {
  const root = new T.Group(),
    blades = [];
  band(root, 1.58, 1.23, 0.2, metal);
  ribs(root, 1.574, 0, 0.12, 112, 0.032, grip);
  band(root, 1.51, 1.19, 0.13, blue, 0.11);
  ring(root, 1.27, 0.018, edge, 0.18);
  for (let i = 0; i < 9; i++) {
    const s = new T.Shape();
    s.moveTo(0.22, -0.28);
    s.bezierCurveTo(0.53, -0.44, 1.17, -0.48, 1.27, -0.23);
    s.lineTo(1.22, 0.32);
    s.bezierCurveTo(0.99, 0.38, 0.54, 0.24, 0.18, 0.09);
    s.closePath();
    const geo = new T.ExtrudeGeometry(s, {
      depth: 0.035,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.013,
      bevelSegments: 2,
    });
    const g = groupIn(root);
    g.rotation.z = (i * tau) / 9;
    const leaf = part(g, geo, i % 3 === 1 ? blue : i % 3 === 0 ? grip : ink);
    leaf.position.z = -0.02 + i * 0.004;
    blades.push(leaf);
  }
  ring(root, 0.91, 0.013, ice, -0.12);
  return {
    root,
    rotation: [0.22, -0.39, -0.16],
    fit: 3.92,
    pose(v) {
      blades.forEach((b) => {
        b.rotation.z = -0.13 + v * 0.16;
        b.position.x = v * 0.054;
      });
    },
  };
}

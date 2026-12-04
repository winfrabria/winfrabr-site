import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const tau = Math.PI * 2;
export const material = (color, metalness = 0, roughness = 0.45) =>
  new T.MeshStandardMaterial({ color, metalness, roughness, side: T.DoubleSide });
export const metal = material('#bfc7d0', 0.94, 0.26);
export const edge = material('#eef2f2', 0.92, 0.19);
export const blue = new T.MeshPhysicalMaterial({
  color: '#1234c8',
  metalness: 0.53,
  roughness: 0.26,
  clearcoat: 0.46,
  clearcoatRoughness: 0.18,
  side: T.DoubleSide,
});
export const ice = material('#738fff', 0.58, 0.24);
export const ink = material('#171c25', 0.66, 0.34);
export const grip = material('#343b43', 0.55, 0.4);
export const paper = material('#ecebe1', 0.13, 0.43);
export const amber = material('#ffbd67', 0.52, 0.26);
export function part(group, geometry, mat, x = 0, y = 0, z = 0) {
  const item = new T.Mesh(geometry, mat);
  item.position.set(x, y, z);
  group.add(item);
  return item;
}
export function box(group, w, h, d, r, mat, x = 0, y = 0, z = 0) {
  return part(
    group,
    new RoundedBoxGeometry(w, h, d, 2, Math.max(0.002, Math.min(r, d * 0.49, h * 0.49, w * 0.49))),
    mat,
    x,
    y,
    z
  );
}
export function band(group, r, inside, depth, mat, z = 0, bevel = 0.025) {
  const b = Math.min(bevel, depth * 0.43, (r - inside) * 0.35);
  const profile = [
    [inside, -depth / 2 + b],
    [inside + b, -depth / 2],
    [r - b, -depth / 2],
    [r, -depth / 2 + b],
    [r, depth / 2 - b],
    [r - b, depth / 2],
    [inside + b, depth / 2],
    [inside, depth / 2 - b],
    [inside, -depth / 2 + b],
  ];
  const g = new T.LatheGeometry(
    profile.map(([a, h]) => new T.Vector2(a, h)),
    112
  );
  g.rotateX(Math.PI / 2);
  return part(group, g, mat, 0, 0, z);
}
export function ribs(group, r, z, d, n, width, mat) {
  const geo = new T.BoxGeometry(width, 0.041, d);
  const mesh = new T.InstancedMesh(geo, mat, n);
  const ob = new T.Object3D();
  for (let i = 0; i < n; i++) {
    const a = (i * tau) / n;
    ob.position.set(-Math.sin(a) * r, Math.cos(a) * r, z);
    ob.rotation.z = a;
    ob.updateMatrix();
    mesh.setMatrixAt(i, ob.matrix);
  }
  group.add(mesh);
  return mesh;
}
export function ring(group, r, tube, mat, z = 0) {
  return part(group, new T.TorusGeometry(r, tube, 10, 96), mat, 0, 0, z);
}
export function tube(group, coords, r, mat) {
  const path = new T.CatmullRomCurve3(coords.map((p) => new T.Vector3(...p)));
  return part(group, new T.TubeGeometry(path, 48, r, 12, false), mat);
}
export function canvasMap(draw, w = 768, h = w) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export function print(tex, bright = false) {
  return bright
    ? new T.MeshBasicMaterial({
        map: tex,
        side: T.DoubleSide,
        toneMapped: false,
        transparent: true,
      })
    : new T.MeshStandardMaterial({
        map: tex,
        metalness: 0.12,
        roughness: 0.45,
        side: T.DoubleSide,
        transparent: true,
      });
}
export function face(group, w, h, mat, x = 0, y = 0, z = 0) {
  return part(group, new T.PlaneGeometry(w, h), mat, x, y, z);
}
export function circleFace(group, r, tex, z = 0, lit = true) {
  const g = new T.CircleGeometry(r, 112);
  return part(group, g, print(tex, !lit), 0, 0, z);
}
export function frame(x, y, w, h, r) {
  const s = new T.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
export function extrude(group, shape, depth, mat, b = 0.04) {
  const g = new T.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 3,
    curveSegments: 16,
  });
  return part(group, g, mat);
}
export function circleText(ctx, msg, radius, start, end, size, invert = false) {
  const str = Array.from(msg);
  const advance = (end - start) / Math.max(1, str.length - 1);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 ' + size + 'px Arial';
  str.forEach((letter, i) => {
    const a = start + i * advance;
    ctx.save();
    ctx.translate(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.rotate(a + Math.PI / 2 + (invert ? Math.PI : 0));
    ctx.fillText(letter, 0, 0);
    ctx.restore();
  });
}
export const groupIn = (parent) => {
  const g = new T.Group();
  parent.add(g);
  return g;
};
export function setPosition(item, x, y, z) {
  item.position.set(x, y, z);
  return item;
}

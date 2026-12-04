import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { lens, shutter } from './modelos/optica.js';
import { product } from './modelos/telas.js';
import { clientWall, layers, links, direction, folio } from './modelos/pecas.js';

const builders = {
  capa: lens,
  produto: product,
  clientes: clientWall,
  metodo: layers,
  estudio: links,
  perguntas: shutter,
  contato: direction,
  briefing: folio,
};
const collection = new Map();
let renderer,
  env,
  failed = false;
function lightRig() {
  const room = new RoomEnvironment();
  const panel = (color, power, x, y, z, w, h) => {
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ color, side: T.DoubleSide })
    );
    m.material.color.multiplyScalar(power);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel('#e7edff', 9, -3.8, 3, 4, 1.05, 5.7);
  panel('#c7d9ff', 6, 4, 2, 2, 0.7, 4.5);
  panel('#fff0d2', 4, 0.2, 4, -3, 4.5, 0.65);
  const generator = new T.PMREMGenerator(renderer);
  const result = generator.fromScene(room, 0.035);
  generator.dispose();
  room.dispose();
  return result;
}
function engine() {
  if (failed) throw Error('WebGL indisponível');
  if (renderer) return renderer;
  try {
    renderer = new T.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
      stencil: false,
      preserveDrawingBuffer: false,
    });
    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;
    renderer.outputColorSpace = T.SRGBColorSpace;
    env = lightRig();
    renderer.domElement.addEventListener('webglcontextlost', () => {
      failed = true;
      renderer = null;
      document.dispatchEvent(new Event('otica-gpu-lost'));
    });
    return renderer;
  } catch (err) {
    failed = true;
    throw err;
  }
}
function model(kind, variant) {
  const key = kind + (kind === 'produto' ? variant : '');
  if (!collection.has(key))
    collection.set(
      key,
      (async () => {
        engine();
        const object = await builders[kind](variant);
        const scene = new T.Scene();
        scene.environment = env.texture;
        scene.environmentIntensity = 0.75;
        scene.add(object.root, new T.HemisphereLight(0xf1f5ff, 0xb6af9e, 0.69));
        const keyLight = new T.DirectionalLight(0xfff4e3, 1.9);
        keyLight.position.set(-3, 5, 5);
        scene.add(keyLight);
        const rim = new T.DirectionalLight(0xa8bcff, 1.35);
        rim.position.set(4, 1, -3);
        scene.add(rim);
        return { ...object, scene, camera: new T.PerspectiveCamera(30, 1, 0.1, 50) };
      })()
    );
  return collection.get(key);
}
function draw(m, canvas, kind, value, rotation = 0, lift = 0, scale = 1) {
  const r = engine(),
    w = canvas.width,
    h = canvas.height;
  if (w < 2 || h < 2) return;
  const buffer = r.domElement;
  if (buffer.width < w || buffer.height < h)
    r.setSize(Math.max(w, buffer.width), Math.max(h, buffer.height), false);
  r.setViewport(0, 0, w, h);
  r.setScissor(0, 0, w, h);
  r.setScissorTest(true);
  m.pose(value);
  const [rx, ry, rz] = m.rotation;
  m.root.rotation.set(rx + lift, ry + rotation - (kind === 'capa' ? 0.36 * value : 0), rz, 'YXZ');
  const aspect = w / h;
  let span = m.fit / (Math.min(1, aspect) * scale);
  if (kind === 'capa') span *= 1 + 0.39 * value;
  if (kind === 'metodo') span *= 1 + 0.035 * value;
  m.camera.position.set(0, 0, 9.7);
  m.camera.aspect = aspect;
  m.camera.fov = (2 * Math.atan(span / (2 * m.camera.position.z)) * 180) / Math.PI;
  m.camera.updateProjectionMatrix();
  r.render(m.scene, m.camera);
  const ctx = canvas.getContext('2d', { alpha: true });
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(buffer, 0, buffer.height - h, w, h, 0, 0, w, h);
}
export async function still(kind, value, width, height, yaw = 0) {
  const m = await model(kind, kind === 'produto' ? value : 0),
    canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(m, canvas, kind, value, yaw);
  return canvas;
}
const live = new Set();
let raf = 0,
  previousTime = 0;
function wake() {
  if (!raf && !document.hidden && live.size) raf = requestAnimationFrame(tick);
}
function tick(time) {
  raf = 0;
  if (document.hidden || !live.size) return;
  const dialog = document.querySelector('dialog[open]');
  const targets = [...live].filter(
    (s) => s.visible && s.object && (!dialog || dialog.contains(s.el))
  );
  if (!targets.length) return;
  const dt = Math.max(1, Math.min(time - previousTime, 110));
  previousTime = time;
  const reduced = document.documentElement.dataset.motion === 'off';
  let keepGoing = false;
  for (const s of targets) {
    const p = s.state;
    const moving =
      Math.abs(s.pose - p.value) + Math.abs(s.turn - p.turn) + Math.abs(s.tilt - p.tilt) > 0.001;
    const entering = !reduced && time - s.entered < 740;
    const animate =
      !reduced && (p.engaged || s.kind === 'capa' || s.kind === 'contato' || entering);
    if (!s.dirty && !moving && !animate) continue;
    if (!s.dirty && time - s.last < 1000 / 32) {
      keepGoing = true;
      continue;
    }
    const elapsed = Math.max(1, Math.min(time - s.last || dt, 260));
    s.last = time;
    const a = reduced ? 1 : 1 - Math.exp(-elapsed / 145);
    s.pose += (p.value - s.pose) * a;
    s.turn += (p.turn - s.turn) * a;
    s.tilt += (p.tilt - s.tilt) * a;
    let wave = 0,
      bob = 0;
    if (animate && !p.dragging) {
      wave = Math.sin(time * 0.00049 + s.seed) * 0.095;
      bob = Math.sin(time * 0.00062 + s.seed) * 0.024;
    }
    try {
      const entrance = entering ? Math.pow(1 - Math.max(0, time - s.entered) / 740, 3) : 0;
      const drift = reduced ? 0 : p.drift;
      draw(
        s.object,
        s.canvas,
        s.kind,
        s.pose,
        s.turn + wave + drift * 0.24 + entrance * 0.3,
        s.tilt + bob + drift * 0.095,
        1 - entrance * 0.06
      );
      s.el.dataset.render = 'webgl';
      s.dirty = false;
    } catch {
      s.el.dataset.render = 'imagem';
      s.object = null;
    }
    keepGoing ||= animate || moving;
  }
  if (keepGoing) wake();
}
document.addEventListener('visibilitychange', wake);
document.addEventListener('otica-wake', () => {
  for (const s of live) s.dirty = true;
  wake();
});
document.addEventListener('otica-gpu-lost', () => {
  for (const s of live) {
    s.object = null;
    s.el.dataset.render = 'imagem';
  }
});
export async function bind(el, kind, state) {
  const canvas = el.querySelector('canvas'),
    s = {
      el,
      kind,
      canvas,
      state,
      object: null,
      pose: state.value,
      turn: state.turn,
      tilt: state.tilt,
      seed: kind.length,
      dirty: true,
      visible: true,
      last: 0,
    };
  let alive = true,
    generation = 0;
  const resize = new ResizeObserver((entries) => {
    const { width, height } = entries[0].contentRect;
    const r = Math.min(
      devicePixelRatio,
      1.45,
      1140 / Math.max(1, width),
      830 / Math.max(1, height)
    );
    const w = Math.max(1, Math.round(width * r)),
      h = Math.max(1, Math.round(height * r));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      s.dirty = true;
      wake();
    }
  });
  resize.observe(el);
  const io = new IntersectionObserver((e) => {
    s.visible = e[0].isIntersecting;
    s.dirty = true;
    wake();
  });
  io.observe(el);
  live.add(s);
  const switchModel = async () => {
    const gen = ++generation;
    try {
      const result = await model(kind, kind === 'produto' ? state.value : 0);
      if (!alive || gen !== generation) return;
      s.object = result;
      s.entered = performance.now();
      if (kind === 'produto') s.pose = state.value;
      s.dirty = true;
      wake();
    } catch {
      if (alive && gen === generation) {
        el.dataset.render = 'imagem';
        s.object = null;
      }
    }
  };
  switchModel();
  return {
    update(variant) {
      if (variant && kind === 'produto') switchModel();
      else {
        s.dirty = true;
        wake();
      }
    },
    close() {
      alive = false;
      ++generation;
      live.delete(s);
      resize.disconnect();
      io.disconnect();
      wake();
    },
  };
}

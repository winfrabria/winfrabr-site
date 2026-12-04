import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { construirCena } from "./cenas.js";
import { prepararFontes, limparTexturas } from "./texturas.js";

export async function iniciarCena(
  host,
  config,
  { motion = true, onReady, onFailure } = {},
) {
  await prepararFontes();
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (error) {
    onFailure?.(error);
    return { dispose() {}, setMotion() {}, outroAngulo() {} };
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5, 5, 4, -4, 0.1, 70);
  camera.position.set(...config.camera);
  camera.lookAt(...config.alvo);
  const pmrem = new THREE.PMREMGenerator(renderer),
    room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.08);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.64;
  room.dispose();
  scene.add(new THREE.HemisphereLight("#fff", "#b7bdd1", 2.1));
  const key = new THREE.DirectionalLight("#fff", 3.8);
  key.position.set(-4, 8, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536);
  key.shadow.camera.left = -9;
  key.shadow.camera.right = 9;
  key.shadow.camera.top = 9;
  key.shadow.camera.bottom = -9;
  key.shadow.normalBias = 0.025;
  key.shadow.bias = -0.0002;
  key.shadow.radius = 5;
  scene.add(key);
  const fill = new THREE.DirectionalLight("#90a9ff", 2);
  fill.position.set(6, 1, -2);
  scene.add(fill);
  const root = new THREE.Group();
  scene.add(root);
  const update = construirCena[config.id](root);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = shadowCanvas.height = 128;
  const sc = shadowCanvas.getContext("2d");
  const gradient = sc.createRadialGradient(64, 64, 4, 64, 64, 62);
  gradient.addColorStop(0, "rgba(12,18,34,.25)");
  gradient.addColorStop(0.45, "rgba(12,18,34,.12)");
  gradient.addColorStop(1, "rgba(12,18,34,0)");
  sc.fillStyle = gradient;
  sc.fillRect(0, 0, 128, 128);
  const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(
      config.id === "aplicativo" ? 6 : 10,
      config.id === "notebook" ? 7 : 4.8,
    ),
    new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y =
    config.id === "notebook"
      ? -0.92
      : config.id === "sintonia"
        ? -3.34
        : config.id === "desdobrar"
          ? -4
          : -3.35;
  scene.add(floor);
  let visible = true,
    disposed = false,
    running = motion,
    raf = 0,
    last = 0,
    elapsed = 4.5,
    angle = 0,
    desired = 0,
    px = 0,
    py = 0,
    dragging = false,
    startX = 0,
    startY = 0,
    lastX = 0,
    moved = false;
  function resize() {
    const r = host.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    const ratio = r.width / r.height;
    const minimumWidths = {
      montagem: 8.5,
      notebook: 8.5,
      conexoes: 10.2,
      desdobrar: 6.2,
      aplicativo: 5.3,
      sintonia: 9.7,
    };
    const h = Math.max(config.tamanho, minimumWidths[config.id] / ratio);
    camera.left = (-h * ratio) / 2;
    camera.right = (h * ratio) / 2;
    camera.top = h / 2;
    camera.bottom = -h / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(r.width, r.height, false);
    draw();
  }
  function draw() {
    if (disposed) return;
    update(elapsed);
    root.rotation.y = angle + px * 0.1;
    root.rotation.x = py * 0.035;
    renderer.render(scene, camera);
  }
  function schedule() {
    if (
      !raf &&
      !disposed &&
      visible &&
      !document.hidden &&
      (running || Math.abs(angle - desired) > 0.001)
    )
      raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    raf = 0;
    if (disposed) return;
    const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (running) elapsed += delta;
    angle = THREE.MathUtils.damp(angle, desired, 5, delta || 0.016);
    draw();
    schedule();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
      } else {
        draw();
        schedule();
      }
    },
    { rootMargin: "80px" },
  );
  io.observe(host);
  const visibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    } else schedule();
  };
  document.addEventListener("visibilitychange", visibility);
  function down(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true;
    startX = lastX = e.clientX;
    startY = e.clientY;
    moved = false;
    host.setPointerCapture?.(e.pointerId);
  }
  function move(e) {
    const r = host.getBoundingClientRect();
    if (dragging) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 7) moved = true;
      desired = THREE.MathUtils.clamp(
        desired + (e.clientX - lastX) * 0.003,
        -0.52,
        0.52,
      );
      lastX = e.clientX;
      schedule();
    } else if (running && e.pointerType === "mouse") {
      px = THREE.MathUtils.clamp(
        (e.clientX - r.left) / r.width - 0.5,
        -0.5,
        0.5,
      );
      py = (e.clientY - r.top) / r.height - 0.5;
    }
  }
  function up(e) {
    if (dragging && !moved && e.pointerType !== "mouse") {
      desired = desired > 0.1 ? -0.22 : 0.24;
      schedule();
    }
    dragging = false;
  }
  function leave() {
    px = py = 0;
  }
  function cancel() {
    dragging = false;
  }
  host.addEventListener("pointerdown", down);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerup", up);
  host.addEventListener("pointercancel", cancel);
  host.addEventListener("pointerleave", leave);
  const contextLost = (e) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    raf = 0;
    onFailure?.(new Error("WebGL indisponível"));
  };
  renderer.domElement.addEventListener("webglcontextlost", contextLost);
  resize();
  draw();
  host.dataset.ready = "yes";
  host.dataset.renderer = "webgl";
  onReady?.();
  schedule();
  return {
    setMotion(value) {
      running = value;
      host.dataset.animating = value ? "yes" : "no";
      last = 0;
      if (!value) {
        cancelAnimationFrame(raf);
        raf = 0;
        px = py = 0;
        draw();
      } else schedule();
    },
    outroAngulo() {
      desired = desired > 0.1 ? -0.25 : 0.26;
      if (running) schedule();
      else {
        angle = desired;
        draw();
      }
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", cancel);
      host.removeEventListener("pointerleave", leave);
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) {
          for (const m of Array.isArray(o.material) ? o.material : [o.material])
            m.dispose();
        }
      });
      limparTexturas();
      shadowTexture.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

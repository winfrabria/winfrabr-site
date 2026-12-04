import { useEffect, useRef, useState } from 'react';
import small from './midia/olhar-720.webp';
import large from './midia/olhar-1440.webp';
import { makeEyeRenderer } from './olho-motor.js';

export function Olhar({ motion }) {
  const image = useRef(null),
    surface = useRef(null);
  const [source, setSource] = useState('');
  useEffect(() => {
    if (!motion || !source) return;
    const mount = surface.current,
      photo = image.current,
      area = mount.closest('section');
    let live = true,
      visible = false,
      engine = null,
      request = 0,
      timer = 0,
      stamp = 0;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    let introduced = false,
      lastInput = false;
    function frame(t) {
      request = 0;
      if (!live || !visible || document.hidden || !engine) return;
      const dt = Math.min(100, Math.max(10, t - stamp));
      stamp = t;
      const ease = 1 - Math.exp(-dt / 98);
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      engine.draw(x, y);
      if (Math.abs(x - tx) + Math.abs(y - ty) > 0.0015)
        request = requestAnimationFrame(frame);
    }
    function wake() {
      if (visible && !request && !document.hidden && engine)
        request = requestAnimationFrame(frame);
    }
    function rest() {
      clearTimeout(timer);
      tx = -0.16;
      ty = 0.015;
      wake();
    }
    function point(e) {
      if (!visible || document.hidden) return;
      lastInput = true;
      const r = mount.getBoundingClientRect();
      if (!r.width) return;
      tx =
        Math.tanh((e.clientX - (r.left + r.width * 0.5)) / (r.width * 0.46)) *
        1.02;
      ty =
        Math.tanh((e.clientY - (r.top + r.height * 0.53)) / (r.height * 0.58)) *
        0.9;
      clearTimeout(timer);
      timer = window.setTimeout(rest, e.pointerType === 'touch' ? 1450 : 3400);
      wake();
    }
    function observation() {
      if (document.hidden) {
        cancelAnimationFrame(request);
        request = 0;
      } else wake();
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !engine && live) {
        try {
          engine = makeEyeRenderer(mount, photo);
          if (engine) {
            mount.dataset.motor = engine.mode;
            engine.canvas.addEventListener(
              'webglcontextlost',
              () => {
                if (live) {
                  mount.dataset.motor = 'foto';
                  mount.replaceChildren();
                  engine = null;
                }
              },
              { once: true },
            );
          }
        } catch {
          mount.dataset.motor = 'foto';
        }
      }
      if (visible) {
        if (!introduced && !lastInput && engine) {
          introduced = true;
          timer = window.setTimeout(() => {
            tx = -0.59;
            ty = -0.07;
            wake();
            timer = window.setTimeout(rest, 950);
          }, 420);
        }
        wake();
      } else {
        clearTimeout(timer);
        cancelAnimationFrame(request);
        request = 0;
      }
    });
    io.observe(area);
    area.addEventListener('pointermove', point, { passive: true });
    area.addEventListener('pointerdown', point, { passive: true });
    area.addEventListener('pointerleave', rest);
    document.addEventListener('visibilitychange', observation);
    return () => {
      live = false;
      clearTimeout(timer);
      cancelAnimationFrame(request);
      io.disconnect();
      engine?.close();
      mount.replaceChildren();
      delete mount.dataset.motor;
      area.removeEventListener('pointermove', point);
      area.removeEventListener('pointerdown', point);
      area.removeEventListener('pointerleave', rest);
      document.removeEventListener('visibilitychange', observation);
    };
  }, [source, motion]);
  return (
    <div className="retrato">
      <img
        ref={image}
        src={large}
        srcSet={small + ' 720w, ' + large + ' 1440w'}
        sizes="(max-width: 790px) 100vw, 54vw"
        width="1440"
        height="960"
        alt="Olho humano em preto e branco com a íris azul."
        fetchPriority="high"
        onLoad={(e) => setSource(e.currentTarget.currentSrc)}
      />
      <div className="olhar-superficie" ref={surface} aria-hidden="true" />
    </div>
  );
}

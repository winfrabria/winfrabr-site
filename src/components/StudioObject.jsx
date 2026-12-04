import { useEffect, useRef } from 'react';
import { mountStudio } from '../studio/render';

const views = {
  terminal: [-0.43, 0.225],
  sites: [-0.33, 0.13],
  systems: [-0.52, 0.28],
  apps: [-0.43, 0.13],
  ai: [-0.29, 0.17],
};
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export function StudioObject({ model, motion, separated = false, turn = 0, hidden = false, label }) {
  const host = useRef(null),
    settings = useRef({ model, motion, separated, turn, hidden });
  const invalidate = useRef(null);
  useEffect(() => {
    settings.current = { model, motion, separated, turn, hidden };
    invalidate.current?.();
  }, [model, motion, separated, turn, hidden]);

  useEffect(() => {
    const element = host.current;
    const hero = settings.current.model === 'terminal';
    const section = element.closest('section');
    let renderer,
      frame = 0,
      visible = false,
      lastPaint = 0,
      elapsed = 0,
      intro = 1,
      scroll = 0;
    let shown = '',
      switchPhase = 0,
      yaw = 0,
      pitch = 0,
      apart = 0,
      tiltX = 0,
      tiltY = 0;
    let userYaw = 0,
      userPitch = 0,
      gesture = null,
      width = 1,
      height = 1;
    let restAt = 0;
    const paint = (now) => {
      frame = 0;
      const s = settings.current;
      if (!visible || document.hidden || s.hidden) {
        lastPaint = 0;
        return;
      }
      if (!renderer) {
        renderer = mountStudio(element, queue);
        renderer.resize(width, height);
        shown = s.model;
        renderer.set(shown);
        yaw = views[shown][0];
        pitch = views[shown][1];
      }
      const interval = element.dataset.renderer === 'canvas' ? 1000 / 24 : 1000 / 50;
      if (s.motion && lastPaint && now - lastPaint < interval - 0.5) {
        queue();
        return;
      }
      const dt = Math.min(0.07, lastPaint ? (now - lastPaint) / 1000 : 1 / 45);
      lastPaint = now;
      elapsed += s.motion ? dt : 0;
      intro = s.motion ? Math.max(0, intro - dt / 1.5) : 0;
      if (shown !== s.model) {
        switchPhase = s.motion ? Math.min(1, switchPhase + dt * 5.2) : 1;
        if (switchPhase >= 1) {
          shown = s.model;
          renderer.set(shown);
          userYaw = 0;
          userPitch = 0;
          if (!s.motion) switchPhase = 0;
        }
      } else switchPhase = Math.max(0, switchPhase - dt * 3.6);
      const mix = s.motion ? 1 - Math.exp(-dt * 10) : 1;
      const drift = s.motion ? clamp((restAt - now) / 1100, 0, 1) : 0;
      const idle = !gesture ? Math.sin(elapsed * 0.73) * drift : 0;
      const targetApart = s.separated
        ? 1
        : hero && s.motion
          ? Math.max(intro ** 2 * 0.78, scroll * 0.92)
          : 0;
      apart += (targetApart - apart) * mix;
      const angle = views[shown];
      const scenic = s.motion ? tiltX * 0.14 + idle * 0.063 + intro ** 2 * 0.38 : 0;
      yaw +=
        (angle[0] +
          userYaw +
          s.turn * 0.48 +
          scenic -
          (hero ? apart * 0.39 : 0) -
          switchPhase * 0.78 -
          yaw) *
        mix;
      pitch +=
        (angle[1] + userPitch + (s.motion ? tiltY * 0.078 : 0) + (hero ? apart * 0.16 : 0) - pitch) *
        mix;
      const lift = Math.sin(elapsed * 0.98) * 0.031 * drift + switchPhase * 0.18 + 0.035;
      renderer.draw({ yaw, pitch, apart, lift, zoom: (1 - apart * 0.16) * (1 - switchPhase * 0.18) });
      if (s.motion && (now < restAt || intro > 0 || shown !== s.model || switchPhase > 0.001)) queue();
      else lastPaint = 0;
    };
    function queue() {
      if (!frame && visible && !document.hidden && !settings.current.hidden)
        frame = requestAnimationFrame(paint);
    }
    function wake() {
      restAt = performance.now() + 2300;
      queue();
    }
    function measure() {
      const r = element.getBoundingClientRect();
      width = r.width;
      height = r.height;
      renderer?.resize(width, height);
      updateScroll();
      wake();
    }
    function updateScroll() {
      if (visible && hero) {
        const r = section.getBoundingClientRect();
        scroll = clamp((-r.top + 65) / Math.max(1, r.height * 0.82), 0, 1);
        wake();
      }
    }
    function start(event) {
      if (!event.isPrimary || event.button !== 0) return;
      gesture = {
        x: event.clientX,
        y: event.clientY,
        yaw: userYaw,
        pitch: userPitch,
        drag: false,
        id: event.pointerId,
      };
    }
    function move(event) {
      if (!event.isPrimary) return;
      if (gesture) {
        const dx = event.clientX - gesture.x,
          dy = event.clientY - gesture.y;
        if (!gesture.drag) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
          if (event.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)) {
            stop();
            return;
          }
          gesture.drag = true;
          element.setPointerCapture(event.pointerId);
          element.dataset.dragging = 'true';
        }
        userYaw = gesture.yaw + (dx * 5) / Math.max(210, width);
        userPitch = clamp(gesture.pitch + (dy * 2) / Math.max(230, height), -0.55, 0.65);
      } else if (event.pointerType === 'mouse') {
        const r = element.getBoundingClientRect();
        tiltX = ((event.clientX - r.left) / width - 0.5) * 2;
        tiltY = ((event.clientY - r.top) / height - 0.5) * 2;
      }
      wake();
    }
    function stop() {
      const id = gesture?.id;
      gesture = null;
      element.dataset.dragging = 'false';
      if (id !== undefined && element.hasPointerCapture(id)) element.releasePointerCapture(id);
      tiltX = 0;
      tiltY = 0;
      wake();
    }
    function leave() {
      if (!gesture?.drag) stop();
    }
    function visibility() {
      lastPaint = 0;
      wake();
    }
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    const view = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        lastPaint = 0;
        if (visible) {
          measure();
          queue();
        }
      },
      { rootMargin: '40px' },
    );
    view.observe(element);
    invalidate.current = () => {
      lastPaint = 0;
      wake();
    };
    element.addEventListener('pointerdown', start);
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerup', stop);
    element.addEventListener('pointercancel', stop);
    element.addEventListener('pointerleave', leave);
    document.addEventListener('visibilitychange', visibility);
    if (hero) window.addEventListener('scroll', updateScroll, { passive: true });
    return () => {
      invalidate.current = null;
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      renderer?.dispose();
      element.removeEventListener('pointerdown', start);
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerup', stop);
      element.removeEventListener('pointercancel', stop);
      element.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('scroll', updateScroll);
    };
  }, []);
  return <div ref={host} className="studio-object" role="img" aria-label={label} />;
}

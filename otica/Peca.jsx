import { useEffect, useRef, useState } from 'react';

const posters = import.meta.glob('./vistas/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});
const limit = (n, min, max) => Math.min(max, Math.max(min, n));
export function Peca({ tipo, valor = 0, legenda, classe = '', decorativa = false }) {
  const el = useRef(null),
    binding = useRef(null),
    drag = useRef(null),
    fallbackFrame = useRef(0);
  const s = useRef({ value: valor, turn: 0, tilt: 0, drift: 0, engaged: false, dragging: false });
  const [frame, setFrame] = useState(0);
  const posterValue =
    tipo === 'capa' ? (frame ? Math.round(valor) : Math.round(valor * 4) / 4) : valor;
  const src =
    posters[
      './vistas/' +
        tipo +
        '-' +
        posterValue +
        (frame && tipo === 'capa' ? '-r' + frame : '') +
        '.webp'
    ];
  const wake = () => binding.current?.update(false);
  useEffect(() => {
    const node = el.current;
    let active = true,
      started = false,
      visible = false,
      scheduled = 0;
    const state = s.current;
    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible || started) return;
        started = true;
        import('./atelier.js')
          .then(async (mod) => {
            if (!active) return;
            const b = await mod.bind(node, tipo, state);
            if (active) binding.current = b;
            else b.close();
          })
          .catch(() => {
            if (active) node.dataset.render = 'imagem';
          });
      },
      { rootMargin: '120px' }
    );
    obs.observe(node);
    function updateScroll() {
      scheduled = 0;
      if (!visible) return;
      const rect = node.getBoundingClientRect();
      state.drift = limit(
        (innerHeight * 0.42 - (rect.top + rect.height / 2)) / Math.max(innerHeight, rect.height),
        -1,
        1
      );
      wake();
    }
    function onScroll() {
      if (!scheduled && visible) scheduled = requestAnimationFrame(updateScroll);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      active = false;
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(scheduled);
      binding.current?.close();
      binding.current = null;
    };
  }, [tipo]);
  useEffect(() => {
    s.current.value = valor;
    binding.current?.update(true);
  }, [valor]);
  function rotate(turn, tilt = 0) {
    const st = s.current;
    st.turn = turn;
    st.tilt = limit(tilt, -0.61, 0.61);
    if (el.current.dataset.render !== 'webgl') {
      if (tipo === 'capa') {
        const snapped = limit(Math.round(turn / 0.6), -2, 2);
        if (snapped !== fallbackFrame.current) {
          fallbackFrame.current = snapped;
          setFrame(snapped);
        }
      }
      el.current.style.setProperty('--inclina', limit(turn * 12, -18, 18) + 'deg');
      el.current.style.setProperty('--sobe', limit(tilt * 16, -9, 9) + 'deg');
    }
    wake();
  }
  function start(e) {
    if (decorativa || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, turn: s.current.turn, tilt: s.current.tilt };
    s.current.dragging = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.drag = 'true';
  }
  function move(e) {
    if (decorativa) return;
    const st = s.current;
    if (drag.current) {
      const d = drag.current;
      rotate(d.turn + (e.clientX - d.x) * 0.009, d.tilt + (e.clientY - d.y) * 0.0036);
      return;
    }
    if (e.pointerType === 'mouse') {
      const r = el.current.getBoundingClientRect();
      st.engaged = true;
      st.tilt = ((e.clientY - r.top) / r.height - 0.5) * 0.16;
      wake();
    }
  }
  function end(e) {
    drag.current = null;
    s.current.dragging = false;
    e.currentTarget.dataset.drag = 'false';
    wake();
  }
  function key(e) {
    if (!['ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)) return;
    e.preventDefault();
    rotate(e.key === 'Home' ? 0 : s.current.turn + (e.key === 'ArrowLeft' ? -0.34 : 0.34));
  }
  const a11y = decorativa
    ? { 'aria-hidden': true }
    : {
        role: 'group',
        'aria-label': legenda + '. Arraste para girar ou use as setas. Início restaura a posição.',
        tabIndex: 0,
      };
  return (
    <div
      ref={el}
      className={'peca ' + classe}
      data-piece={tipo}
      {...a11y}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onLostPointerCapture={end}
      onPointerLeave={() => {
        s.current.engaged = false;
        if (!drag.current) s.current.tilt = 0;
        wake();
      }}
      onKeyDown={decorativa ? undefined : key}
    >
      {src && (
        <img
          className="peca-foto"
          src={src}
          alt=""
          loading={tipo === 'capa' ? 'eager' : 'lazy'}
          fetchPriority={tipo === 'capa' ? 'high' : 'auto'}
          draggable="false"
        />
      )}
      <canvas aria-hidden="true" />
    </div>
  );
}

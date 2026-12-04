import { useEffect, useRef } from 'react';
import { ArrowUpRightIcon } from './Icons';

export function GestureShowcase({ onContact, motion }) {
  const gesture = useRef(null);

  useEffect(() => {
    const el = gesture.current;
    if (!motion || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const host = el.closest('section');
    let frame = 0;
    function reset() {
      cancelAnimationFrame(frame);
      el.style.removeProperty('--gesture-x');
      el.style.removeProperty('--gesture-y');
    }
    function move(event) {
      if (event.pointerType !== 'mouse') return;
      const box = host.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--gesture-x', (x * 9).toFixed(1) + 'px');
        el.style.setProperty('--gesture-y', (y * 5).toFixed(1) + 'px');
      });
    }
    host.addEventListener('pointermove', move, { passive: true });
    host.addEventListener('pointerleave', reset);
    return () => {
      reset();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', reset);
    };
  }, [motion]);

  return <div className="hand-scene">
    <div className="hand-depth" ref={gesture}>
      <img className="hand-photo" src="/assets/hand-800.webp" alt="" width="1199" height="1312" fetchPriority="high" draggable="false"
        srcSet="/assets/hand-480.webp 480w, /assets/hand-800.webp 800w, /assets/hand-1200.webp 1199w"
        sizes="(max-width: 679px) 90vw, (max-width: 999px) 53vw, 47vw" />
      <div className="hand-selection">
        <span className="hand-annotation" aria-hidden="true">Pensado para você</span>
        <i className="handle tl" /><i className="handle tr" /><i className="handle bl" /><i className="handle br" />
        <div className="hand-interface"><span>Seu projeto</span>
          <button type="button" onClick={onContact} aria-haspopup="dialog">Abrir briefing <ArrowUpRightIcon size={15} /></button>
        </div>
      </div>
    </div>
  </div>;
}

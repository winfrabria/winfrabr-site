import { useEffect, useRef } from 'react';

const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M5 19 19 5M7 5h12v12',
  down: 'M12 3v17m-6-6 6 6 6-6',
  close: 'm5 5 14 14M19 5 5 19',
  plus: 'M4 12h16m-8-8v16',
  menos: 'M4 12h16',
  menu: 'M3 8h18M3 16h18',
  play: 'm8 5 10 7-10 7Z',
  pause: 'M8 5v14m8-14v14',
  rotate: 'M3 10c1-4 5-6 10-6 5 0 9 3 9 7s-4 7-9 7H8m2-3-3 3 3 3M2 5l1 5 5-1',
  check: 'm4 13 5 5L20 6',
  back: 'M20 12H4m6 6-6-6 6-6',
  copy: 'M8 8h12v13H8zM16 5V2H4v15h2',
  phone: 'M6 3 3 6c.7 7.7 7.3 14.3 15 15l3-3-4-4-3 2a16 16 0 0 1-6-6l2-3Z',
};
export function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Mark() {
  return (
    <span className="marca">
      <img alt="WinfraBR" src="/assets/winfra-logo.webp" width="1600" height="465" />
    </span>
  );
}
export function Eyebrow({ children }) {
  return (
    <p className="sobretitulo">
      <i aria-hidden="true" />
      {children}
    </p>
  );
}
export function Modal({ children, titleId, onClose, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const modal = ref.current;
    const trigger = document.activeElement;
    const previous = document.documentElement.style.overflow;
    if (!modal.open) modal.showModal();
    document.documentElement.style.overflow = 'hidden';
    document.dispatchEvent(new Event('otica-wake'));
    return () => {
      if (modal.open) modal.close();
      document.documentElement.style.overflow = previous;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      document.dispatchEvent(new Event('otica-wake'));
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={'janela ' + className}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="janela-interna">{children}</div>
    </dialog>
  );
}

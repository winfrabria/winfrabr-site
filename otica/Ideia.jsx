import { useEffect, useRef, useState } from 'react';

// Os cortes seguem os espaços entre as cinco letras da arte original do contato.
const recortes = [
  [0, 0],
  [16.7, 16.7],
  [39.2, 39.2],
  [60.6, 57.6],
  [72.7, 67.3],
  [100, 100],
];
export function Ideia({ motion }) {
  const palco = useRef(null),
    imagem = useRef(null);
  const [pronta, setPronta] = useState(false);
  useEffect(() => {
    if (imagem.current?.complete && imagem.current.naturalWidth)
      setPronta(true);
  }, []);
  useEffect(() => {
    if (!motion) return;
    const el = palco.current;
    let visivel = false;
    function sincronizar() {
      el.dataset.running = String(
        visivel && !document.hidden && !document.querySelector('dialog[open]'),
      );
    }
    const obs = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      sincronizar();
    });
    obs.observe(el);
    document.addEventListener('visibilitychange', sincronizar);
    document.addEventListener('otica-wake', sincronizar);
    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', sincronizar);
      document.removeEventListener('otica-wake', sincronizar);
      delete el.dataset.running;
    };
  }, [motion]);
  const camadas = motion && pronta;
  return (
    <div className="ideia-palco" ref={palco} data-camadas={camadas}>
      <div className="palavra-ideia">
        <img
          ref={imagem}
          src="/assets/contact-idea.webp"
          width="2172"
          height="724"
          loading="lazy"
          decoding="async"
          onLoad={() => setPronta(true)}
          alt="IDEIA em letras esculpidas, com o segundo I em azul."
        />
        {camadas &&
          recortes.slice(0, -1).map(([a, b], i) => {
            const [c, d] = recortes[i + 1];
            return (
              <span
                key={i}
                className="glifo-ideia"
                aria-hidden="true"
                style={{
                  clipPath:
                    'polygon(' +
                    a +
                    '% 0,' +
                    c +
                    '% 0,' +
                    d +
                    '% 100%,' +
                    b +
                    '% 100%)',
                  transformOrigin: (a + c) / 2 + '% 79%',
                  animationDelay: (i - recortes.length + 1) * 0.7 + 's',
                  '--giro-letra': (i === 3 ? -3.2 : i % 2 ? 1.2 : -1.1) + 'deg',
                  '--elevacao': i === 3 ? '5.6%' : '3.7%',
                }}
              />
            );
          })}
      </div>
    </div>
  );
}

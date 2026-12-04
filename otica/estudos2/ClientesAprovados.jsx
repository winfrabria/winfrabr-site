import { useEffect, useRef } from "react";
import { CLIENTS } from "../../src/content.js";
export function usePresenca(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.visible = entry.isIntersecting ? "yes" : "no";
      },
      { rootMargin: "50px" },
    );
    const sync = () => {
      el.dataset.hidden = document.hidden ? "yes" : "no";
    };
    io.observe(el);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref]);
}
// Mesma composição, conteúdo, arquivos e medidas da opção aprovada Em construção.
export function ClientesAprovados() {
  const ref = useRef(null);
  usePresenca(ref);
  return (
    <div className="nt-nova-direcao">
      <section
        id="clientes"
        className="nt-clientes nt-clientes-azul"
        ref={ref}
        aria-labelledby="nt-clientes-titulo"
      >
        <div className="nt-client-heading">
          <span className="nt-kicker">EM BOA COMPANHIA</span>
          <h2 id="nt-clientes-titulo">A confiança tem nome.</h2>
          <p>Empresas que já escolheram a WinfraBR.</p>
        </div>
        <div
          className="nt-client-river"
          tabIndex={0}
          role="region"
          aria-label="Logos dos clientes. Role horizontalmente para explorar."
        >
          <div className="nt-client-river-track">
            {[0, 1, 2].map((copy) => (
              <div
                className="nt-logo-set"
                key={copy}
                aria-hidden={copy > 0 ? true : undefined}
              >
                {CLIENTS.map((c) => (
                  <div key={c.id} className="nt-client-cell">
                    <img
                      className={"nt-logo nt-logo-" + c.id}
                      src={c.logo}
                      width={c.width}
                      height={c.height}
                      alt={c.name}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

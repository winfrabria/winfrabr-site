import { useEffect } from "react";

import clique from "./ui-click.wav";

// Mesma amostra e velocidade do clique de abertura do portfólio.
let contexto;
let amostra;
const velocidade = 0.78;
const carregar = () =>
  fetch(clique).then((r) => {
    if (!r.ok) throw new Error("Áudio indisponível");
    return r.arrayBuffer();
  });
export async function tocarTecla() {
  try {
    contexto ??= new AudioContext();
    if (contexto.state === "suspended") await contexto.resume();
    amostra ??= carregar().then((bytes) => contexto.decodeAudioData(bytes));
    const som = contexto.createBufferSource();
    som.buffer = await amostra;
    som.playbackRate.value = velocidade;
    som.connect(contexto.destination);
    som.onended = () => som.disconnect();
    som.start();
  } catch {
    amostra = undefined;
    const som = new Audio(clique);
    som.preservesPitch = false;
    som.playbackRate = velocidade;
    som.play().catch(() => {});
  }
}

export function useRelevo(motion) {
  useEffect(() => {
    if (!motion) return;
    const objetos = Array.from(
      document.querySelectorAll(".teclado, .estacao, .tecla-ideia"),
    );
    let frame;
    const limite = (n) => Math.max(0, Math.min(1, n));
    function rolar() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const h = window.innerHeight;
        const alvos = document.querySelectorAll(
          ".abertura, .sobre-estudio, .grupo-faq",
        );
        // Ler antes de escrever evita recalcular o layout a cada componente.
        const medidas = Array.from(alvos, (el) => [
          el,
          el.getBoundingClientRect(),
        ]);
        for (const [el, r] of medidas) {
          const inicio = el.classList.contains("abertura");
          const entrada = 0.42;
          const valor = inicio
            ? limite((80 - r.top) / Math.max(260, r.height * 0.62))
            : limite((r.top - h * entrada) / (h * (0.98 - entrada)));
          const progresso = valor.toFixed(3);
          if (el.style.getPropertyValue("--entrada") !== progresso)
            el.style.setProperty("--entrada", progresso);
        }
      });
    }
    const resize = new ResizeObserver(rolar);
    resize.observe(document.querySelector("#conteudo"));
    function mover(e) {
      if (e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty(
        "--rx",
        (3 - (6 * (e.clientY - r.top)) / r.height).toFixed(2) + "deg",
      );
      e.currentTarget.style.setProperty(
        "--ry",
        ((8 * (e.clientX - r.left)) / r.width - 4).toFixed(2) + "deg",
      );
    }
    function limpar(e) {
      e.currentTarget.style.removeProperty("--rx");
      e.currentTarget.style.removeProperty("--ry");
    }
    objetos.forEach((el) => {
      el.addEventListener("pointermove", mover);
      el.addEventListener("pointerleave", limpar);
    });
    rolar();
    window.addEventListener("scroll", rolar, { passive: true });
    window.addEventListener("resize", rolar);
    return () => {
      window.removeEventListener("scroll", rolar);
      window.removeEventListener("resize", rolar);
      resize.disconnect();
      cancelAnimationFrame(frame);
      objetos.forEach((el) => {
        el.removeEventListener("pointermove", mover);
        el.removeEventListener("pointerleave", limpar);
      });
    };
  }, [motion]);
}

import { useEffect, useRef, useState } from "react";

export const limite = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const misturar = (a, b, t) => a + (b - a) * t;
export const trecho = (p, inicio, fim) => limite((p - inicio) / (fim - inicio));
export const suave = (t) => t * t * (3 - 2 * t);
export const saida = (t) => 1 - Math.pow(1 - t, 3);

// Decisão do proprietário (05/12/2026): toda visita começa com as animações ativas,
// mesmo com movimento reduzido no sistema. O botão do rodapé pausa só a página aberta;
// nada é lido nem salvo no navegador. ?movimento=off continua servindo para testes.
export function useMovimento() {
  const [ativo, setAtivo] = useState(() => new URLSearchParams(location.search).get("movimento") !== "off");
  useEffect(() => {
    document.documentElement.dataset.motion = ativo ? "on" : "off";
  }, [ativo]);
  const alternar = () => setAtivo((a) => !a);
  return { ativo, alternar, reduzidoPeloSistema: false };
}

// Um único laço por elemento, que dorme quando a posição para de mudar ou sai da tela.
export function useRolagem(ref, medir, desenhar, ligado) {
  const funcoes = useRef({ medir, desenhar });
  funcoes.current = { medir, desenhar };
  useEffect(() => {
    if (!ligado) return;
    let quadro = null;
    let atual = null;
    let visivel = true;
    function passo() {
      quadro = null;
      if (!ref.current) return;
      const alvo = funcoes.current.medir(ref.current.getBoundingClientRect(), innerHeight);
      atual = atual === null || Math.abs(alvo - atual) > 0.6 ? alvo : atual + (alvo - atual) * 0.2;
      if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
      funcoes.current.desenhar(atual);
      if (atual !== alvo && visivel) quadro = requestAnimationFrame(passo);
    }
    const pedir = () => {
      if (quadro === null && visivel) quadro = requestAnimationFrame(passo);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visivel = e.isIntersecting;
        if (visivel) pedir();
      },
      { rootMargin: "120px" },
    );
    io.observe(ref.current);
    const ro = new ResizeObserver(pedir);
    ro.observe(ref.current);
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    passo();
    return () => {
      cancelAnimationFrame(quadro);
      io.disconnect();
      ro.disconnect();
      removeEventListener("scroll", pedir);
      removeEventListener("resize", pedir);
    };
  }, [ref, ligado]);
}

export function useEntrou(ref, margem = "0px 0px -18% 0px") {
  const [entrou, setEntrou] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setEntrou(true);
          io.disconnect();
        }
      },
      { rootMargin: margem },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, margem]);
  return entrou;
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { Icon } from "./base/interface.jsx";
import { tocarTecla } from "./base/selecionada/interacao.js";
import base from "./base/selecionada/base.webp";
import teclaBranca from "./base/selecionada/tecla.webp";
import teclaAzul from "./midia/tecla-azul.webp";
import enter from "./base/selecionada/enter.webp";
import { CAPA, SERVICOS, linkWhatsapp, montarMensagem, servicoPorId } from "./textos.js";
import { limite, useRolagem } from "./movimento.js";

const teclas = [...SERVICOS, { id: "enter", nome: "Iniciar projeto", desenho: "M28 6v14H4m8-8-8 8 8 8" }];

// O texto completo fica no leitor de tela; as letras visíveis são reveladas uma a uma.
function Digitado({ linhas, motion, atraso }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const letras = [...ref.current.querySelectorAll("i")];
    if (!motion) {
      letras.forEach((l) => (l.dataset.v = "1"));
      return;
    }
    letras.forEach((l) => delete l.dataset.v);
    let quadro;
    let feitas = 0;
    const inicio = performance.now() + atraso;
    function passo(agora) {
      const ate = limite(Math.floor((agora - inicio) / 27), 0, letras.length);
      for (; feitas < ate; feitas++) letras[feitas].dataset.v = "1";
      letras.forEach((l, i) => l.toggleAttribute("data-cursor", i === feitas - 1));
      if (feitas < letras.length) quadro = requestAnimationFrame(passo);
    }
    quadro = requestAnimationFrame(passo);
    const fim = setTimeout(() => letras.forEach((l) => l.removeAttribute("data-cursor")), atraso + letras.length * 27 + 1900);
    return () => {
      cancelAnimationFrame(quadro);
      clearTimeout(fim);
    };
  }, [linhas, motion, atraso]);
  return (
    <span ref={ref} aria-hidden="true" className="digitado">
      {linhas.map((linha, i) => {
        const Linha = i === 2 ? "em" : "span";
        return (
          <Linha key={i}>
            {[...linha].map((c, j) => (
              <i key={j}>{c}</i>
            ))}
          </Linha>
        );
      })}
    </span>
  );
}

function Cabo({ pulso }) {
  const d = "M380 198 C282 43 431 10 562 74 S718 136 812 77 S976 82 1110 84 H2400";
  return (
    <svg className="cabo" viewBox="0 0 800 740" aria-hidden="true">
      <g fill="none">
        <path d={d} stroke="#181940" strokeWidth="24" opacity=".13" transform="translate(4 16)" />
        <path d={d} stroke="#0a228f" strokeWidth="22" />
        <path d={d} stroke="#123ad2" strokeWidth="20" transform="translate(0 -1)" />
        <path d={d} stroke="#2953f8" strokeWidth="16" transform="translate(0 -3)" />
        <path d={d} stroke="#6f92ff" strokeWidth="5" opacity=".75" transform="translate(0 -6)" />
        <path d={d} stroke="#9ec3ff" strokeWidth="19" opacity=".2" strokeDasharray="1 2" />
        {pulso > 0 && <path key={pulso} className="pulso" d={d} pathLength="100" stroke="#fff" strokeWidth="11" strokeLinecap="round" />}
        <path d="m381 199-16-29" stroke="#0b2894" strokeWidth="33" />
        <path d="m381 199-16-29" stroke="#204dfc" strokeWidth="34" strokeDasharray="4 2" />
      </g>
    </svg>
  );
}

export function Capa({ servico, setServico, motion, reduzido, ligarMovimento }) {
  const secao = useRef(null);
  const teclado = useRef(null);
  const [pulso, setPulso] = useState(0);
  const [tocadas, setTocadas] = useState(0);
  const [baixa, setBaixa] = useState(null);
  const s = servicoPorId(servico);

  useRolagem(
    secao,
    (r) => limite((80 - r.top) / Math.max(260, r.height * 0.75)),
    (p) => teclado.current?.style.setProperty("--entrada", p.toFixed(3)),
    motion,
  );

  function apertar(id) {
    tocarTecla();
    setBaixa(id);
    setTimeout(() => setBaixa(null), 150);
    setPulso((n) => n + 1);
    if (id === "enter") {
      document.getElementById("contato").scrollIntoView({ block: "start", behavior: "instant" });
      document.getElementById("titulo-contato").focus({ preventScroll: true });
      return;
    }
    // Apertar a tecla já escolhida digita o título de novo, em vez de desmarcar.
    setTocadas((n) => n + 1);
    setServico(id);
  }
  const acao = useRef(apertar);
  acao.current = apertar;

  // Com mouse, a tecla responde ao apertar, como um teclado de verdade. Esperar o "click"
  // falhava: a tecla desce e o teclado inclina, e o botão saía de baixo do cursor antes de soltar.
  const ultimoToque = useRef({ tipo: "", quando: 0 });
  function pressionar(e, id) {
    ultimoToque.current = { tipo: e.pointerType, quando: performance.now() };
    if (e.pointerType === "touch" || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.focus({ preventScroll: true });
    apertar(id);
  }
  function clicar(e, id) {
    const { tipo, quando } = ultimoToque.current;
    // O click que vem depois do apertar do mouse já foi atendido.
    if (e.detail > 0 && tipo && tipo !== "touch" && performance.now() - quando < 2000) return;
    apertar(id);
  }

  // O teclado de verdade também funciona: 1 a 6 enquanto a capa está na tela.
  useEffect(() => {
    function tecla(e) {
      if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      const i = Number(e.key) - 1;
      if (!SERVICOS[i]) return;
      const r = secao.current.getBoundingClientRect();
      if (r.bottom < innerHeight * 0.45) return;
      acao.current(SERVICOS[i].id);
    }
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, []);

  function inclinar(e) {
    if (!motion || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", (3 - (6 * (e.clientY - r.top)) / r.height).toFixed(2) + "deg");
    e.currentTarget.style.setProperty("--ry", ((8 * (e.clientX - r.left)) / r.width - 4).toFixed(2) + "deg");
  }
  function soltar(e) {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  }

  const linhas = s ? s.capa : CAPA.titulo;
  return (
    <section className="abertura" id="inicio" ref={secao} aria-labelledby="titulo-inicio">
      <div className="limite">
        <div className="oferta">
          <p className="rotulo">{s ? s.nome : "Software e inteligência artificial"}</p>
          <h1 id="titulo-inicio">
            <span className="sr">{CAPA.titulo.join(" ")}</span>
            <Digitado key={tocadas} linhas={linhas} motion={motion} atraso={tocadas ? 60 : 350} />
          </h1>
          <p className="sr" aria-live="polite">
            {s ? s.capa.join(" ") : ""}
          </p>
          <p className="proposta" key={servico || "inicio"}>
            {s ? s.resumo : CAPA.texto}
          </p>
          <div className="atalhos">
            <a
              className="botao azul"
              href={linkWhatsapp(montarMensagem({ servico, tarefa: "", nome: "" }))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsappLogoIcon size={22} aria-hidden="true" />
              Falar no WhatsApp
            </a>
            <a href={s ? "#" + s.ancora : "#solucoes"}>
              {s ? "Ver um exemplo" : "Ver exemplos"} <Icon name="down" size={18} />
            </a>
          </div>
          {reduzido && (
            <button className="ligar-movimento" onClick={ligarMovimento}>
              <Icon name="play" size={15} /> Seu sistema pede menos movimento. Ativar animações
            </button>
          )}
        </div>
        <div
          className="teclado"
          ref={teclado}
          role="group"
          aria-label="Escolha um serviço"
          data-escolhida={!!s}
          onPointerMove={inclinar}
          onPointerLeave={soltar}
        >
          <Cabo pulso={motion ? pulso : 0} />
          <div className="dica-teclado" aria-hidden="true" data-some={tocadas > 0}>
            Aperte uma tecla
            <svg viewBox="0 0 66 54" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 3Q50 1 57 49m-10-9 10 9 5-13" />
            </svg>
          </div>
          <img className="chassi" src={base} width="720" height="608" alt="" fetchPriority="high" />
          {teclas.map(({ id, nome, tecla, desenho }, i) => {
            const iniciar = id === "enter";
            const x = iniciar ? 0 : ((i % 3) - 1) * 172;
            const y = iniciar ? 154 : i < 3 ? -141 : 14;
            const ativa = id === servico;
            return (
              <div
                key={id}
                data-servico={id}
                data-ativa={ativa}
                data-baixa={baixa === id}
                className={iniciar ? "tecla enter" : "tecla"}
                style={{
                  "--lateral": iniciar ? 0 : (i % 3) - 1,
                  "--fileira": iniciar ? 1 : i < 3 ? -1 : 0,
                  left: (400 + 0.916 * x + 0.4 * y) / 8 + "%",
                  top: (380 - 0.3 * x + 0.687 * y - 44) / 7.4 + "%",
                }}
              >
                <img src={iniciar ? enter : teclaBranca} alt="" draggable="false" />
                {!iniciar && <img className="face-azul" src={teclaAzul} alt="" draggable="false" />}
                <button onPointerDown={(e) => pressionar(e, id)} onClick={(e) => clicar(e, id)} aria-pressed={iniciar ? undefined : ativa} aria-label={nome}>
                  <svg viewBox="0 0 32 32" stroke="currentColor" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={desenho} />
                  </svg>
                  {tecla || nome}
                  {!iniciar && <small aria-hidden="true">{i + 1}</small>}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

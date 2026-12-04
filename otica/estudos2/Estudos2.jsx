import { useEffect, useRef, useState } from "react";
import Site from "../Site.jsx";
import { Tela, Seta } from "../estudos/Telas.jsx";
import { solucoes } from "../estudos/conceitos.js";
import { direcoes, linkDirecao } from "./direcoes.js";
import { ClientesAprovados, usePresenca } from "./ClientesAprovados.jsx";
import { BrowserIcon } from "@phosphor-icons/react/dist/csr/Browser";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/csr/SquaresFour";
import { DeviceMobileIcon } from "@phosphor-icons/react/dist/csr/DeviceMobile";
import { FlowArrowIcon } from "@phosphor-icons/react/dist/csr/FlowArrow";
import "./base.css";
import "./estilos/comum.css";
const icons = [BrowserIcon, SquaresFourIcon, DeviceMobileIcon, FlowArrowIcon];
const pedidos = [
  "Quero apresentar minha marca.",
  "Tenho uma ideia de software.",
  "Quero criar um aplicativo.",
  "Quero conectar e automatizar.",
];
const parametros = new URLSearchParams(location.search);
const selecionada =
  direcoes.find((d) => d.id === parametros.get("direcao")) || direcoes[0];
const estilos = import.meta.glob(["./estilos/*.css", "!./estilos/comum.css"]);
export async function prepararEstilo() {
  await estilos[`./estilos/${selecionada.id}.css`]();
}
function Acoes({ openBrief, need }) {
  return (
    <div className="nv-actions">
      <button onClick={() => openBrief(need)}>
        Vamos criar juntos <Seta size={19} />
      </button>
      <a href="#solucoes">
        Conheça as possibilidades <span>↓</span>
      </a>
    </div>
  );
}
function Mini({ tipo = "sites" }) {
  return (
    <div className={"nv-mini nv-mini-" + tipo}>
      <Tela tipo={tipo} />
    </div>
  );
}
function Wireframe() {
  return (
    <div className="nv-wire">
      <div>
        <b>Seu site</b>
        <span>Sobre &nbsp; Projetos &nbsp; Contato</span>
      </div>
      <section>
        <span>Uma ideia sua.</span>
        <strong>
          Uma experiência
          <br />
          que ganha forma.
        </strong>
        <i>Comece por aqui ↗</i>
      </section>
      <footer>
        <i />
        <i />
        <i />
      </footer>
    </div>
  );
}
function Cena({ tipo, active, setActive, reveal, motion }) {
  const ref = useRef(null);
  usePresenca(ref);
  useEffect(() => {
    const el = ref.current;
    const io = new ResizeObserver(([e]) =>
      el.style.setProperty("--scale", Math.min(e.contentRect.width / 720, 1.3)),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const decorativo = !["modulos", "arquivo"].includes(tipo);
  return (
    <div
      ref={ref}
      className={"nv-scene nv-scene-" + tipo}
      data-motion={motion ? "on" : "off"}
    >
      <div className="nv-stage" aria-hidden={decorativo ? true : undefined}>
        {tipo === "revelar" && (
          <div className="nv-reveal-object">
            <div className="nv-reveal-base">
              <Wireframe />
            </div>
            <div
              className="nv-reveal-finish"
              style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}
            >
              <Mini />
            </div>
            <span className="nv-reveal-rule" style={{ left: reveal + "%" }}>
              <i>↔</i>
            </span>
            <div className="nv-layer-note">DA ESTRUTURA À EXPERIÊNCIA</div>
          </div>
        )}
        {tipo === "dupla" && (
          <div className="nv-duo">
            <div className="nv-laptop">
              <div className="nv-laptop-screen">
                <Mini tipo="systems" />
              </div>
              <div className="nv-laptop-base">
                <div className="nv-keyboard">
                  {Array.from({ length: 36 }, (_, i) => (
                    <i key={i} />
                  ))}
                </div>
                <i className="nv-trackpad" />
              </div>
            </div>
            <div className="nv-duo-phone">
              <Mini tipo="apps" />
            </div>
          </div>
        )}
        {tipo === "conversa" && (
          <div className="nv-conversation">
            <div className="nv-bubble nv-bubble-back">
              <span>W /</span> Vamos construir juntos.
            </div>
            <div className="nv-bubble nv-bubble-front">
              <span>VOCÊ</span>
              <strong key={active}>{pedidos[active]}</strong>
              <i className="nv-typing">
                <b />
                <b />
                <b />
              </i>
            </div>
            <div className="nv-conversation-note">
              IDEIA → DESIGN → DESENVOLVIMENTO
            </div>
          </div>
        )}
        {tipo === "modulos" && (
          <div className="nv-module-board">
            {solucoes.map((s, i) => {
              const Icon = icons[i];
              return (
                <button
                  className={"nv-module " + (active === i ? "nv-selected" : "")}
                  key={s.id}
                  onClick={() => setActive(i)}
                  aria-label={"Destacar " + s.curto}
                  aria-pressed={active === i}
                >
                  <span>0{i + 1}</span>
                  <Icon weight="light" />
                  <strong>{s.curto}</strong>
                  <span className="nv-module-edge" />
                </button>
              );
            })}
          </div>
        )}
        {tipo === "arquivo" && (
          <div className="nv-folders">
            {solucoes.map((s, i) => {
              const Icon = icons[i];
              return (
                <button
                  className={"nv-folder " + (i === active ? "nv-selected" : "")}
                  style={{ "--i": i }}
                  onClick={() => setActive(i)}
                  aria-label={"Abrir pasta de " + s.curto}
                  aria-pressed={active === i}
                  key={s.id}
                >
                  <span className="nv-folder-tab">
                    0{i + 1} / {s.curto}
                  </span>
                  <span className="nv-folder-cover">
                    <Icon weight="light" />
                    <strong>{s.curto}</strong>
                    <small>Uma possibilidade da sua próxima ideia.</small>
                    <Seta />
                  </span>
                </button>
              );
            })}
          </div>
        )}
        {tipo === "cubo" && (
          <div className="nv-cube-space">
            <div className="nv-cube" style={{ "--turn": active * -90 + "deg" }}>
              {solucoes.map((s, i) => (
                <div className={"nv-cube-face nv-face-" + i} key={s.id}>
                  <div>
                    <span>0{i + 1} / WINFRABR</span>
                    <strong>{s.curto}</strong>
                  </div>
                  <Mini tipo={s.id} />
                </div>
              ))}
            </div>
            <div className="nv-cube-shadow" />
          </div>
        )}
      </div>
    </div>
  );
}
function Capa({ tipo, motion, openBrief }) {
  const [active, setActive] = useState(0),
    [reveal, setReveal] = useState(62);
  const titulo = {
    revelar: (
      <>
        Do primeiro traço.
        <br />
        <em>À próxima experiência.</em>
      </>
    ),
    dupla: (
      <>
        O seu negócio.
        <br />
        Em cada <em>tela.</em>
      </>
    ),
    conversa: (
      <>
        Tudo começa
        <br />
        com uma <em>conversa.</em>
      </>
    ),
    modulos: (
      <>
        Cada negócio
        <br />
        tem o seu <em>encaixe.</em>
      </>
    ),
    arquivo: (
      <>
        Abra espaço
        <br />
        para o seu
        <br />
        <em>próximo capítulo.</em>
      </>
    ),
    cubo: (
      <>
        Uma ideia.
        <br />
        <em>Outras possibilidades.</em>
      </>
    ),
  }[tipo];
  const textos = {
    revelar:
      "Criamos sites, software e aplicativos que começam na sua ideia e fazem parte da vida de quem usa.",
    dupla:
      "Sites com presença. Software com propósito. Aplicativos e IA conectados ao seu negócio.",
    conversa:
      "Você não precisa chegar com tudo pronto. A gente transforma sua necessidade em sites, software, aplicativos e IA.",
    modulos:
      "Sites, software, aplicativos e automações. Construímos as peças que fazem sentido para o seu projeto.",
    arquivo:
      "Um novo site, seu próprio software, um aplicativo ou uma automação. O próximo projeto pode começar aqui.",
    cubo: "A mesma atenção em cada formato. Design e desenvolvimento para o que a sua empresa precisa criar.",
  };
  return (
    <section className={"nv-hero nv-" + tipo} aria-labelledby="nv-title">
      <div className="nv-hero-copy">
        <span className="nv-eyebrow">WINFRABR / DESIGN & DESENVOLVIMENTO</span>
        <h1 id="nv-title">{titulo}</h1>
        <p>{textos[tipo]}</p>
        <Acoes openBrief={openBrief} />
      </div>
      <div className="nv-hero-art">
        <Cena
          tipo={tipo}
          active={active}
          setActive={setActive}
          reveal={reveal}
          motion={motion}
        />
        {tipo === "revelar" ? (
          <label className="nv-reveal-control">
            <span>Estrutura</span>
            <input
              type="range"
              min="0"
              max="100"
              value={reveal}
              onChange={(e) => setReveal(+e.target.value)}
              aria-label="Revelar a interface final"
            />
            <span>Experiência</span>
          </label>
        ) : tipo === "dupla" ? (
          <p className="nv-scene-caption">
            Experiências para computador e celular.
          </p>
        ) : (
          <div
            className="nv-scene-controls"
            role="group"
            aria-label="Explorar formatos"
          >
            {solucoes.map((s, i) => (
              <button
                key={s.id}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                {s.curto}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="nv-hero-bottom">
        <span>Sites. Software. Aplicativos. IA.</span>
        <a href="#solucoes">
          Explore o que podemos criar <span>↓</span>
        </a>
      </div>
    </section>
  );
}
function Exemplo({ s, motion }) {
  return (
    <div className={"nv-example nt-demo nt-demo-" + s.id}>
      <Tela tipo={s.id} interativo animado={motion} />
      <span className="nv-example-label">{s.exemplo}</span>
    </div>
  );
}
function Detalhe({ s, motion, openBrief }) {
  return (
    <div className="nv-detail">
      <div className="nv-detail-copy">
        <span className="nv-eyebrow">{s.curto}</span>
        <h3>{s.nome}</h3>
        <p>{s.detalhe}</p>
        <button className="nv-text-cta" onClick={() => openBrief(s.id)}>
          {s.acao}
          <Seta />
        </button>
      </div>
      <Exemplo s={s} motion={motion} />
    </div>
  );
}
function Solucoes({ tipo, motion, openBrief }) {
  const [active, setActive] = useState(
    { revelar: 0, dupla: 1, conversa: 2, modulos: 3, arquivo: 0, cubo: 1 }[
      tipo
    ],
  );
  const ref = useRef(null);
  usePresenca(ref);
  const s = solucoes[active];
  function teclado(e) {
    let next;
    if (e.key === "ArrowRight" || e.key === "ArrowDown")
      next = (active + 1) % 4;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (active + 3) % 4;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 3;
    else return;
    e.preventDefault();
    setActive(next);
    ref.current.querySelectorAll("[role=tab]")[next]?.focus();
  }
  const headings = {
    revelar: (
      <>
        O que a gente
        <br />
        <em>tira do papel.</em>
      </>
    ),
    dupla: (
      <>
        Escolha o formato.
        <br />
        <em>A ideia é sua.</em>
      </>
    ),
    conversa: (
      <>
        Qual é a sua
        <br />
        <em>próxima ideia?</em>
      </>
    ),
    modulos: (
      <>
        Possibilidades.
        <br />
        <em>Sem fórmulas prontas.</em>
      </>
    ),
    arquivo: (
      <>
        Experimente o seu
        <br />
        <em>próximo passo.</em>
      </>
    ),
    cubo: (
      <>
        Um projeto seu.
        <br />
        <em>Do seu jeito.</em>
      </>
    ),
  };
  return (
    <section
      id="solucoes"
      ref={ref}
      className={"nv-services nv-services-" + tipo}
      aria-labelledby="nv-services-title"
    >
      <div className="nv-services-heading">
        <span className="nv-eyebrow">O QUE PODEMOS CRIAR</span>
        <h2 id="nv-services-title">{headings[tipo]}</h2>
        <p>Do site da sua empresa à experiência que só ela pode oferecer.</p>
      </div>
      {tipo === "modulos" ? (
        <div className="nv-accordion">
          {solucoes.map((item, i) => (
            <div className={i === active ? "nv-open" : ""} key={item.id}>
              <h3>
                <button
                  aria-expanded={active === i}
                  aria-controls={"nv-panel-" + i}
                  onClick={() => setActive(i)}
                >
                  <span>0{i + 1}</span>
                  {item.curto}
                  <span>{active === i ? "−" : "+"}</span>
                </button>
              </h3>
              <div id={"nv-panel-" + i} hidden={i !== active}>
                <Detalhe s={item} motion={motion} openBrief={openBrief} />
              </div>
            </div>
          ))}
        </div>
      ) : tipo === "arquivo" ? (
        <div className="nv-reel">
          <div className="nv-reel-nav">
            <span>
              0{active + 1} <i>/ 04</i>
            </span>
            <button
              aria-label="Solução anterior"
              onClick={() => setActive((active + 3) % 4)}
            >
              ←
            </button>
            <button
              aria-label="Próxima solução"
              onClick={() => setActive((active + 1) % 4)}
            >
              →
            </button>
          </div>
          <div aria-live="polite">
            <Detalhe key={s.id} s={s} motion={motion} openBrief={openBrief} />
          </div>
          <div className="nv-reel-dots">
            {solucoes.map((item, i) => (
              <button
                key={item.id}
                aria-label={"Mostrar " + item.curto}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="nv-service-body">
          <div
            className="nv-tabs"
            role="tablist"
            aria-label="Tipos de solução"
            onKeyDown={teclado}
            aria-orientation={
              ["conversa", "dupla"].includes(tipo) ? "vertical" : "horizontal"
            }
          >
            {solucoes.map((item, i) => {
              const Icon = icons[i];
              return (
                <button
                  role="tab"
                  id={"nv-tab-" + i}
                  aria-controls="nv-active-panel"
                  aria-selected={active === i}
                  tabIndex={active === i ? 0 : -1}
                  key={item.id}
                  onClick={() => setActive(i)}
                >
                  <span className="nv-tab-number">0{i + 1}</span>
                  <Icon weight="light" />
                  <span>{tipo === "conversa" ? pedidos[i] : item.curto}</span>
                  <Seta />
                </button>
              );
            })}
          </div>
          <div
            role="tabpanel"
            id="nv-active-panel"
            aria-labelledby={"nv-tab-" + active}
          >
            <Detalhe key={s.id} s={s} motion={motion} openBrief={openBrief} />
          </div>
        </div>
      )}
      <p className="nv-footnote">
        Interfaces demonstrativas. Os exemplos não representam projetos dos
        nossos clientes.
      </p>
    </section>
  );
}
function Abertura({ openBrief, motion }) {
  return (
    <div className="nv-content" data-motion={motion ? "on" : "off"}>
      <Capa tipo={selecionada.id} openBrief={openBrief} motion={motion} />
      <ClientesAprovados />
      <Solucoes tipo={selecionada.id} openBrief={openBrief} motion={motion} />
    </div>
  );
}
export default function Estudos2() {
  return (
    <div className="nv-proposta">
      <div className="nv-review">
        <a href={linkDirecao()}>Comparar novas propostas</a>
        <nav aria-label="Novas propostas">
          {direcoes.map((d, i) => (
            <a
              key={d.id}
              href={linkDirecao(d.id)}
              aria-current={d.id === selecionada.id ? "page" : undefined}
            >
              {i + 1}. {d.nome}
            </a>
          ))}
        </nav>
      </div>
      <Site abertura={Abertura} />
    </div>
  );
}

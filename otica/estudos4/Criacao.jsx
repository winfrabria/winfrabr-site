import { useEffect, useRef, useState } from "react";
import Site from "../Site.jsx";
import { Tela, Seta } from "../estudos/Telas.jsx";
import { solucoes } from "../estudos/conceitos.js";
import {
  ClientesAprovados,
  usePresenca,
} from "../estudos2/ClientesAprovados.jsx";
import { CursorIcon } from "@phosphor-icons/react/dist/csr/Cursor";
import { caminhos, linkCaminho } from "./direcoes.js";

const sheets = import.meta.glob(["./estilos/*.css", "!./estilos/comum.css"]);
const requested = new URLSearchParams(location.search).get("criacao");
const current = caminhos.find((d) => d.id === requested) || caminhos[0];
export const prepararEstilo = () => sheets[`./estilos/${current.id}.css`]();
const titulos = {
  ponto: ["Seu próximo projeto.", "Começa aqui."],
  dobras: ["Uma ideia.", "Muitas possibilidades."],
  compor: ["Você imagina.", "A gente constrói."],
  adaptar: ["Do seu jeito.", "Em cada tela."],
  abrir: ["Dê espaço à sua", "próxima ideia."],
  juntos: ["A sua ideia.", "A nossa próxima criação."],
};
const descricoes = {
  ponto:
    "Sites, software, aplicativos e IA. A WinfraBR transforma o que você precisa em uma experiência feita para o seu negócio.",
  dobras:
    "Criamos sites e software sob medida. Da primeira conversa à experiência que seus clientes vão usar.",
  compor:
    "Design e desenvolvimento, juntos. Criamos sites, software e aplicativos a partir da sua ideia.",
  adaptar:
    "Sites, software e aplicativos pensados para as pessoas que usam. Com a identidade e as funções que seu negócio precisa.",
  abrir:
    "Um novo site. Uma plataforma própria. Um aplicativo. A WinfraBR desenvolve com você o próximo passo do seu negócio.",
  juntos:
    "Você conhece o seu negócio. Nós criamos os sites, software e soluções digitais para fazer sua ideia acontecer.",
};

function Cursor({ className = "", blue = false }) {
  return (
    <div
      className={"cr-cursor " + className + (blue ? " cr-cursor-blue" : "")}
      aria-hidden="true"
    >
      {Array.from({ length: 10 }, (_, i) => (
        <CursorIcon weight="fill" key={i} style={{ "--z": i }} />
      ))}
    </div>
  );
}
function Selection({ children, className = "" }) {
  return (
    <div className={"cr-selection " + className}>
      {children}
      {[0, 1, 2, 3].map((i) => (
        <i key={i} />
      ))}
    </div>
  );
}
function Frame({ tipo = "sites", className = "", children }) {
  return (
    <div className={"cr-frame cr-frame-" + tipo + " " + className}>
      {children || <Tela tipo={tipo} />}
    </div>
  );
}
function Stage({ children, kind, motion, stage = 0 }) {
  const ref = useRef(null);
  usePresenca(ref);
  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(([entry]) =>
      el.style.setProperty(
        "--scale",
        Math.min(1.6, entry.contentRect.width / 1000).toFixed(4),
      ),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  function move(e) {
    if (!motion || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mx",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
    );
    e.currentTarget.style.setProperty(
      "--my",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
    );
  }
  function reset(e) {
    e.currentTarget.style.setProperty("--mx", 0);
    e.currentTarget.style.setProperty("--my", 0);
  }
  return (
    <div
      className={"cr-scene cr-scene-" + kind}
      ref={ref}
      data-stage={stage}
      onPointerMove={move}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <div className="cr-world">
        <div className="cr-parallax">{children}</div>
      </div>
    </div>
  );
}
function Choices({
  value,
  onChange,
  label = "Explore um formato",
  items = ["Sites", "Software", "Aplicativos", "IA e automações"],
}) {
  return (
    <div className="cr-choices" role="group" aria-label={label}>
      {items.map((name, i) => (
        <button
          type="button"
          key={name}
          aria-pressed={value === i}
          onClick={() => onChange(i)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
function Drawing() {
  return (
    <div className="cr-drawing">
      <div>
        <span>W</span>
        <i />
        <i />
        <b>↗</b>
      </div>
      <strong>
        Uma ideia
        <br />
        ganhando forma.
      </strong>
      <div className="cr-drawing-lines">
        <i />
        <i />
        <i />
      </div>
      <span className="cr-drawing-label">SEU PRÓXIMO PROJETO</span>
      <div className="cr-drawing-photo" />
    </div>
  );
}
function Artwork({ kind, motion, choice, phase }) {
  const tipo = solucoes[choice].id;
  if (kind === "ponto")
    return (
      <Stage kind={kind} motion={motion}>
        <div className="cr-point-object">
          <Selection className="cr-point-selection">
            <span>
              {
                [
                  "Seu próximo site.",
                  "Seu próximo software.",
                  "Seu próximo aplicativo.",
                  "Sua próxima automação.",
                ][choice]
              }
            </span>
          </Selection>
          <div className="cr-point-screen">
            <Frame tipo={tipo} />
          </div>
          <Cursor />
          <span className="cr-object-tag">Vamos criar.</span>
        </div>
      </Stage>
    );
  if (kind === "dobras")
    return (
      <Stage kind={kind} motion={motion} stage={phase}>
        <div className="cr-fold-object">
          <div className="cr-fold-wing cr-fold-left">
            <span>01 / SUA IDEIA</span>
            <b>
              Todo projeto
              <br />
              começa com
              <br />
              <em>uma conversa.</em>
            </b>
            <div className="cr-note-line" />
            <div className="cr-note-line" />
            <i>WinfraBR ↗</i>
          </div>
          <div className="cr-fold-center">
            <Frame tipo={tipo} />
          </div>
          <div className="cr-fold-wing cr-fold-right">
            <span>02 / EM CONSTRUÇÃO</span>
            <div className="cr-mini-layout">
              <i />
              <i />
              <i />
            </div>
            <strong>
              Feito para
              <br />
              fazer sentido.
            </strong>
            <small>Design + desenvolvimento</small>
          </div>
          <Cursor blue />
          <span className="cr-fold-shadow" />
        </div>
      </Stage>
    );
  if (kind === "compor")
    return (
      <Stage kind={kind} motion={motion} stage={phase}>
        <div className="cr-compose-object">
          <div className="cr-compose-base">
            <Drawing />
          </div>
          <div className="cr-compose-sheet">
            <Frame tipo={tipo} />
          </div>
          <div className="cr-compose-piece">
            <span>FEITO SOB MEDIDA</span>
            <strong>
              Seu projeto.
              <br />
              <em>Seu jeito.</em>
            </strong>
            <b>Vamos conversar ↗</b>
          </div>
          <Cursor blue />
          <div className="cr-compose-ruler">
            <i />
            <i />
            <i />
            <i />
            <i />
            <span>Design → Desenvolvimento → Experiência</span>
          </div>
        </div>
      </Stage>
    );
  if (kind === "adaptar")
    return (
      <Stage kind={kind} motion={motion} stage={phase}>
        <div className="cr-adapt-object">
          <Selection className="cr-adapt-guides">
            <span>
              {phase ? "Na palma da mão." : "Uma janela para o seu negócio."}
            </span>
          </Selection>
          <div className={"cr-adapt-device " + (phase ? "is-phone" : "")}>
            <Frame tipo={phase ? "apps" : "sites"} />
          </div>
          <Cursor />
          <span className="cr-adapt-label">
            Uma experiência pensada para quem usa.
          </span>
        </div>
      </Stage>
    );
  if (kind === "abrir")
    return (
      <Stage kind={kind} motion={motion} stage={phase}>
        <div className="cr-book-object">
          <div className="cr-book-back" />
          <div className="cr-book-leaf cr-book-left">
            <span>WINFRABR / DESIGN & DESENVOLVIMENTO</span>
            <strong>
              Uma ideia
              <br />
              ainda pode
              <br />
              <em>mudar tudo.</em>
            </strong>
            <div className="cr-book-stroke" />
            <small>O que vamos criar juntos?</small>
          </div>
          <div className="cr-book-leaf cr-book-right">
            <Frame tipo={tipo} />
          </div>
          <Cursor />
          <div className="cr-book-spine" />
        </div>
      </Stage>
    );
  return (
    <Stage kind={kind} motion={motion}>
      <div className="cr-together-object">
        <div className="cr-together-back">
          <span>VOCÊ TRAZ A IDEIA.</span>
          <strong>
            “E se a gente
            <br />
            criasse algo
            <br />
            do nosso jeito?”
          </strong>
        </div>
        <Selection className="cr-together-front">
          <Frame tipo={tipo} />
        </Selection>
        <Cursor className="cr-pointer-us" />
        <Cursor blue className="cr-pointer-you" />
        <span className="cr-tag-you">Você</span>
        <span className="cr-tag-us">WinfraBR</span>
      </div>
    </Stage>
  );
}
function Actions({ openBrief }) {
  return (
    <div className="cr-actions">
      <button type="button" onClick={() => openBrief()}>
        Vamos criar juntos <Seta size={18} />
      </button>
      <a href="#solucoes">
        O que podemos criar <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}
function Hero({ kind, openBrief, motion }) {
  const [choice, setChoice] = useState(
      { ponto: 0, dobras: 1, compor: 0, adaptar: 0, abrir: 3, juntos: 1 }[kind],
    ),
    [phase, setPhase] = useState(0);
  const titles = titulos[kind];
  return (
    <section className={"cr-hero cr-hero-" + kind} aria-labelledby="cr-title">
      <div className="cr-copy">
        <span className="cr-eyebrow">
          WINFRABR / SITES E SOFTWARE SOB MEDIDA
        </span>
        <h1 id="cr-title">
          {titles[0]}
          <br />
          <em>{titles[1]}</em>
        </h1>
        <p>{descricoes[kind]}</p>
        <Actions openBrief={openBrief} />
      </div>
      <div className="cr-visual">
        <Artwork kind={kind} motion={motion} choice={choice} phase={phase} />
        <div className="cr-visual-controls">
          {["dobras", "compor", "adaptar", "abrir"].includes(kind) ? (
            <Choices
              value={phase}
              onChange={setPhase}
              label="Interagir com a composição"
              items={
                kind === "adaptar"
                  ? ["Computador", "Celular"]
                  : kind === "compor"
                    ? ["Explorar as peças", "Ver a composição"]
                    : kind === "abrir"
                      ? ["Abrir possibilidades", "Ver o projeto"]
                      : ["A ideia se abre", "Ver por inteiro"]
              }
            />
          ) : (
            <Choices value={choice} onChange={setChoice} />
          )}
        </div>
      </div>
      <div className="cr-hero-footer">
        <span>Design + desenvolvimento</span>
        <span>Da conversa ao produto em uso.</span>
        <a href="#solucoes">
          Explore as possibilidades <span aria-hidden="true">↘</span>
        </a>
      </div>
    </section>
  );
}
const serviceHeadings = {
  ponto: ["O que vamos", "criar juntos?"],
  dobras: ["Uma ideia pode", "tomar muitas formas."],
  compor: ["O seu negócio.", "As suas possibilidades."],
  adaptar: ["Experiências que", "fazem parte do dia."],
  abrir: ["Seu próximo passo", "pode começar aqui."],
  juntos: ["A solução começa", "com a sua ideia."],
};
const needs = [
  "Quero apresentar minha empresa",
  "Quero uma plataforma própria",
  "Quero levar meu serviço ao celular",
  "Quero conectar e automatizar",
];
function Services({ kind, motion, openBrief }) {
  const [selected, setSelected] = useState(
    { ponto: 0, dobras: 1, compor: 3, adaptar: 2, abrir: 0, juntos: 1 }[kind],
  );
  const refs = useRef([]);
  const s = solucoes[selected];
  function key(e, i) {
    const next = {
      ArrowRight: (i + 1) % 4,
      ArrowDown: (i + 1) % 4,
      ArrowLeft: (i + 3) % 4,
      ArrowUp: (i + 3) % 4,
      Home: 0,
      End: 3,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    refs.current[next]?.focus();
  }
  return (
    <section
      id="solucoes"
      className={"cr-services cr-services-" + kind}
      aria-labelledby="cr-services-title"
    >
      <div className="cr-services-heading">
        <div>
          <span className="cr-eyebrow">O QUE PODEMOS CRIAR</span>
          <h2 id="cr-services-title">
            {serviceHeadings[kind][0]}
            <br />
            <em>{serviceHeadings[kind][1]}</em>
          </h2>
        </div>
        <p>
          Sites, software sob medida, aplicativos e IA. Escolha um formato e
          veja uma possibilidade.
        </p>
      </div>
      <div className="cr-service-workspace">
        <div
          className="cr-service-tabs"
          role="tablist"
          aria-label="Explore nossos serviços"
        >
          {solucoes.map((p, i) => (
            <button
              ref={(e) => (refs.current[i] = e)}
              key={p.id}
              id={"cr-tab-" + i}
              role="tab"
              type="button"
              aria-controls="cr-service-panel"
              aria-selected={selected === i}
              tabIndex={selected === i ? 0 : -1}
              onKeyDown={(e) => key(e, i)}
              onClick={() => setSelected(i)}
            >
              <small>0{i + 1}</small>
              <span>{kind === "juntos" ? needs[i] : p.curto}</span>
              <Seta size={16} />
            </button>
          ))}
        </div>
        <div
          id="cr-service-panel"
          className="cr-service-panel"
          role="tabpanel"
          aria-labelledby={"cr-tab-" + selected}
        >
          <div className="cr-service-copy">
            <span className="cr-eyebrow">{s.curto}</span>
            <h3>{s.nome}</h3>
            <p>{s.detalhe}</p>
            <button type="button" onClick={() => openBrief(s.id)}>
              {s.acao}
              <Seta size={16} />
            </button>
          </div>
          <div className={"cr-service-demo cr-demo-" + s.id} key={s.id}>
            <Tela tipo={s.id} interativo animado={motion} />
            <span className="cr-example-note">{s.exemplo}</span>
          </div>
        </div>
      </div>
      <p className="cr-disclaimer">
        Interfaces demonstrativas. Não representam projetos dos nossos clientes.
      </p>
    </section>
  );
}
function Opening({ openBrief, motion }) {
  return (
    <div className="cr-content" data-motion={motion ? "on" : "off"}>
      <Hero kind={current.id} openBrief={openBrief} motion={motion} />
      <ClientesAprovados />
      <Services kind={current.id} openBrief={openBrief} motion={motion} />
    </div>
  );
}
export default function Criacao() {
  return (
    <div className="cr-proposta">
      <div className="cr-review">
        <a href={linkCaminho()}>Comparar propostas</a>
        <nav aria-label="Novas propostas de criação">
          {caminhos.map((d, i) => (
            <a
              key={d.id}
              href={linkCaminho(d.id)}
              aria-current={current.id === d.id ? "page" : undefined}
            >
              0{i + 1}. {d.nome}
            </a>
          ))}
        </nav>
      </div>
      <Site abertura={Opening} />
    </div>
  );
}

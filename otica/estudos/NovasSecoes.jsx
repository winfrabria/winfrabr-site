import { useEffect, useRef, useState } from "react";
import { CLIENTS } from "../../src/content.js";
import { conceitos, solucoes, linkEstudo } from "./conceitos.js";
import { Tela, Seta, Avancar, Mais } from "./Telas.jsx";
import { CursorIcon } from "@phosphor-icons/react/dist/csr/Cursor";
import "./estilos/comum.css";

function useVisibilidade(ref) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const visibility = () => {
      const rect = element.getBoundingClientRect();
      const visible =
        rect.width > 0 && rect.height > 0 &&
        rect.bottom >= -80 && rect.top <= window.innerHeight + 80 &&
        rect.right >= -80 && rect.left <= window.innerWidth + 80
          ? "yes" : "no";
      const hidden = document.hidden ? "yes" : "no";
      if (element.dataset.visible !== visible) element.dataset.visible = visible;
      if (element.dataset.hidden !== hidden) element.dataset.hidden = hidden;
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        visibility();
      });
    };
    const observer = new IntersectionObserver(schedule, { rootMargin: "80px" });
    observer.observe(element);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    // Recheck after restored scroll positions and anchor navigation.
    window.addEventListener("pageshow", visibility);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pageshow", visibility);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref]);
}
function Palco({ tipo, motion }) {
  const ref = useRef(null);
  useVisibilidade(ref);
  useEffect(() => {
    const element = ref.current;
    const observer = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const narrow = window.innerWidth <= 760;
      const base = narrow ? 1100 : 1700;
      element.style.setProperty(
        "--scene-scale",
        Math.min(1.05, w / base).toFixed(4),
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [tipo]);
  function apontar(e) {
    if (!motion || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    ref.current.style.setProperty(
      "--mx",
      ((e.clientX - b.left) / b.width - 0.5).toFixed(3),
    );
    ref.current.style.setProperty(
      "--my",
      ((e.clientY - b.top) / b.height - 0.5).toFixed(3),
    );
  }
  function reset() {
    ref.current?.style.setProperty("--mx", "0");
    ref.current?.style.setProperty("--my", "0");
  }
  return (
    <div
      className={"nt-palco nt-palco-" + tipo}
      ref={ref}
      onPointerMove={apontar}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <div className="nt-palco-base" />
      <div className="nt-camera">
        {tipo === "azul" && (
          <div className="nt-cursor-object">
            <div className="nt-selection">
              <span>O seu próximo projeto.</span>
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="nt-cursor-depth">
              {Array.from({ length: 12 }, (_, i) => (
                <CursorIcon key={i} weight="fill" style={{ "--z": i }} />
              ))}
            </div>
            <span className="nt-cursor-tag">Vamos criar.</span>
          </div>
        )}
        <div className="nt-object nt-object-site">
          <Tela tipo="sites" />
        </div>
        <div className="nt-object nt-object-software">
          <Tela tipo="systems" />
        </div>
        <div className="nt-object nt-object-app">
          <Tela tipo="apps" />
        </div>
        <div className="nt-object nt-object-auto">
          <Tela tipo="ai" animado={motion} />
        </div>
      </div>
    </div>
  );
}
function Acoes({ openBrief, secondary = true }) {
  return (
    <div className="nt-acoes">
      <button className="nt-cta" onClick={() => openBrief()}>
        Vamos criar juntos <Seta size={21} />
      </button>
      {secondary && (
        <a href="#solucoes">
          O que fazemos <Avancar size={19} />
        </a>
      )}
    </div>
  );
}
function Intro({ children }) {
  return (
    <p className="nt-intro">
      {children ||
        "Criamos sites, software sob medida, aplicativos e soluções de IA. Da primeira conversa ao produto em uso."}
    </p>
  );
}
export function Capa({ direcao, openBrief, motion }) {
  const heroRef=useRef(null);
  useVisibilidade(heroRef);
  const p = <Palco tipo={direcao} motion={motion} />;
  return (
    <section
      ref={heroRef}
      className={"nt-hero nt-hero-" + direcao}
      aria-labelledby="nt-hero-titulo"
    >
      {direcao === "editorial" && (
        <>
          <div className="nt-hero-topline">
            <span>Design, tecnologia & boas ideias.</span>
            <span>WinfraBR · Brasil</span>
          </div>
          <h1 id="nt-hero-titulo">
            O próximo passo
            <br />
            da sua <em>ideia.</em>
          </h1>
          {p}
          <div className="nt-hero-foot">
            <Intro />
            <Acoes openBrief={openBrief} />
          </div>
        </>
      )}
      {direcao === "azul" && (
        <>
          <span className="nt-kicker">SITES. SOFTWARE. POSSIBILIDADES.</span>
          <h1 id="nt-hero-titulo">
            Do seu jeito.
            <br />
            <em>Do zero ao digital.</em>
          </h1>
          {p}
          <div className="nt-hero-foot">
            <Intro>
              Uma ideia sua. Um produto que funciona. A WinfraBR cria sites,
              sistemas, apps e automações sob medida.
            </Intro>
            <Acoes openBrief={openBrief} />
          </div>
        </>
      )}
      {direcao === "atlas" && (
        <>
          <div className="nt-atlas-copy">
            <span className="nt-kicker">DA IDEIA AO QUE IMPORTA.</span>
            <h1 id="nt-hero-titulo">
              Bons produtos começam
              <br />
              com <em>boas perguntas.</em>
            </h1>
          </div>
          <div className="nt-atlas-intro">
            <Intro>
              O que o seu negócio precisa fazer melhor? Criamos o site, software
              ou aplicativo que ajuda a chegar lá.
            </Intro>
            <Acoes openBrief={openBrief} secondary={false} />
          </div>
          {p}
          <div className="nt-atlas-margin">
            <span>Estratégia / Design / Desenvolvimento</span>
            <a href="#solucoes">
              Explore as possibilidades <Seta />
            </a>
          </div>
        </>
      )}
      {direcao === "imersa" && (
        <>
          <div className="nt-immersive-head">
            <span className="nt-kicker">
              WINFRABR — DESENVOLVIMENTO SOB MEDIDA
            </span>
            <h1 id="nt-hero-titulo">
              Ideias grandes.
              <br />
              <em>Experiências reais.</em>
            </h1>
            <Intro>
              Sites, sistemas, aplicativos e IA. Tecnologia pensada para o seu
              negócio e para as pessoas que vão usar.
            </Intro>
            <Acoes openBrief={openBrief} />
          </div>
          {p}
          <span className="nt-hero-note">
            Interfaces demonstrativas · possibilidades do seu próximo projeto
          </span>
        </>
      )}
      {direcao === "oficina" && (
        <>
          <div className="nt-workshop-heading">
            <span className="nt-kicker">
              VOCÊ IMAGINA. A GENTE CONSTRÓI JUNTO.
            </span>
            <h1 id="nt-hero-titulo">
              Uma ideia.
              <br />
              <em>Novas dimensões.</em>
            </h1>
          </div>
          {p}
          <div className="nt-workshop-bottom">
            <span className="nt-workshop-caption">
              Da primeira tela
              <br />
              ao próximo passo.
            </span>
            <Intro>
              Sites com identidade. Software com propósito. Aplicativos e IA que
              fazem parte da sua realidade.
            </Intro>
            <Acoes openBrief={openBrief} secondary={false} />
          </div>
        </>
      )}
      {direcao === "assinada" && (
        <>
          <span className="nt-kicker">WINFRABR / DESIGN & DESENVOLVIMENTO</span>
          <div className="nt-type-scene">
            <h1 id="nt-hero-titulo" className="nt-type-top">
              Feito para
              <br />
              <em>funcionar.</em>
            </h1>
            {Array.from({ length: 14 }, (_, i) => (
              <div
                className="nt-type-layer"
                aria-hidden="true"
                key={i}
                style={{ "--z": i }}
              >
                Feito para
                <br />
                <em>funcionar.</em>
              </div>
            ))}
          </div>
          <div className="nt-signed-bottom">
            <span>
              Uma boa ideia merece
              <br />
              uma boa experiência.
            </span>
            <Intro>
              Sites, software sob medida, aplicativos e IA. Escuta, design e
              engenharia para construir o próximo passo do seu negócio.
            </Intro>
            <Acoes openBrief={openBrief} secondary={false} />
          </div>
        </>
      )}
    </section>
  );
}
function Logo({ cliente }) {
  return (
    <img
      className={"nt-logo nt-logo-" + cliente.id}
      src={cliente.logo}
      width={cliente.width}
      height={cliente.height}
      alt={cliente.name}
      loading="lazy"
    />
  );
}
function Parceiros({ direcao, motion }) {
  const [atual, setAtual] = useState(0),
    ref = useRef(null);
  useVisibilidade(ref);
  const c = CLIENTS[atual];
  function indice(e) {
    let n = atual;
    if (e.key === "ArrowDown" || e.key === "ArrowRight")
      n = (atual + 1) % CLIENTS.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      n = (atual + CLIENTS.length - 1) % CLIENTS.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = CLIENTS.length - 1;
    else return;
    e.preventDefault();
    setAtual(n);
    ref.current.querySelectorAll("[data-cliente]")[n]?.focus();
  }
  return (
    <section
      id="clientes"
      className={"nt-clientes nt-clientes-" + direcao}
      ref={ref}
      aria-labelledby="nt-clientes-titulo"
    >
      <div className="nt-client-heading">
        <span className="nt-kicker">EM BOA COMPANHIA</span>
        <h2 id="nt-clientes-titulo">A confiança tem nome.</h2>
        <p>Empresas que já escolheram a WinfraBR.</p>
      </div>
      {direcao === "atlas" ? (
        <div className="nt-client-index">
          <div
            role="tablist"
            aria-label="Clientes"
            aria-orientation="vertical"
            onKeyDown={indice}
          >
            {CLIENTS.map((cl, i) => (
              <button
                key={cl.id}
                id={"cliente-tab-" + cl.id}
                role="tab"
                data-cliente
                aria-selected={atual === i}
                tabIndex={atual === i ? 0 : -1}
                aria-controls="cliente-marca"
                onClick={() => setAtual(i)}
              >
                <span>0{i + 1}</span>
                {cl.name}
                <Seta />
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id="cliente-marca"
            aria-labelledby={"cliente-tab-" + c.id}
            className="nt-client-index-logo"
          >
            <Logo key={c.id} cliente={c} />
            <span>Cliente WinfraBR</span>
          </div>
        </div>
      ) : direcao === "oficina" ? (
        <div className="nt-client-collection">
          <div className="nt-client-fan">
            {CLIENTS.map((cl, i) => (
              <button
                key={cl.id}
                data-cliente
                aria-label={cl.name}
                tabIndex={atual === i ? 0 : -1}
                className={atual === i ? "nt-selected" : ""}
                style={{ "--i": i, "--active": atual }}
                aria-pressed={atual === i}
                onClick={() => setAtual(i)}
                onKeyDown={indice}
              >
                <Logo cliente={cl} />
                <span>{cl.name}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite">
            0{atual + 1} <span>{c.name}</span>
          </p>
        </div>
      ) : direcao === "azul" ? (
        <div className="nt-client-river" tabIndex={0} role="region" aria-label="Logos dos clientes. Role horizontalmente para explorar.">
          <div className="nt-client-river-track">
            {[0, 1, 2].map((copy) => (
              <div
                key={copy}
                className="nt-logo-set"
                aria-hidden={copy > 0 ? true : undefined}
              >
                {CLIENTS.map((cl) => (
                  <div key={cl.id} className="nt-client-cell">
                    <Logo cliente={cl} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="nt-client-logos">
          {CLIENTS.map((cl, i) => (
            <div className="nt-client-cell" key={cl.id} style={{ "--i": i }}>
              <Logo cliente={cl} />
              {direcao === "imersa" && <span>{cl.name}</span>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
function ServicosNovos({ direcao, openBrief, motion }) {
  const [ativo, setAtivo] = useState(0),
    ref = useRef(null);
  useVisibilidade(ref);
  const modo = {
    editorial: "portas",
    azul: "selecao",
    atlas: "atlas",
    imersa: "cinema",
    oficina: "pedidos",
    assinada: "indice",
  }[direcao];
  const nomes = {
    editorial: "Boas ideias pedem forma.",
    azul: "O que a sua ideia pode ser.",
    atlas: "Quatro caminhos. Muitas possibilidades.",
    imersa: "O seu próximo produto começa aqui.",
    oficina: "O que você quer tornar possível?",
    assinada: "Cada negócio, uma construção.",
  };
  const s = solucoes[ativo];
  function tecla(e) {
    let n = ativo;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (ativo + 1) % 4;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (ativo + 3) % 4;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = 3;
    else return;
    e.preventDefault();
    setAtivo(n);
    ref.current.querySelectorAll("[data-solucao]")[n]?.focus();
  }
  const selectors = (
    <div
      className="nt-service-options"
      role="tablist"
      aria-label="Soluções"
      onKeyDown={tecla}
    >
      {solucoes.map((item, i) => (
        <button
          data-solucao
          role="tab"
          id={"solucao-tab-" + item.id}
          aria-controls={"solucao-painel-" + item.id}
          aria-selected={ativo === i}
          tabIndex={ativo === i ? 0 : -1}
          key={item.id}
          onClick={() => setAtivo(i)}
        >
          <span>0{i + 1}</span>
          <strong>
            {modo === "pedidos"
              ? [
                  "Apresentar minha marca",
                  "Criar meu próprio produto",
                  "Levar meu serviço ao celular",
                  "Conectar e automatizar",
                ][i]
              : item.curto}
          </strong>
          <Seta size={22} />
        </button>
      ))}
    </div>
  );
  const detalhe = (
    <div className="nt-service-description">
      <span className="nt-service-number">0{ativo + 1} / 04</span>
      <h3>{s.nome}</h3>
      <p>{s.detalhe}</p>
      <button className="nt-service-link" onClick={() => openBrief(s.id)}>
        {s.acao}
        <Seta size={20} />
      </button>
    </div>
  );
  return (
    <section
      id="solucoes"
      className={"nt-servicos nt-servicos-" + modo}
      ref={ref}
      aria-labelledby="nt-servicos-titulo"
    >
      <div className="nt-services-heading">
        <span className="nt-kicker">O QUE CRIAMOS</span>
        <h2 id="nt-servicos-titulo">{nomes[direcao]}</h2>
        <p>Do primeiro contato à experiência de quem usa.</p>
      </div>
      {modo === "portas" || modo === "atlas" ? (
        <div className="nt-service-panels">
          {solucoes.map((item, i) => (
            <article
              key={item.id}
              className={"nt-service-panel " + (ativo === i ? "nt-active" : "")}
            >
              <div className="nt-panel-title">
                {modo === "atlas" ? (
                  <div className="nt-panel-heading">
                    <span>0{i + 1}</span>
                    <h3>{item.curto}</h3>
                  </div>
                ) : (
                  <button
                    className="nt-panel-heading"
                    onClick={() => setAtivo(i)}
                    aria-expanded={ativo === i}
                    aria-controls={"painel-" + item.id}
                  >
                    <span>0{i + 1}</span>
                    <h3>{item.curto}</h3>
                    <Mais size={24} />
                  </button>
                )}
              </div>
              <div
                className="nt-panel-content"
                id={"painel-" + item.id}
                hidden={modo === "portas" && ativo !== i}
              >
                <p>{item.detalhe}</p>
                <div className={"nt-demo nt-demo-" + item.id}>
                  <Tela
                    tipo={item.id}
                    interativo={ativo === i || modo === "atlas"}
                    animado={motion}
                  />
                </div>
                <div className="nt-demo-caption">
                  <span>{item.exemplo}</span>
                  <button
                    onClick={() => openBrief(item.id)}
                    aria-label={item.acao}
                  >
                    <Seta size={24} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="nt-service-workspace">
          {selectors}
          {solucoes.map((item, i) => (
            <div
              key={item.id}
              hidden={ativo !== i}
              id={"solucao-painel-" + item.id}
              role="tabpanel"
              aria-labelledby={"solucao-tab-" + item.id}
              tabIndex={0}
              className="nt-service-display"
            >
              {ativo === i && (
                <>
                  {detalhe}
                  <div className={"nt-demo nt-demo-" + s.id}>
                    <Tela tipo={s.id} interativo animado={motion} />
                    <span className="nt-demo-label">{s.exemplo}</span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
      <p className="nt-examples-note">
        As interfaces acima são demonstrações, sem relação com os projetos dos
        nossos clientes.
      </p>
    </section>
  );
}
export function NovasSecoes({ direcao, openBrief, motion }) {
  return (
    <div
      className={"nt-nova-direcao nt-direcao-" + direcao}
      data-motion={motion ? "on" : "off"}
    >
      <Capa direcao={direcao} openBrief={openBrief} motion={motion} />
      <Parceiros direcao={direcao} motion={motion} />
      <ServicosNovos direcao={direcao} openBrief={openBrief} motion={motion} />
    </div>
  );
}
export function RevisaoBarra({ direcao }) {
  return (
    <div className="nt-reviewbar">
      <a href={linkEstudo()}>Comparar propostas</a>
      <nav aria-label="Propostas de design">
        {conceitos.map((c, i) => (
          <a
            key={c.id}
            href={linkEstudo(c.id)}
            aria-current={direcao === c.id ? "page" : undefined}
          >
            <span>0{i + 1}</span> {c.nome}
          </a>
        ))}
      </nav>
    </div>
  );
}

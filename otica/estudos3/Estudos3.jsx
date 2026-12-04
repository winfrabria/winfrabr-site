import { useEffect, useRef, useState } from "react";
import Site from "../Site.jsx";
import {
  ClientesAprovados,
  usePresenca,
} from "../estudos2/ClientesAprovados.jsx";
import { alternativas, linkAlternativa } from "./direcoes.js";
import { Product, DocumentFlow, produtos } from "./Produtos.jsx";
import "./clientes.css";
import "./produtos.css";
import "./estilos/comum.css";
const id = new URLSearchParams(location.search).get("alternativa");
const atual = alternativas.find((a) => a.id === id) || alternativas[0];
const estilos = import.meta.glob(["./estilos/*.css", "!./estilos/comum.css"]);
export async function prepararEstilo() {
  await estilos[`./estilos/${atual.id}.css`]();
}
function Action({ openBrief }) {
  return (
    <div className="en-actions">
      <button onClick={() => openBrief()}>
        Conte sua ideia <span>↗</span>
      </button>
      <a href="#solucoes">
        Explore as possibilidades <span>↓</span>
      </a>
    </div>
  );
}
function Scene({ children, className = "", motion }) {
  const ref = useRef(null);
  usePresenca(ref);
  useEffect(() => {
    const el = ref.current;
    const observer = new ResizeObserver(([e]) =>
      el.style.setProperty(
        "--scene-scale",
        Math.min(e.contentRect.width / 900, 1.4),
      ),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={"en-scene " + className}
      data-motion={motion ? "on" : "off"}
    >
      <div className="en-stage">{children}</div>
    </div>
  );
}
function Preview({ type, config = false, phone = false }) {
  return (
    <div className="en-preview" aria-hidden="true">
      <Product type={type} config={config} phone={phone} />
    </div>
  );
}
function Hero({ kind, openBrief, motion }) {
  const [active, setActive] = useState(
      kind === "aprender" || kind === "comando"
        ? 1
        : kind === "mobilidade"
          ? 2
          : 0,
    ),
    [query, setQuery] = useState(""),
    [tone, setTone] = useState(0);
  const titles = {
    vitrine: (
      <>
        Sua marca.
        <br />
        <em>Um novo lugar no mundo.</em>
      </>
    ),
    aprender: (
      <>
        Seu conhecimento.
        <br />
        <em>Sua própria plataforma.</em>
      </>
    ),
    fluxo: (
      <>
        Da tarefa repetida
        <br />
        <em>ao próximo passo.</em>
      </>
    ),
    mobilidade: (
      <>
        A sua ideia,
        <br />
        <em>
          mais perto
          <br />
          das pessoas.
        </em>
      </>
    ),
    comando: (
      <>
        Uma escolha.
        <br />
        <em>Muitas possibilidades.</em>
      </>
    ),
    galeria: (
      <>
        Projetos diferentes.
        <br />
        <em>Feitos para fazer sentido.</em>
      </>
    ),
  };
  const descriptions = {
    vitrine:
      "Sites e experiências digitais com a presença que o seu negócio merece.",
    aprender:
      "Plataformas, sites, aplicativos e IA para transformar o que você sabe em algo que as pessoas usam.",
    fluxo:
      "Criamos sites, software e automações que conectam o que a sua empresa precisa fazer.",
    mobilidade:
      "Design e desenvolvimento para criar sites e aplicativos que façam parte do dia a dia.",
    comando:
      "Um site, um produto digital, um app ou uma automação. Qual é o próximo projeto da sua empresa?",
    galeria:
      "Do primeiro site a uma plataforma inteira. Design e desenvolvimento sob medida para o seu negócio.",
  };
  const filtered = produtos.filter((p) =>
    (p.label + " " + p.texto)
      .toLocaleLowerCase("pt-BR")
      .includes(query.toLocaleLowerCase("pt-BR")),
  );
  return (
    <section className={"en-hero en-hero-" + kind} aria-labelledby="en-title">
      <div className="en-copy">
        <span className="en-kicker">
          WINFRABR / SITES & SOFTWARE SOB MEDIDA
        </span>
        <h1 id="en-title">{titles[kind]}</h1>
        <p>{descriptions[kind]}</p>
        <Action openBrief={openBrief} />
      </div>
      {kind === "vitrine" && (
        <>
          <Scene className="en-shop-scene" motion={motion}>
            <div className="en-shop-shadow" />
            <div className="en-shop-plane">
              <div aria-hidden="true">
                <Product type="sites" variant={tone} key={tone} />
              </div>
              <span className="en-plane-edge" />
            </div>
            <span className="en-side-note">
              DESIGN QUE SE VÊ.
              <br />
              ENGENHARIA QUE FUNCIONA.
            </span>
          </Scene>
          <div
            className="en-finish"
            role="group"
            aria-label="Acabamento da vitrine"
          >
            <span>Explore o acabamento</span>
            <button aria-pressed={tone === 0} onClick={() => setTone(0)}>
              Areia
            </button>
            <button aria-pressed={tone === 1} onClick={() => setTone(1)}>
              Azul
            </button>
          </div>
        </>
      )}
      {kind === "aprender" && (
        <Scene className="en-learn-scene" motion={motion}>
          <div className="en-learn-slab">
            <span>UMA IDEIA QUE ENSINA.</span>
            <b>trama↗</b>
          </div>
          <div className="en-learn-screen">
            <Preview type="systems" />
          </div>
          <div className="en-course-ticket">
            <span>DESENHADO PARA APRENDER</span>
            <div className="en-course-orbit">
              <span>01</span>
            </div>
            <strong>
              Um passo
              <br />
              de cada vez.
            </strong>
            <small>Plataforma demonstrativa</small>
          </div>
        </Scene>
      )}
      {kind === "fluxo" && (
        <div className="en-flow-scene">
          <div className="en-flow-caption">
            <span>ENTRADA</span>
            <span>LEITURA & ORGANIZAÇÃO</span>
            <span>REVISÃO HUMANA</span>
          </div>
          <DocumentFlow live />
          <p>
            Um exemplo simples: do documento a um resumo pronto para revisar.
          </p>
        </div>
      )}
      {kind === "mobilidade" && (
        <>
          <Scene className="en-mobile-scene" motion={motion}>
            <div className="en-phone">
              <i />
              <Preview type="apps" phone />
              <span className="en-phone-home" />
            </div>
            <div className="en-map-ticket">
              <span>IDEIA → EXPERIÊNCIA</span>
              <strong>
                A cidade,
                <br />
                no seu ritmo.
              </strong>
              <i>↗</i>
            </div>
          </Scene>
          <aside className="en-mobile-aside">
            <span>FEITO PARA QUEM USA.</span>
            <p>
              Uma experiência simples na tela. Um projeto pensado em cada
              detalhe.
            </p>
            <a href="#solucoes">Veja o aplicativo de exemplo ↗</a>
            <small>
              Aplicativo fictício.
              <br />
              Possibilidades reais de criação.
            </small>
          </aside>
        </>
      )}
      {kind === "comando" && (
        <div className="en-command-area">
          <div className="en-command">
            <label htmlFor="en-search">O que você quer criar?</label>
            <div className="en-search">
              <span>⌕</span>
              <input
                id="en-search"
                type="search"
                placeholder="Busque por site, aplicativo, IA…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if(e.key==='Enter' && filtered[0]) setActive(produtos.indexOf(filtered[0]));
                  if(e.key==='Escape') setQuery('');
                  if(e.key==='ArrowDown') {
                    e.preventDefault();
                    e.currentTarget.closest('.en-command').querySelector('.en-command-options button')?.focus();
                  }
                }}
              />
              <span>↵</span>
            </div>
            <div
              className="en-command-options"
              role="group"
              aria-label="Possibilidades de projeto"
            >
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActive(produtos.indexOf(p))}
                  aria-pressed={active === produtos.indexOf(p)}
                >
                  <span>0{produtos.indexOf(p) + 1}</span>
                  <strong>{p.label}</strong>
                  <i>↗</i>
                </button>
              ))}
              {!filtered.length && (
                <p>
                  Nenhuma opção encontrada. Tente “site”, “aplicativo” ou “IA”.
                </p>
              )}
            </div>
            <small>Escolha uma possibilidade e veja um exemplo.</small>
          </div>
          <div className="en-command-preview">
            <Preview type={produtos[active].id} config />
            <span>PRÉVIA INTERATIVA NA SEÇÃO ABAIXO ↓</span>
          </div>
        </div>
      )}
      {kind === "galeria" && (
        <div className="en-carousel-area">
          <Scene className="en-carousel-scene" motion={motion}>
            {[-1, 0, 1].map((offset) => {
              const i = (active + offset + 4) % 4;
              return (
                <div
                  className={"en-carousel-slide en-slide-" + (offset + 1)}
                  key={i}
                >
                  <Preview type={produtos[i].id} config={i === 1} />
                  <span>
                    0{i + 1} / {produtos[i].label}
                  </span>
                </div>
              );
            })}
          </Scene>
          <div className="en-carousel-controls">
            <button
              aria-label="Exemplo anterior"
              onClick={() => setActive((active + 3) % 4)}
            >
              ←
            </button>
            <span aria-live="polite">
              0{active + 1} / {produtos[active].label}
            </span>
            <button
              aria-label="Próximo exemplo"
              onClick={() => setActive((active + 1) % 4)}
            >
              →
            </button>
          </div>
        </div>
      )}
      <div className="en-hero-bottom">
        <span>Sites · Software · Aplicativos · IA</span>
        <span>Da ideia à experiência.</span>
        <a href="#solucoes">Conheça o que podemos criar ↓</a>
      </div>
    </section>
  );
}
function LiveExample({ p, kind, motion }) {
  const ref = useRef(null);
  usePresenca(ref);
  return (
    <div className="en-live" ref={ref} data-motion={motion ? "on" : "off"}>
      <Product
        key={p.id}
        type={p.id}
        live
        config={
          p.id === "systems" && ["comando", "galeria", "vitrine"].includes(kind)
        }
      />
      <span className="en-example-note">
        {p.id === "systems" && ["comando", "galeria", "vitrine"].includes(kind)
          ? "ATELIER · configurador de produto"
          : p.exemplo}{" "}
        · demonstração
      </span>
    </div>
  );
}
function Services({ kind, openBrief, motion }) {
  const [active, setActive] = useState(
    {
      vitrine: 0,
      aprender: 1,
      fluxo: 3,
      mobilidade: 2,
      comando: 1,
      galeria: 0,
    }[kind],
  );
  const ref = useRef(null),
    p = produtos[active];
  const titles = {
    vitrine: (
      <>
        Quatro formatos.
        <br />
        <em>Infinitas ideias.</em>
      </>
    ),
    aprender: (
      <>
        O seu próximo
        <br />
        <em>produto digital.</em>
      </>
    ),
    fluxo: (
      <>
        O que você precisa
        <br />
        <em>colocar em movimento?</em>
      </>
    ),
    mobilidade: (
      <>
        Experiências para
        <br />
        <em>todos os caminhos.</em>
      </>
    ),
    comando: (
      <>
        Experimente
        <br />
        <em>uma possibilidade.</em>
      </>
    ),
    galeria: (
      <>
        Do conceito
        <br />
        <em>à experiência.</em>
      </>
    ),
  };
  function keys(e) {
    let next;
    if (["ArrowDown", "ArrowRight"].includes(e.key)) next = (active + 1) % 4;
    else if (["ArrowUp", "ArrowLeft"].includes(e.key)) next = (active + 3) % 4;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 3;
    else return;
    e.preventDefault();
    setActive(next);
    ref.current.querySelectorAll("[role=tab]")[next]?.focus();
  }
  const selector = (
    <div
      className="en-service-tabs"
      role="tablist"
      aria-label="Formatos de projeto"
      onKeyDown={keys}
      aria-orientation={
        ["aprender", "mobilidade", "comando"].includes(kind)
          ? "vertical"
          : "horizontal"
      }
    >
      {produtos.map((item, i) => (
        <button
          key={item.id}
          role="tab"
          id={"en-tab-" + i}
          aria-selected={active === i}
          aria-controls="en-panel"
          tabIndex={active === i ? 0 : -1}
          onClick={() => setActive(i)}
        >
          <span>0{i + 1}</span>
          <strong>{item.label}</strong>
          <i>↗</i>
        </button>
      ))}
    </div>
  );
  return (
    <section
      ref={ref}
      id="solucoes"
      className={"en-services en-services-" + kind}
      aria-labelledby="en-services-title"
    >
      <div className="en-services-heading">
        <span className="en-kicker">O QUE PODEMOS CRIAR</span>
        <h2 id="en-services-title">{titles[kind]}</h2>
        <p>Veja exemplos do que pode nascer de uma conversa.</p>
      </div>
      {kind === "vitrine" ? (
        <div className="en-product-grid">
          {produtos.map((item, i) => (
            <article key={item.id}>
              <div className="en-grid-title">
                <span>0{i + 1}</span>
                <h3>{item.label}</h3>
                <span>↗</span>
              </div>
              <LiveExample p={item} kind={kind} motion={motion} />
              <p>{item.texto}</p>
              <button
                className="en-service-cta"
                onClick={() => openBrief(item.id)}
              >
                {item.acao} <span>↗</span>
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="en-service-workspace">
          {selector}
          <div
            className="en-panel"
            id="en-panel"
            role="tabpanel"
            aria-labelledby={"en-tab-" + active}
          >
            <div className="en-panel-text">
              <span className="en-kicker">{p.label}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
              <button
                className="en-service-cta"
                onClick={() => openBrief(p.id)}
              >
                {p.acao} <span>↗</span>
              </button>
            </div>
            <LiveExample p={p} kind={kind} motion={motion} />
          </div>
        </div>
      )}
      <p className="en-demo-disclaimer">
        Exemplos fictícios para experimentar. Não são projetos dos nossos
        clientes.
      </p>
    </section>
  );
}
function Opening({ openBrief, motion }) {
  return (
    <div className="en-content" data-motion={motion ? "on" : "off"}>
      <Hero kind={atual.id} openBrief={openBrief} motion={motion} />
      <ClientesAprovados />
      <Services kind={atual.id} openBrief={openBrief} motion={motion} />
    </div>
  );
}
export default function Estudos3() {
  return (
    <div className="en-proposta">
      <div className="en-review">
        <a href={linkAlternativa()}>Comparar esta rodada</a>
        <nav aria-label="Mais alternativas">
          {alternativas.map((a, i) => (
            <a
              key={a.id}
              href={linkAlternativa(a.id)}
              aria-current={a.id === atual.id ? "page" : undefined}
            >
              0{i + 1}. {a.nome}
            </a>
          ))}
        </nav>
      </div>
      <Site abertura={Opening} />
    </div>
  );
}

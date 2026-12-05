import { useState, useRef } from "react";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { Ideia } from "./Ideia.jsx";
import { CONTACT, FAQ } from "../src/content.js";
import { Eyebrow, Icon, Mark } from "./interface.jsx";
import "./capitulos.css";
import "./revisao-capitulos.css";

const etapasProjeto = [
  {
    nome: "Entender",
    titulo: "O que precisa acontecer?",
    descricao:
      "Decidimos com a produção quais dados pedir e quem pode consultar a lista de inscritos.",
  },
  {
    nome: "Desenhar",
    titulo: "Duas telas para testar",
    descricao:
      "Desenhamos o formulário e a lista. A equipe experimenta a inscrição e ajusta os campos antes da programação.",
  },
  {
    nome: "Conectar",
    titulo: "Uma inscrição chega à equipe",
    descricao:
      "Ligamos o formulário ao sistema e testamos a entrada do nome na lista, a confirmação e o tratamento de inscrições repetidas.",
  },
];
export function Metodo() {
  const [etapa, setEtapa] = useState(0);
  const dados = etapasProjeto[etapa];
  const controle = useRef([]);
  const params = new URLSearchParams(location.search);
  const outraCapa =
    (params.has("capa") && params.get("capa") !== "inscricao") ||
    params.has("estudo") || params.has("direcao") || params.has("alternativa") || params.has("criacao");
  params.delete("estudo");
  params.delete("direcao");
  params.delete("alternativa");
  params.delete("criacao");
  params.set("capa", "inscricao");
  const demo = (outraCapa ? "?" + params : "") + "#demo-capa";
  function navegar(e, i) {
    const alvo = {
      ArrowRight: (i + 1) % 3,
      ArrowLeft: (i + 2) % 3,
      Home: 0,
      End: 2,
    }[e.key];
    if (alvo === undefined) return;
    e.preventDefault();
    setEtapa(alvo);
    controle.current[alvo]?.focus();
  }
  return (
    <section
      id="metodo"
      className="sec relato-metodo"
      aria-labelledby="metodo-titulo"
    >
      <div className="limite relato-dentro">
        <header>
          <Eyebrow>Como trabalhamos</Eyebrow>
          <h2 id="metodo-titulo">Um projeto por dentro.</h2>
          <p>Do site do festival à lista de quem vai participar.</p>
          <a className="ver-fluxo" href={demo}>
            Testar a inscrição <Icon name="diagonal" size={15} />
          </a>
        </header>
        <div className="relato-caso">
          <div className="relato-assunto">
            Festival Pulso <span>Projeto demonstrativo</span>
          </div>
          <div
            className="relato-abas"
            role="tablist"
            aria-label="Etapas do projeto"
          >
            {etapasProjeto.map((p, i) => (
              <button
                type="button"
                key={p.nome}
                id={"etapa-" + i}
                role="tab"
                aria-selected={etapa === i}
                tabIndex={etapa === i ? 0 : -1}
                aria-controls="etapa-painel"
                ref={(el) => {
                  controle.current[i] = el;
                }}
                onKeyDown={(e) => navegar(e, i)}
                onClick={() => setEtapa(i)}
              >
                <span>0{i + 1}</span>
                {p.nome}
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            aria-labelledby={"etapa-" + etapa}
            id="etapa-painel"
            tabIndex={0}
            className="relato-painel"
          >
            <div key={etapa}>
              <h3>{dados.titulo}</h3>
              <p>{dados.descricao}</p>
              <div className={"relato-entrega entrega-" + etapa}>
                {etapa === 0 ? (
                  <>
                    <span>Pedido da produção</span>
                    <q>Quero ver quem se inscreveu pelo site.</q>
                  </>
                ) : etapa === 1 ? (
                  <>
                    <span>Fluxo do protótipo</span>
                    <b>Formulário</b>
                    <Icon name="arrow" size={14} />
                    <b>Lista da equipe</b>
                  </>
                ) : (
                  <>
                    <span>Registro de teste</span>
                    <b>Visitante de exemplo</b>
                    <i>✓ Confirmado</i>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const perguntas = [
  ...FAQ.slice(0, 2),
  {
    id: "investimento",
    question: "Quanto custa desenvolver um projeto?",
    answer:
      "O valor depende das telas, das integrações e da complexidade das funcionalidades. Depois de entender a sua necessidade, apresentamos uma proposta com as entregas, o prazo e o investimento.",
  },
  ...FAQ.slice(2),
];
const gruposFaq = [
  { titulo: "Planejamento", itens: perguntas.slice(0, 3) },
  { titulo: "Construção e entrega", itens: perguntas.slice(3) },
];
export function Duvidas() {
  const [abertas, setAbertas] = useState(() =>
    gruposFaq.map((g) => g.itens[0].id),
  );
  const botoes = useRef({});
  function navegar(event, id) {
    const i = perguntas.findIndex((p) => p.id === id);
    const n = perguntas.length;
    const proxima = {
      ArrowDown: (i + 1) % n,
      ArrowUp: (i + n - 1) % n,
      ArrowLeft: (i + 3) % n,
      ArrowRight: (i + 3) % n,
      Home: 0,
      End: n - 1,
    }[event.key];
    if (proxima !== undefined) {
      event.preventDefault();
      botoes.current[perguntas[proxima].id]?.focus();
    }
  }
  return (
    <section id="duvidas" className="duvidas sec" aria-labelledby="faq-title">
      <div className="limite">
        <Eyebrow>Perguntas frequentes</Eyebrow>
        <h2 id="faq-title">Antes de começar.</h2>
        <div className="grupos-perguntas">
          {gruposFaq.map(({ titulo, itens }, coluna) => (
            <div className="grupo-faq" key={titulo}>
              <h3>{titulo}</h3>
              <div className="questoes-do-grupo">
                {itens.map((f) => {
                  const ativa = f.id === abertas[coluna];
                  return (
                    <div className="pergunta" key={f.id} data-open={ativa}>
                      <h4>
                        <button
                          type="button"
                          id={"questao-" + f.id}
                          ref={(el) => {
                            botoes.current[f.id] = el;
                          }}
                          onKeyDown={(e) => navegar(e, f.id)}
                          aria-expanded={ativa}
                          aria-controls={"resp-" + f.id}
                          onClick={() =>
                            setAbertas((antes) =>
                              antes.map((id, i) =>
                                i === coluna ? (id === f.id ? null : f.id) : id,
                              ),
                            )
                          }
                        >
                          {f.question}
                          <span className="sinal-pergunta" aria-hidden="true" />
                        </button>
                      </h4>
                      <div
                        id={"resp-" + f.id}
                        className="resposta"
                        role="region"
                        aria-labelledby={"questao-" + f.id}
                        aria-hidden={!ativa}
                        inert={!ativa}
                      >
                        <div>
                          <p>{f.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Contato({ openBrief, motion }) {
  return (
    <section
      id="contato"
      className="contato sec"
      aria-labelledby="contato-titulo"
    >
      <div className="limite contato-layout">
        <div>
          <Eyebrow>Contato</Eyebrow>
          <h2 id="contato-titulo">Tem uma ideia?</h2>
          <p>
            Conte o que você quer construir. O briefing organiza sua ideia em
            três etapas e deixa o resumo pronto para a conversa.
          </p>
          <div className="contato-acoes">
            <button className="botao azul" onClick={openBrief}>
              Conte seu projeto
            </button>
            <a
              className="contato-whatsapp"
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Conversar no WhatsApp com a WinfraBR: ${CONTACT.display} (abre em nova aba)`}
            >
              <WhatsappLogoIcon size={21} aria-hidden="true" />
              Conversar no WhatsApp
            </a>
          </div>
        </div>
        <Ideia motion={motion} />
      </div>
    </section>
  );
}
export function Rodape({ openBrief, motion, toggleMotion }) {
  return (
    <footer className="rodape">
      <div className="limite">
        <div className="rodape-grid">
          <div className="rodape-assinatura">
            <a
              className="logo-link"
              href="#inicio"
              aria-label="WinfraBR — início"
            >
              <Mark />
            </a>
            <p>
              Sites, sistemas, aplicativos e inteligência artificial sob medida.
            </p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <h2>Explore</h2>
            <a href="#solucoes">Especialidades</a>
            <a href="#clientes">Clientes</a>
            <a href="#metodo">Como trabalhamos</a>
          </nav>
          <nav aria-label="Empresa e contato">
            <h2>WinfraBR</h2>
            <a href="#estudio">Sobre a empresa</a>
            <a href="#duvidas">Perguntas frequentes</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="rodape-conversa">
            <h2>Fale com a gente</h2>
            <a
              className="rodape-whatsapp"
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp da WinfraBR: ${CONTACT.display} (abre em nova aba)`}
            >
              <WhatsappLogoIcon size={18} aria-hidden="true" />
              WhatsApp
            </a>
            <button onClick={openBrief}>Conte seu projeto</button>
          </div>
        </div>
        <div className="rodape-base">
          <span>WinfraBR</span>
          {toggleMotion && (
            <button type="button" className="rodape-movimento" onClick={toggleMotion}>
              {motion ? "Pausar animações" : "Ativar animações"}
            </button>
          )}
          <a href="#inicio">
            Voltar ao início <ArrowUpIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

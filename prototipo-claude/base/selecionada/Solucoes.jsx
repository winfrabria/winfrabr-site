import { useLayoutEffect, useRef, useState } from "react";
import "./selecionada.css";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { servicos } from "./servicos.js";
import { TreinamentoDemo, MentoriaDemo } from "./Aprendizado.jsx";
import { Icon } from "../interface.jsx";
import { SiteDemo, useAncoraPronta } from "./Exemplos.jsx";
import {
  SoftwareDemo,
  AplicativoDemo,
  AutomacaoDemo,
} from "./ProdutosDemo.jsx";
import "./refinamentos.css";
import "./produtos.css";
import "./vitrine.css";
import "./objetos.css";
import "./bancada.css";

const exemplos = {
  sites: {
    Demo: SiteDemo,
    titulo: "Da primeira visita ao orçamento.",
    texto:
      "Criamos sites onde o cliente explora sua oferta, compara opções e pede uma proposta com os detalhes necessários para sua equipe responder.",
    entregas: [
      "Sites institucionais",
      "Páginas de campanha",
      "Lojas e experiências web",
    ],
    acao: "Quero criar um site",
    exemplo: "Site de viagens",
    passos: [
      "Abra o roteiro de viagem.",
      "Mude o número de viajantes em Orçamento.",
      "Orçamento atualizado para o seu grupo.",
    ],
  },
  systems: {
    Demo: SoftwareDemo,
    titulo: "Sua operação em um só lugar.",
    texto:
      "Transformamos planilhas e mensagens soltas em um sistema que organiza pedidos, documentos e prazos. Quem atende vê o histórico. Quem coordena acompanha as pendências.",
    entregas: [
      "Portais e plataformas digitais",
      "Configuradores e ferramentas próprias",
      "Integrações com seus sistemas",
    ],
    acao: "Quero criar um sistema",
    exemplo: "Plataforma de serviços",
    passos: [
      "Agende um atendimento.",
      "Abra a Agenda no menu do sistema.",
      "Agendamento registrado na agenda da equipe.",
    ],
  },
  apps: {
    Demo: AplicativoDemo,
    titulo: "Seu serviço no celular do cliente.",
    texto:
      "Criamos aplicativos para o cliente reservar, acompanhar e consultar tudo pelo celular. Sua equipe recebe os dados no sistema e evita confirmações manuais.",
    entregas: [
      "Aplicativos para seu público",
      "Pedidos, serviços e autoatendimento",
      "Experiências conectadas ao seu sistema",
    ],
    acao: "Quero criar um aplicativo",
    exemplo: "Aplicativo de eventos",
    passos: [
      "Explore o encontro no celular.",
      "Escolha o dia e simule sua reserva.",
      "Ingresso disponível no aplicativo.",
    ],
  },
  ai: {
    Demo: AutomacaoDemo,
    titulo: "A nota bate com o pedido?",
    texto:
      "A IA lê a nota fiscal e identifica os itens do pedido. A automação compara quantidades e preços no seu sistema e destaca as diferenças para a equipe conferir antes do pagamento.",
    entregas: [
      "Leitura de notas e documentos",
      "Conferência com os pedidos de compra",
      "Fila de revisão com o motivo de cada alerta",
    ],
    acao: "Quero automatizar uma rotina",
    exemplo: "Auditor de notas fiscais",
    passos: [
      "Confira uma nota e compare os valores.",
      "Veja o resultado e decida o próximo passo.",
      "Ajuste os tempos para a sua rotina.",
    ],
  },
  training: {
    Demo: TreinamentoDemo,
    titulo: "Sua equipe sabe quando corrigir a IA?",
    texto:
      "Montamos oficinas com tarefas da sua empresa. Em vendas, por exemplo, ensinamos a preparar propostas e detectar condições que a IA inventou antes que cheguem ao cliente.",
    entregas: [
      "Exercícios com as regras de cada área",
      "Instruções prontas para reutilizar",
      "Roteiro de revisão antes do envio",
    ],
    acao: "Quero treinar minha equipe",
    exemplo: "Treinamento em IA",
    passos: [
      "Escolha como responder ao cliente.",
      "Veja a correção ou tente outro exercício.",
      "Leve a instrução para a sua equipe.",
    ],
  },
  mentoring: {
    Demo: MentoriaDemo,
    titulo: "Onde vale investir em IA?",
    texto:
      "Acompanhamos quem precisa decidir onde aplicar IA. Escolhemos uma tarefa, medimos como ela funciona hoje e orientamos um teste antes de você investir em ferramentas ou integrações.",
    entregas: [
      "Prioridades por impacto e esforço",
      "Plano de teste com metas e responsáveis",
      "Recomendação com base nos resultados",
    ],
    acao: "Quero uma mentoria em IA",
    exemplo: "Mentoria em IA",
    passos: [
      "Escolha uma área e veja o plano de teste.",
      "Compare os resultados entre as áreas.",
    ],
  },
};
const solucoes = servicos.map((item) => ({ ...item, ...exemplos[item.id] }));

function Demonstracao({ s, motion }) {
  const modelo = useRef(null);
  useLayoutEffect(() => {
    if (s.id === "apps") return;
    const objeto = modelo.current;
    const palco = objeto.parentElement;
    function ajustar() {
      const css = getComputedStyle(palco);
      const altura =
        palco.clientHeight -
        parseFloat(css.paddingTop) -
        parseFloat(css.paddingBottom);
      const escala =
        window.innerWidth > 800 ? Math.min(1, altura / objeto.offsetHeight) : 1;
      objeto.style.setProperty("--escala", escala);
    }
    const observer = new ResizeObserver(ajustar);
    observer.observe(objeto);
    observer.observe(palco);
    ajustar();
    return () => observer.disconnect();
  }, [s.id]);
  const [passo, avancar] = useState(0);
  const [rodada, setRodada] = useState(0);

  return (
    <div className="se-example-column">
      <div className={"se-example-stage se-example-" + s.id}>
        <div className="modelo" ref={modelo}>
          <s.Demo key={rodada} motion={motion} avancar={avancar} />
          {s.id === "sites" && (
            <div className="base-notebook" aria-hidden="true">
              <i />
              <b />
            </div>
          )}
          {s.id === "systems" && (
            <div className="pe-monitor" aria-hidden="true" />
          )}
        </div>
      </div>
      <div className="legenda-demo">
        <strong>{s.exemplo}</strong>
        <p aria-live="polite">{s.passos[passo]}</p>
        <button
          aria-label="Reiniciar demonstração"
          title="Reiniciar demonstração"
          onClick={() => {
            avancar(0);
            setRodada((n) => n + 1);
          }}
        >
          <Icon name="rotate" size={19} />
        </button>
      </div>
    </div>
  );
}

function indiceNaUrl() {
  return solucoes.findIndex((item) => item.ancora === location.hash.slice(1));
}

export function Solucoes({ tema, openBrief, motion }) {
  useAncoraPronta();
  const [ativo, setAtivo] = useState(() => Math.max(0, indiceNaUrl()));
  const tabs = useRef([]);
  const s = solucoes[ativo];

  useLayoutEffect(() => {
    function abrirServico() {
      const indice = indiceNaUrl();
      if (indice < 0) return;
      setAtivo(indice);
      tabs.current[indice]?.focus({ preventScroll: true });
      if (window.innerWidth > 800)
        tabs.current[indice]
          ?.closest("section")
          ?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    abrirServico();
    window.addEventListener("hashchange", abrirServico);
    return () => window.removeEventListener("hashchange", abrirServico);
  }, []);

  function selecionar(indice) {
    setAtivo(indice);
    const url = "#" + solucoes[indice].ancora;
    if (location.hash === url) return;
    // Trocar de aba mantém um único ponto de retorno no histórico.
    if (indiceNaUrl() >= 0 || location.hash === "#solucoes") {
      history.replaceState(history.state, "", url);
    } else {
      history.pushState(null, "", url);
    }
  }

  function teclado(e, i) {
    const total = solucoes.length;
    const colunas = tabs.current.findIndex(
      (tab) => tab.offsetTop !== tabs.current[0].offsetTop,
    );
    const n = {
      ArrowDown: colunas > 0 ? (i + colunas) % total : undefined,
      ArrowUp: colunas > 0 ? (i + total - colunas) % total : undefined,
      ArrowRight: (i + 1) % total,
      ArrowLeft: (i + total - 1) % total,
      Home: 0,
      End: total - 1,
    }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    selecionar(n);
    tabs.current[n]?.focus();
  }
  return (
    <section
      id="solucoes"
      className="se-solucoes"
      data-theme={tema}
      aria-labelledby="se-sol-title"
    >
      <div className="se-section-inner">
        <header className="se-section-heading">
          <div>
            <span className="se-kicker">Soluções</span>
            <h2 id="se-sol-title">
              Experimente <em>na prática.</em>
            </h2>
          </div>
          <p>Escolha um serviço e teste a solução com dados fictícios.</p>
        </header>
        <div
          className="se-tabs"
          role="tablist"
          aria-label="Soluções da WinfraBR"
        >
          {solucoes.map((item, i) => (
            <button
              key={item.id}
              id={item.ancora}
              ref={(el) => (tabs.current[i] = el)}
              role="tab"
              aria-selected={ativo === i}
              aria-controls={"se-panel-" + item.id}
              tabIndex={ativo === i ? 0 : -1}
              onClick={() => selecionar(i)}
              onKeyDown={(e) => teclado(e, i)}
            >
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={item.desenho} />
              </svg>
              <strong>{item.nome}</strong>
            </button>
          ))}
        </div>
        {solucoes.map((item, i) => (
          <div
            key={item.id}
            id={"se-panel-" + item.id}
            role="tabpanel"
            aria-labelledby={item.ancora}
            hidden={ativo !== i}
            tabIndex={0}
          >
            {ativo === i && (
              <div className="se-solution-panel" key={item.id}>
                <div className="se-solution-copy">
                  <div className="nome-servico">{s.nome}</div>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                  <ul>
                    {s.entregas.map((e) => (
                      <li key={e}>
                        <Icon name="check" size={18} />
                        {e}
                      </li>
                    ))}
                  </ul>
                  <button
                    className="se-project-link"
                    onClick={() => openBrief(s.id)}
                  >
                    {s.acao}
                    <ArrowUpRightIcon size={22} />
                  </button>
                </div>
                <Demonstracao s={s} motion={motion} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

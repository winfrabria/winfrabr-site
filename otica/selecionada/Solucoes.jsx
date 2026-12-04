import { useRef, useState } from "react";
import "./selecionada.css";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { SiteDemo, useAncoraPronta } from "./Exemplos.jsx";
import {
  SoftwareDemo,
  AplicativoDemo,
  AutomacaoDemo,
} from "./ProdutosDemo.jsx";
import "./refinamentos.css";
import "./produtos.css";

const solucoes = [
  {
    id: "sites",
    aba: "Sites",
    titulo: "Sites que representam.",
    texto:
      "Sua marca bem apresentada, com conteúdo claro e uma experiência que funciona em qualquer tela.",
    entregas: [
      "Sites institucionais",
      "Páginas de campanha",
      "Lojas e experiências web",
    ],
    acao: "Quero criar um site",
    exemplo: "Site de viagens · exemplo interativo",
    dica: "Abra o roteiro para explorar a página.",
  },
  {
    id: "systems",
    aba: "Software sob medida",
    titulo: "Software que se adapta.",
    texto:
      "Transformamos as regras do seu negócio em uma ferramenta própria. Para clientes, parceiros ou equipe, com as funções de que você precisa.",
    entregas: [
      "Portais e plataformas digitais",
      "Configuradores e ferramentas próprias",
      "Integrações com seus sistemas",
    ],
    acao: "Quero criar um software",
    exemplo: "Plataforma de serviços · exemplo interativo",
    dica: "Abra uma solicitação e experimente agendar o atendimento.",
  },
  {
    id: "apps",
    aba: "Aplicativos",
    titulo: "Perto de quem usa.",
    texto:
      "Seu serviço no celular de quem precisa dele. Criamos aplicativos com jornadas claras, informações úteis e funções conectadas ao seu negócio.",
    entregas: [
      "Aplicativos para seu público",
      "Pedidos, serviços e autoatendimento",
      "Experiências conectadas ao seu sistema",
    ],
    acao: "Quero criar um aplicativo",
    exemplo: "Aplicativo de eventos · exemplo interativo",
    dica: "Explore um encontro e simule a reserva pelo aplicativo.",
  },
  {
    id: "ai",
    aba: "IA e automações",
    titulo: "Menos tarefas repetidas.",
    texto:
      "Conectamos ferramentas, organizamos informações e usamos IA quando ela ajuda a resolver uma necessidade real.",
    entregas: [
      "Leitura e organização de documentos",
      "Assistentes com contexto do negócio",
      "Rotinas entre sistemas",
    ],
    acao: "Quero automatizar uma rotina",
    exemplo: "Automação de atendimento · simulação",
    dica: "Escolha o assunto e acompanhe a mensagem virar uma ação.",
  },
];

export function Solucoes({ tema, openBrief, motion }) {
  useAncoraPronta();
  const [ativo, setAtivo] = useState(0),
    tabs = useRef([]),
    s = solucoes[ativo];
  function teclado(e, i) {
    const n = {
      ArrowRight: (i + 1) % 4,
      ArrowLeft: (i + 3) % 4,
      Home: 0,
      End: 3,
    }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    setAtivo(n);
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
            <span className="se-kicker">O QUE CRIAMOS</span>
            <h2 id="se-sol-title">
              O que a sua
              <br />
              ideia pode ser.
            </h2>
          </div>
          <p>
            Do primeiro contato à experiência
            <br className="se-desktop-break" /> de quem usa.
          </p>
        </header>
        <div
          className="se-tabs"
          role="tablist"
          aria-label="Soluções da WinfraBR"
        >
          {solucoes.map((item, i) => (
            <button
              key={item.id}
              id={"se-tab-" + item.id}
              ref={(el) => (tabs.current[i] = el)}
              role="tab"
              aria-selected={ativo === i}
              aria-controls={"se-panel-" + item.id}
              tabIndex={ativo === i ? 0 : -1}
              onClick={() => setAtivo(i)}
              onKeyDown={(e) => teclado(e, i)}
            >
              <span>0{i + 1}</span>
              <strong>{item.aba}</strong>
              <ArrowUpRightIcon size={22} />
            </button>
          ))}
        </div>
        {solucoes.map((item, i) => (
          <div
            key={item.id}
            id={"se-panel-" + item.id}
            role="tabpanel"
            aria-labelledby={"se-tab-" + item.id}
            hidden={ativo !== i}
            tabIndex={0}
          >
            {ativo === i && (
              <div className="se-solution-panel" key={item.id}>
                <div className="se-solution-copy">
                  <span className="se-count">0{i + 1} / 04</span>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                  <ul>
                    {s.entregas.map((e) => (
                      <li key={e}>{e}</li>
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
                <div className="se-example-column">
                  <div className={"se-example-stage se-example-" + s.id}>
                    {s.id === "sites" ? (
                      <SiteDemo />
                    ) : s.id === "systems" ? (
                      <SoftwareDemo />
                    ) : s.id === "apps" ? (
                      <AplicativoDemo />
                    ) : (
                      <AutomacaoDemo motion={motion} />
                    )}
                  </div>
                  <div className="se-example-caption">
                    <span>{s.exemplo}</span>
                    <span>{s.dica}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        <p className="se-example-disclaimer">
          Exemplos demonstrativos, sem relação com os projetos dos nossos
          clientes.
        </p>
      </div>
    </section>
  );
}

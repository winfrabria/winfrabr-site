import { useRef, useState } from "react";
import "./selecionada.css";
import "./refinamentos.css";
import "./produtos.css";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/csr/ChatCircleText";
import { CursorClickIcon } from "@phosphor-icons/react/dist/csr/CursorClick";
import { CodeIcon } from "@phosphor-icons/react/dist/csr/Code";
import { PlantIcon } from "@phosphor-icons/react/dist/csr/Plant";
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText";
import { PortalDemo, useAncoraPronta } from "./Exemplos.jsx";
import { PrototipoDemo, EvolucaoDemo } from "./EtapasDemo.jsx";

const etapas = [
  {
    nome: "Entender",
    icone: ChatCircleTextIcon,
    resumo: "O contexto antes das telas.",
    titulo: "Primeiro, o que precisa mudar?",
    texto:
      "Conversamos sobre quem vai usar, o que precisa funcionar e quais são as prioridades. O resultado é uma direção clara para o projeto.",
    entrega: "Uma definição do que vamos construir.",
  },
  {
    nome: "Prototipar",
    icone: CursorClickIcon,
    resumo: "Você experimenta antes.",
    titulo: "Ver, clicar e ajustar juntos.",
    texto:
      "Transformamos a ideia em telas navegáveis. Você avalia a experiência, testa o caminho e ajuda a ajustar os detalhes antes do desenvolvimento.",
    entrega: "Um protótipo para avaliar com sua equipe.",
  },
  {
    nome: "Desenvolver",
    icone: CodeIcon,
    resumo: "A experiência ganha função.",
    titulo: "Da tela para o funcionamento.",
    texto:
      "Construímos as funções e integrações em entregas acompanháveis. Testamos os caminhos de uso e revisamos o produto com você.",
    entrega: "Uma versão funcionando para testar.",
  },
  {
    nome: "Evoluir",
    icone: PlantIcon,
    resumo: "O uso aponta o próximo passo.",
    titulo: "Colocar em uso. Aprender. Evoluir.",
    texto:
      "Preparamos a entrega, orientamos a equipe e avaliamos o que o uso real pede. Os próximos ajustes são combinados conforme a necessidade.",
    entrega: "Uma entrega orientada e próximos passos definidos.",
  },
];

export function MetodoRefinado({ openBrief }) {
  useAncoraPronta();
  const [etapa, setEtapa] = useState(0),
    refs = useRef([]),
    atual = etapas[etapa];
  function teclado(e, i) {
    const next = {
      ArrowDown: (i + 1) % 4,
      ArrowRight: (i + 1) % 4,
      ArrowUp: (i + 3) % 4,
      ArrowLeft: (i + 3) % 4,
      Home: 0,
      End: 3,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setEtapa(next);
    refs.current[next]?.focus();
  }
  return (
    <section
      id="metodo"
      className="se-method sr-method"
      aria-labelledby="se-method-title"
    >
      <div className="se-section-inner">
        <header className="se-method-heading">
          <div>
            <span className="se-kicker">COMO TRABALHAMOS</span>
            <h2 id="se-method-title">Um projeto por dentro.</h2>
          </div>
          <p>
            Você acompanha as decisões.
            <br />A gente constrói com você.
          </p>
        </header>
        <div className="se-method-layout">
          <div className="se-method-navigation">
            <div
              role="tablist"
              aria-label="Etapas de como trabalhamos"
              aria-orientation="horizontal"
            >
              {etapas.map((e, i) => (
                <button
                  role="tab"
                  key={e.nome}
                  id={"se-step-" + i}
                  aria-controls={"se-step-panel-" + i}
                  aria-selected={etapa === i}
                  tabIndex={etapa === i ? 0 : -1}
                  ref={(el) => (refs.current[i] = el)}
                  onClick={() => setEtapa(i)}
                  onKeyDown={(ev) => teclado(ev, i)}
                >
                  <span className="se-step-index">0{i + 1}</span>
                  <div>
                    <strong>{e.nome}</strong>
                    <span>{e.resumo}</span>
                  </div>
                  <e.icone size={23} />
                </button>
              ))}
            </div>
          </div>
          <div className="se-method-detail">
            {etapas.map((e, i) => (
              <div
                key={e.nome}
                role="tabpanel"
                hidden={etapa !== i}
                id={"se-step-panel-" + i}
                aria-labelledby={"se-step-" + i}
                tabIndex={0}
              >
                {etapa === i && (
                  <>
                    <div className="se-method-description">
                      <span className="sr-stage-count">
                        ETAPA 0{i + 1} / 04
                      </span>
                      <h3>{atual.titulo}</h3>
                      <p>{atual.texto}</p>
                      <div className="se-deliverable">
                        <span>VOCÊ RECEBE</span>
                        <strong>{atual.entrega}</strong>
                      </div>
                      <button
                        className="se-method-cta"
                        onClick={() => openBrief()}
                      >
                        Vamos conversar sobre sua ideia
                      </button>
                    </div>
                    <div className={"se-method-example se-method-example-" + i}>
                      <div className="se-method-example-label">
                        <span>
                          {
                            [
                              "DESCOBERTA / CONTEXTO",
                              "PROTÓTIPO / EXPERIÊNCIA",
                              "PRODUTO / FUNCIONAMENTO",
                              "EVOLUÇÃO / PRÓXIMA VERSÃO",
                            ][i]
                          }
                        </span>
                        <span>Exemplo demonstrativo</span>
                      </div>
                      {i === 0 ? (
                        <div className="se-project-brief">
                          <div className="se-brief-heading">
                            <FileTextIcon size={27} />
                            <span>O ponto de partida</span>
                          </div>
                          <blockquote>
                            “Quero que meu cliente encontre as entregas e dê o
                            retorno em um só lugar.”
                          </blockquote>
                          <dl>
                            <div>
                              <dt>Quem usa</dt>
                              <dd>O cliente e a equipe do projeto.</dd>
                            </div>
                            <div>
                              <dt>O que precisa fazer</dt>
                              <dd>
                                Ver arquivos, pedir ajustes e aprovar uma
                                versão.
                              </dd>
                            </div>
                            <div>
                              <dt>Primeira entrega</dt>
                              <dd>
                                Uma página de projeto com revisão de entregas.
                              </dd>
                            </div>
                          </dl>
                        </div>
                      ) : i === 1 ? (
                        <div className="se-method-product">
                          <PrototipoDemo />
                          <p>
                            Experimente o caminho entre a lista e a revisão.
                          </p>
                        </div>
                      ) : i === 2 ? (
                        <div className="se-method-product">
                          <PortalDemo prefix="desenvolvimento" />
                          <p>
                            Aprovar e pedir ajustes mudam o estado desta
                            demonstração.
                          </p>
                        </div>
                      ) : (
                        <EvolucaoDemo />
                      )}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

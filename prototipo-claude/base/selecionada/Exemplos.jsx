import { useLayoutEffect, useRef, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { MapPinIcon } from "@phosphor-icons/react/dist/csr/MapPin";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank";
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/csr/ChatCircleText";
import costa from "../estudos/midia/costa.webp";

// Reposiciona uma âncora somente depois que as duas seções adiadas
// substituem seus espaços reservados e têm a altura definitiva.
export function useAncoraPronta() {
  useLayoutEffect(() => {
    const destino = document.getElementById(location.hash.slice(1));
    if (destino && !document.querySelector(".se-loading-section")) {
      const alvo =
        window.innerWidth > 800 && destino.closest(".se-tabs")
          ? destino.closest("section")
          : destino;
      alvo.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, []);
}

export function Janela({ nome, children, className = "" }) {
  return (
    <div className={"se-browser " + className}>
      <div className="se-browser-bar">
        <span aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{nome}</span>
        <span aria-hidden="true">·</span>
      </div>
      {children}
    </div>
  );
}

export function SiteDemo({ avancar }) {
  const [roteiro, setRoteiro] = useState(false);
  const [dia, setDia] = useState(0);
  const [pessoas, setPessoas] = useState(2);
  const planos = [
    [
      "Trilha das falésias",
      "Pela manhã, siga a trilha até o mirante. À tarde, faça uma pausa na enseada.",
    ],
    [
      "Um dia junto ao mar",
      "Comece com um passeio de barco e termine com um almoço na vila de pescadores.",
    ],
  ];
  const origem = useRef(null),
    painel = useRef(null);
  useLayoutEffect(() => {
    if (roteiro) painel.current?.focus({ preventScroll: true });
  }, [roteiro]);
  function fecharRoteiro() {
    setRoteiro(false);
    origem.current?.focus({ preventScroll: true });
  }
  function alternarRoteiro(event) {
    if (roteiro) fecharRoteiro();
    else {
      origem.current = event.currentTarget;
      setRoteiro(true);
      avancar(1);
    }
  }
  return (
    <Janela nome="maré · viagens com tempo" className="se-site-demo rv-travel">
      <div className="se-demo-nav">
        <b className="se-mare">maré.</b>
        <span>VIAGENS COM TEMPO</span>
        <button
          onClick={alternarRoteiro}
          aria-expanded={roteiro}
          aria-controls="se-roteiro"
        >
          {roteiro ? "Ver a paisagem" : "Explore a costa"} <ArrowUpRightIcon />
        </button>
      </div>
      <div className="se-travel-picture" data-dia={roteiro ? dia : "capa"}>
        <img src={costa} alt="Enseada com falésias e mar azul" />
        <div className="se-travel-copy" inert={roteiro}>
          <span>MENOS PRESSA. MAIS MUNDO.</span>
          <h4>
            Há lugares que
            <br />
            <em>ficam na gente.</em>
          </h4>
          <button
            onClick={alternarRoteiro}
            aria-expanded={roteiro}
            aria-controls="se-roteiro"
          >
            {roteiro ? "Voltar à paisagem" : "Conhecer o roteiro"}{" "}
            <ArrowUpRightIcon />
          </button>
        </div>
        {roteiro && (
          <div
            className="se-itinerary"
            id="se-roteiro"
            ref={painel}
            role="region"
            aria-label="Roteiro da costa"
            tabIndex={-1}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.stopPropagation();
                fecharRoteiro();
              }
            }}
          >
            <div className="mare-abas">
              {["Dia 1", "Dia 2", "Orçamento"].map((label, i) => (
                <button
                  key={label}
                  aria-pressed={dia === i}
                  onClick={() => setDia(i)}
                >
                  {label}
                </button>
              ))}
            </div>
            {dia < 2 ? (
              <>
                <h5>{planos[dia][0]}</h5>
                <p>{planos[dia][1]}</p>
                <div>
                  <span>
                    <MapPinIcon /> Litoral, saída de manhã
                  </span>
                </div>
                <button
                  className="mare-proximo"
                  onClick={() => setDia(dia + 1)}
                >
                  {dia ? "Simular orçamento" : "Explorar o dia 2"}{" "}
                  <ArrowUpRightIcon />
                </button>
              </>
            ) : (
              <>
                <h5>Quem vai viajar?</h5>
                <div className="mare-contador">
                  <button
                    disabled={pessoas === 1}
                    aria-label="Remover viajante"
                    onClick={() => {
                      setPessoas(pessoas - 1);
                      avancar(2);
                    }}
                  >
                    −
                  </button>
                  {pessoas} {pessoas === 1 ? "pessoa" : "pessoas"}
                  <button
                    disabled={pessoas === 8}
                    aria-label="Adicionar viajante"
                    onClick={() => {
                      setPessoas(pessoas + 1);
                      avancar(2);
                    }}
                  >
                    +
                  </button>
                </div>
                <p>Dois dias de passeios · R$ 480 por pessoa</p>
                <strong aria-live="polite">
                  Total estimado · R$ {(pessoas * 480).toLocaleString("pt-BR")}
                </strong>
                <small>Preços fictícios. Nenhuma reserva será feita.</small>
              </>
            )}
            <button className="mare-fechar" onClick={fecharRoteiro}>
              Fechar roteiro
            </button>
          </div>
        )}
      </div>
      <div className="rv-travel-selection">
        <span className="rv-travel-number">01 /</span>
        <div>
          <small>ROTEIRO DE DOIS DIAS</small>
          <strong>Um fim de semana na costa.</strong>
        </div>
        <div className="rv-travel-duration">
          <CalendarBlankIcon />
          <span>
            2 dias
            <br />
            <small aria-live="polite">
              R$ {(pessoas * 480).toLocaleString("pt-BR")} · {pessoas}{" "}
              {pessoas === 1 ? "pessoa" : "pessoas"}
            </small>
          </span>
        </div>
        <button
          onClick={(event) => {
            setDia(2);
            if (!roteiro) alternarRoteiro(event);
            else painel.current?.focus({ preventScroll: true });
          }}
          aria-controls="se-roteiro"
          aria-label="Simular orçamento da viagem"
        >
          <ArrowUpRightIcon />
        </button>
      </div>
    </Janela>
  );
}

export function PortalDemo({ prefix = "solucao", prototipo = false }) {
  const [conversa, setConversa] = useState(false);
  const [status, setStatus] = useState("revisao"),
    [comentario, setComentario] = useState("");
  const conteudo = useRef(null),
    estadoAnterior = useRef(status);
  useLayoutEffect(() => {
    if (estadoAnterior.current === status) return;
    estadoAnterior.current = status;
    const seletor =
      status === "comentando"
        ? "textarea"
        : status === "revisao"
          ? ".se-portal-actions button"
          : ".se-portal-result";
    conteudo.current?.querySelector(seletor)?.focus({ preventScroll: true });
  }, [status]);
  return (
    <Janela nome="nexo · portal do cliente" className="se-portal-demo">
      <div className="se-portal-layout">
        <aside>
          <b>
            nexo<span>®</span>
          </b>
          <button aria-pressed={!conversa} onClick={() => setConversa(false)}>
            <FileTextIcon /> Meu projeto
          </button>
          <button aria-pressed={conversa} onClick={() => setConversa(true)}>
            <ChatCircleTextIcon /> Conversas
          </button>
          <div>
            MC
            <small>
              Marina
              <br />
              Cliente de exemplo
            </small>
          </div>
        </aside>
        {conversa ? (
          <div className="conversa-portal">
            <h4>Conversas</h4>
            <p>
              <strong>Equipe do projeto</strong> A versão 02 do guia está
              pronta. Pode conferir e nos dar um retorno?
            </p>
            {status === "aprovado" || status === "ajuste" ? (
              <p>
                <strong>Marina</strong>
                {status === "aprovado" ? "Aprovei a versão 02." : comentario}
              </p>
            ) : (
              <small>A aprovação ou o ajuste vai aparecer aqui.</small>
            )}
            <button onClick={() => setConversa(false)}>
              Voltar ao projeto <ArrowUpRightIcon />
            </button>
          </div>
        ) : (
          <div className="se-portal-content" ref={conteudo}>
            <div className="se-portal-head">
              <span>MEU PROJETO</span>
              <span className={"se-state se-state-" + status}>
                {status === "aprovado"
                  ? "Versão aprovada"
                  : status === "ajuste"
                    ? "Ajuste solicitado"
                    : "Aguardando você"}
              </span>
            </div>
            <h4>
              Uma entrega.
              <br />
              Sua próxima decisão.
            </h4>
            <p>Confira a versão e dê seu retorno no mesmo lugar.</p>
            <div className="se-delivery">
              <div className="se-delivery-thumb">
                <FileTextIcon aria-hidden="true" />
              </div>
              <div>
                <small>PARA SUA REVISÃO</small>
                <strong>Guia de identidade</strong>
                <span>Versão 02 · Documento</span>
              </div>
              <FileTextIcon size={22} />
            </div>
            {status === "comentando" ? (
              <form
                className="se-comment"
                onSubmit={(e) => {
                  e.preventDefault();
                  const campo = e.currentTarget.querySelector("textarea");
                  campo.setCustomValidity(
                    comentario.trim()
                      ? ""
                      : "Descreva o ajuste antes de salvar.",
                  );
                  if (e.currentTarget.reportValidity()) setStatus("ajuste");
                }}
              >
                <label htmlFor={prefix + "-comentario"}>
                  O que você gostaria de ajustar?
                </label>
                <textarea
                  id={prefix + "-comentario"}
                  value={comentario}
                  onChange={(e) => {
                    e.target.setCustomValidity("");
                    setComentario(e.target.value);
                  }}
                  maxLength={240}
                  required
                  placeholder="Ex.: aumentar o contraste das cores."
                />
                <div>
                  <button className="se-mini-primary" type="submit">
                    Salvar no exemplo
                  </button>
                  <button type="button" onClick={() => setStatus("revisao")}>
                    Cancelar
                  </button>
                </div>
              </form>
            ) : status === "aprovado" || status === "ajuste" ? (
              <div className="se-portal-result" role="status" tabIndex={-1}>
                <CheckIcon size={21} />
                <div>
                  <strong>
                    {status === "aprovado"
                      ? "A equipe já sabe o próximo passo."
                      : "Seu ajuste ficou junto da entrega."}
                  </strong>
                  <span>
                    {status === "aprovado"
                      ? "Aprovação apenas nesta demonstração."
                      : "Comentário salvo somente nesta prévia."}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setStatus("revisao");
                    setComentario("");
                  }}
                >
                  Desfazer
                </button>
              </div>
            ) : (
              <div className="se-portal-actions">
                <button
                  className="se-mini-primary"
                  onClick={() => setStatus("aprovado")}
                >
                  <CheckIcon /> Aprovar versão
                </button>
                <button onClick={() => setStatus("comentando")}>
                  Pedir um ajuste
                </button>
              </div>
            )}
            <div className="se-portal-foot">
              <span>
                {prototipo
                  ? "Protótipo para experimentar e avaliar."
                  : "Documentos, decisões e histórico reunidos."}
              </span>
              <small>Exemplo interativo</small>
            </div>
          </div>
        )}
      </div>
    </Janela>
  );
}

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
      destino.scrollIntoView({ block: "start", behavior: "instant" });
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

export function SiteDemo() {
  const [roteiro, setRoteiro] = useState(false);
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
      <div className="se-travel-picture">
        <img src={costa} alt="Enseada com falésias e mar azul" />
        <div className="se-travel-copy">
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
            <span>UM FIM DE SEMANA NA COSTA</span>
            <h5>Tempo para estar presente.</h5>
            <p>
              Caminhada pelas falésias, uma pausa à beira-mar e descobertas pelo
              caminho.
            </p>
            <div>
              <span>
                <CalendarBlankIcon /> 2 dias
              </span>
              <span>
                <MapPinIcon /> Costa de Portugal
              </span>
            </div>
            <small>Roteiro ilustrativo, sem reserva ou compra.</small>
            <button onClick={fecharRoteiro}>Fechar roteiro</button>
          </div>
        )}
      </div>
      <div className="rv-travel-selection">
        <span className="rv-travel-number">01 /</span>
        <div>
          <small>NOSSA ESCOLHA PARA DESACELERAR</small>
          <strong>Um fim de semana na costa.</strong>
        </div>
        <div className="rv-travel-duration">
          <CalendarBlankIcon />
          <span>
            2 dias
            <br />
            <small>no seu tempo</small>
          </span>
        </div>
        <button
          onClick={alternarRoteiro}
          aria-expanded={roteiro}
          aria-controls="se-roteiro"
          aria-label="Explorar roteiro da costa"
        >
          <ArrowUpRightIcon />
        </button>
      </div>
    </Janela>
  );
}

export function PortalDemo({ prefix = "solucao", prototipo = false }) {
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
          <span className="se-portal-current">
            <FileTextIcon /> Meu projeto
          </span>
          <span>
            <ChatCircleTextIcon /> Conversas
          </span>
          <div>
            MC
            <small>
              Marina
              <br />
              Cliente de exemplo
            </small>
          </div>
        </aside>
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
                  comentario.trim() ? "" : "Descreva o ajuste antes de salvar.",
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
      </div>
    </Janela>
  );
}

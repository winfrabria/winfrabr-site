import { useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { CursorClickIcon } from "@phosphor-icons/react/dist/csr/CursorClick";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/csr/ChatCircleText";
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";

export function PrototipoDemo() {
  const [detalhe, setDetalhe] = useState(false);
  return (
    <div className="rv-design-tool">
      <header>
        <span>
          <span className="rv-design-mark">✳</span> Nexo / Protótipo
        </span>
        <span>Fluxo de aprovação</span>
      </header>
      <div className="rv-design-canvas">
        <div className="rv-design-step-label">
          <span>01 · Encontrar a entrega</span>
          <ArrowRightIcon />
          <span>02 · Dar o retorno</span>
        </div>
        <div className="rv-wire-frames" data-detail={detalhe}>
          <div className="rv-wire-frame rv-wire-list">
            <div className="rv-wire-navbar">
              <b>nexo</b>
              <span>Meu projeto</span>
            </div>
            <h4>Entregas</h4>
            <div className="rv-wire-subtitle" />
            <div className="rv-wire-file">
              <FileTextIcon />
              <span>
                Guia de identidade<small>Pronto para sua revisão</small>
              </span>
            </div>
            <div className="rv-wire-placeholder" />
            <button onClick={() => setDetalhe(true)} aria-pressed={detalhe}>
              Ver entrega
              <CursorClickIcon />
            </button>
            <small>Tela de listagem</small>
          </div>
          <div className="rv-wire-connector" aria-hidden="true">
            <ArrowRightIcon />
          </div>
          <div className="rv-wire-frame rv-wire-detail">
            <div className="rv-wire-navbar">
              <b>nexo</b>
              <span>Entrega 01</span>
            </div>
            <h4>Guia de identidade</h4>
            <div className="rv-wire-preview">
              <FileTextIcon />
              <span>Prévia do documento</span>
            </div>
            <div className="rv-wire-actions">
              <span>Aprovar</span>
              <span>Pedir ajuste</span>
            </div>
            <small>Tela de revisão</small>
          </div>
        </div>
        <div className="rv-design-feedback">
          <ChatCircleTextIcon />
          <p>
            {detalhe
              ? "Agora o cliente pode revisar e dar o retorno."
              : "O caminho é claro antes de escrever o código."}
          </p>
          <button onClick={() => setDetalhe(!detalhe)}>
            {detalhe ? "Voltar ao início" : "Experimentar fluxo"}
            <ArrowRightIcon />
          </button>
        </div>
      </div>
      <footer>
        <span>Estrutura, navegação e decisões.</span>
        <span>Protótipo ilustrativo</span>
      </footer>
    </div>
  );
}

export function EvolucaoDemo() {
  const [melhoria, setMelhoria] = useState(false),
    [busca, setBusca] = useState("");
  const documentos = [
    "Guia de identidade",
    "Referências visuais",
    "Resumo do projeto",
  ];
  const resultados = documentos.filter((d) =>
    d.toLocaleLowerCase("pt-BR").includes(busca.toLocaleLowerCase("pt-BR")),
  );
  return (
    <div className="rv-evolution">
      <div className="rv-feedback-card">
        <span className="rv-avatar">MC</span>
        <div>
          <small>UM RETORNO DE QUEM USA · EXEMPLO</small>
          <blockquote>
            “Como encontro um arquivo antigo sem procurar um por um?”
          </blockquote>
        </div>
      </div>
      <div className="rv-evolution-connection">
        <span />
        <ArrowRightIcon />
        <small>Uma necessidade vira uma melhoria.</small>
        <span />
      </div>
      <div className="rv-release">
        <header>
          <b>
            nexo <span>/ Meus arquivos</span>
          </b>
          <span className="rv-version">
            {melhoria ? "Versão 1.1" : "Versão 1.0"}
          </span>
        </header>
        <div className="rv-release-content">
          {melhoria ? (
            <label className="rv-file-search">
              <MagnifyingGlassIcon />
              <input
                type="search"
                placeholder="Buscar um arquivo…"
                aria-label="Buscar arquivo na demonstração"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
              <span>NOVO</span>
            </label>
          ) : (
            <div className="rv-files-heading">
              <strong>Arquivos compartilhados</strong>
              <small>3 arquivos no projeto</small>
            </div>
          )}
          <div className="rv-file-results" aria-live="polite">
            {resultados.length ? (
              resultados.map((d) => (
                <div key={d}>
                  <FileTextIcon />
                  <span>
                    {d}
                    <small>
                      Documento · Versão {documentos.indexOf(d) + 1}
                    </small>
                  </span>
                  <CheckIcon />
                </div>
              ))
            ) : (
              <p>Nenhum arquivo encontrado.</p>
            )}
          </div>
        </div>
        <footer>
          <span>
            {melhoria
              ? "Busca por nome, disponível na prévia."
              : "A melhoria parte de uma dificuldade real."}
          </span>
          <button
            onClick={() => {
              setMelhoria(!melhoria);
              setBusca("");
            }}
          >
            {melhoria ? "Ver versão anterior" : "Ver melhoria"}
            <ArrowRightIcon />
          </button>
        </footer>
      </div>
    </div>
  );
}

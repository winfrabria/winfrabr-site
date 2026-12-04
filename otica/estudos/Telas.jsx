import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/dist/csr/PaperPlaneTilt";
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText";
import { SparkleIcon } from "@phosphor-icons/react/dist/csr/Sparkle";
import { QrCodeIcon } from "@phosphor-icons/react/dist/csr/QrCode";
import { MapPinIcon } from "@phosphor-icons/react/dist/csr/MapPin";
import costa from "./midia/costa.webp";
export {
  ArrowUpRightIcon as Seta,
  ArrowRightIcon as Avancar,
  PlusIcon as Mais,
};

function Barra({ children }) {
  return (
    <div className="nt-browser-bar">
      <span aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <small>{children}</small>
      <span aria-hidden="true">
        <PlusIcon size={11} />
      </span>
    </div>
  );
}
export function SiteExemplo({ interativo = false }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div className="nt-tela nt-site">
      <Barra>maré · viagens com tempo</Barra>
      <div className="nt-site-nav">
        <b>maré.</b>
        <span>Destinos &nbsp; &nbsp; Sobre nós</span>
        <span>
          Encontre seu lugar <ArrowUpRightIcon />
        </span>
      </div>
      <div className="nt-site-foto">
        <img
          src={costa}
          alt="Enseada com falésias e mar azul no exemplo de site de viagens"
        />
        <div className="nt-site-copy">
          <small>O MUNDO, NO SEU TEMPO.</small>
          <h4>
            Há lugares que
            <br />
            ficam na gente.
          </h4>
          {interativo ? (
            <button type="button" onClick={() => setAberto(!aberto)}>
              {aberto ? "Voltar à paisagem" : "Conhecer a experiência"}{" "}
              <ArrowUpRightIcon />
            </button>
          ) : (
            <span>
              Explore a costa <ArrowUpRightIcon />
            </span>
          )}
        </div>
      </div>
      <div
        className="nt-site-bottom"
        aria-live={interativo ? "polite" : undefined}
      >
        <span>
          {aberto ? "Costa de Portugal" : "Viajar para estar presente."}
        </span>
        <small>
          {aberto
            ? "Caminhadas à beira-mar, trilhas e tempo livre."
            : "Paisagens, encontros e novas histórias."}
        </small>
        <span>01 — 04</span>
      </div>
    </div>
  );
}
export function SoftwareExemplo({ interativo = false }) {
  const [aprovado, setAprovado] = useState(false);
  return (
    <div className="nt-tela nt-software">
      <Barra>nexo · espaço do cliente</Barra>
      <div className="nt-software-wrap">
        <aside>
          <b>
            nexo<span>®</span>
          </b>
          <span className="nt-side-active">Meu projeto</span>
          <span>Biblioteca</span>
          <span>
            Conversas <i>2</i>
          </span>
          <span>Equipe</span>
          <div className="nt-user">
            <i>MC</i>
            <span>
              Marina Costa<small>Cliente · exemplo</small>
            </span>
          </div>
        </aside>
        <div className="nt-project">
          <div className="nt-project-top">
            <span>Projeto / Identidade digital</span>
            <span>MC &nbsp; JP</span>
          </div>
          <h4>
            Um lugar para
            <br />
            construir juntos.
          </h4>
          <p>
            Veja as entregas, compartilhe ideias e acompanhe o próximo passo.
          </p>
          <div className="nt-delivery">
            <div className="nt-delivery-art">
              <span>
                ESTÚDIO
                <br />
                <b>FORMA.</b>
              </span>
              <div>
                Identidade
                <br />
                digital <ArrowUpRightIcon />
              </div>
            </div>
            <div className="nt-delivery-copy">
              <span>PARA SUA REVISÃO</span>
              <strong>Página inicial — v.02</strong>
              <p>A nova direção do site está pronta para você avaliar.</p>
              {interativo ? (
                <button onClick={() => setAprovado(!aprovado)}>
                  {aprovado ? <CheckIcon /> : <ArrowUpRightIcon />}
                  {aprovado ? "Aprovado · desfazer" : "Aprovar esta versão"}
                </button>
              ) : (
                <span className="nt-mini-cta">
                  Abrir apresentação <ArrowUpRightIcon />
                </span>
              )}
            </div>
          </div>
          <div
            className="nt-activity"
            aria-live={interativo ? "polite" : undefined}
          >
            <CheckIcon />
            {aprovado
              ? "Sua aprovação foi registrada nesta demonstração."
              : "Protótipo compartilhado com a equipe."}
          </div>
        </div>
      </div>
    </div>
  );
}
export function AppExemplo({ interativo = false }) {
  const [ingresso, setIngresso] = useState(false);
  return (
    <div className="nt-phone">
      <div className="nt-phone-speaker" aria-hidden="true" />
      <div className="nt-phone-content">
        <header>
          <b>fora.</b>
          <span>
            Olá, Marina <span className="nt-avatar">M</span>
          </span>
        </header>
        <h4>
          Viva uma
          <br />
          nova história.
        </h4>
        <p>Experiências perto de você.</p>
        <div className="nt-phone-photo">
          <img
            src={costa}
            alt="Paisagem da experiência no aplicativo demonstrativo"
          />
          <span>
            <MapPinIcon /> Ao ar livre
          </span>
        </div>
        <div className="nt-phone-detail">
          <small>SÁB, 28 NOV · 2026</small>
          <strong>Um caminho junto ao mar.</strong>
          <p>Trilha guiada · 2 horas</p>
        </div>
        {ingresso ? (
          <div className="nt-ticket" aria-live="polite">
            <QrCodeIcon size={44} />
            <span>
              Seu passe de exemplo<small>Reserva apenas nesta prévia.</small>
            </span>
          </div>
        ) : null}
        {interativo ? (
          <button
            className="nt-app-button"
            onClick={() => setIngresso(!ingresso)}
          >
            {ingresso ? "Voltar à experiência" : "Quero participar"}{" "}
            <ArrowUpRightIcon />
          </button>
        ) : (
          <div className="nt-app-button">
            Quero participar <ArrowUpRightIcon />
          </div>
        )}
        <footer>
          Descobrir <span>Salvos</span>
          <span>Meus passeios</span>
        </footer>
      </div>
    </div>
  );
}
export function AutomacaoExemplo({ interativo = false, animado = false }) {
  const [etapa, setEtapa] = useState(0),
    timer = useRef([]);
  function limpar() {
    timer.current.forEach(clearTimeout);
    timer.current = [];
  }
  function executar() {
    limpar();
    setEtapa(1);
    timer.current = [
      setTimeout(() => setEtapa(2), 450),
      setTimeout(() => setEtapa(3), 1000),
    ];
  }
  useEffect(() => () => limpar(), []);
  return (
    <div
      className={"nt-tela nt-auto " + (animado ? "nt-auto-animated" : "")}
      data-etapa={etapa}
    >
      <Barra>conecta · automação</Barra>
      <div className="nt-auto-head">
        <b>
          Um pedido.
          <br />O caminho certo.
        </b>
        <span>Fluxo demonstrativo</span>
      </div>
      <div className="nt-flow">
        <div className={"nt-node " + (etapa >= 1 ? "nt-node-done" : "")}>
          <span>
            <PaperPlaneTiltIcon /> Entrada
          </span>
          <p>
            “Quero conhecer
            <br />
            os serviços de vocês.”
          </p>
        </div>
        <i className="nt-flow-line" aria-hidden="true" />
        <div className={"nt-node " + (etapa >= 2 ? "nt-node-done" : "")}>
          <span>
            <SparkleIcon /> Classificação
          </span>
          <p>
            Interesse em serviços
            <br />
            <strong>Conversa comercial</strong>
          </p>
        </div>
        <i className="nt-flow-line" aria-hidden="true" />
        <div className={"nt-node " + (etapa >= 3 ? "nt-node-done" : "")}>
          <span>
            <FileTextIcon /> Próximo passo
          </span>
          <p>
            Criar solicitação
            <br />
            <strong>Equipe comercial</strong>
          </p>
        </div>
      </div>
      <div className="nt-auto-bottom">
        <span aria-live={interativo ? "polite" : undefined}>
          {etapa === 3
            ? "Solicitação criada na demonstração."
            : etapa > 0
              ? "Encaminhando a solicitação…"
              : "Receber. Entender. Encaminhar."}
        </span>
        {interativo ? (
          <button disabled={etapa > 0 && etapa < 3} onClick={executar}>
            {etapa === 3 ? "Repetir fluxo" : "Experimentar"} <ArrowRightIcon />
          </button>
        ) : (
          <span>
            <CheckIcon /> Fluxo conectado
          </span>
        )}
      </div>
    </div>
  );
}
export function Tela({ tipo, interativo = false, animado = false }) {
  if (tipo === "sites") return <SiteExemplo interativo={interativo} />;
  if (tipo === "systems") return <SoftwareExemplo interativo={interativo} />;
  if (tipo === "apps") return <AppExemplo interativo={interativo} />;
  return <AutomacaoExemplo interativo={interativo} animado={animado} />;
}

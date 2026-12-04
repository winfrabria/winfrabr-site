import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank";
import { TicketIcon } from "@phosphor-icons/react/dist/csr/Ticket";
import { BellIcon } from "@phosphor-icons/react/dist/csr/Bell";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { SparkleIcon } from "@phosphor-icons/react/dist/csr/Sparkle";
import { ListChecksIcon } from "@phosphor-icons/react/dist/csr/ListChecks";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/csr/SquaresFour";
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText";
import { Janela } from "./Exemplos.jsx";

const chamados = [
  {
    id: "024",
    titulo: "Instalação de equipamento",
    pessoa: "Ana Costa",
    iniciais: "AC",
    tipo: "Visita técnica",
    texto:
      "Preciso instalar o equipamento na nova unidade e orientar a equipe no primeiro uso.",
    anexo: "Especificações do equipamento.pdf",
    hora: "Quinta-feira · 10h",
  },
  {
    id: "023",
    titulo: "Configuração de acesso",
    pessoa: "Bruno Lima",
    iniciais: "BL",
    tipo: "Atendimento remoto",
    texto:
      "Nossa equipe precisa de novos acessos e de uma configuração diferente de permissões.",
    anexo: "Perfis de acesso.pdf",
    hora: "Quinta-feira · 14h",
  },
  {
    id: "022",
    titulo: "Revisão preventiva",
    pessoa: "Carla Alves",
    iniciais: "CA",
    tipo: "Visita técnica",
    texto:
      "Gostaria de programar a revisão dos equipamentos antes da próxima operação.",
    anexo: "Lista de equipamentos.pdf",
    hora: "Sexta-feira · 9h",
  },
];

export function SoftwareDemo() {
  const [indice, setIndice] = useState(0),
    [agendados, setAgendados] = useState({});
  const item = chamados[indice],
    agendado = agendados[item.id];
  return (
    <Janela nome="orbe · plataforma de serviços" className="rv-software">
      <div className="rv-software-shell">
        <aside className="rv-software-rail" aria-hidden="true">
          <b>
            o<span>·</span>
          </b>
          <SquaresFourIcon />
          <ListChecksIcon className="rv-rail-active" />
          <CalendarBlankIcon />
          <span className="rv-avatar">JD</span>
        </aside>
        <div className="rv-software-main">
          <header className="rv-software-header">
            <span>
              Workspace <span>/</span> Atendimento
            </span>
            <span className="rv-demo-badge">Demonstração</span>
          </header>
          <div className="rv-software-title">
            <div>
              <span className="rv-eyebrow">CADA PEDIDO, NO LUGAR CERTO</span>
              <h4>
                Central de serviços<span>.</span>
              </h4>
            </div>
            <span className="rv-open-count">
              {3 - Object.values(agendados).filter(Boolean).length} a agendar
            </span>
          </div>
          <div className="rv-service-workspace">
            <div
              className="rv-request-list"
              role="group"
              aria-label="Solicitações de exemplo"
            >
              <div className="rv-list-label">
                SOLICITAÇÕES <span>03</span>
              </div>
              {chamados.map((c, i) => (
                <button
                  key={c.id}
                  aria-pressed={indice === i}
                  onClick={() => setIndice(i)}
                >
                  <span className="rv-request-id">
                    #{c.id}
                    <span>{agendados[c.id] ? "Agendado" : "Novo"}</span>
                  </span>
                  <strong>{c.titulo}</strong>
                  <small>
                    {c.pessoa}
                    <ArrowUpRightIcon />
                  </small>
                </button>
              ))}
            </div>
            <div className="rv-request-detail" key={item.id}>
              <span className="rv-service-type">{item.tipo}</span>
              <h5>{item.titulo}</h5>
              <div className="rv-person">
                <span className="rv-avatar">{item.iniciais}</span>
                <span>
                  {item.pessoa}
                  <small>Solicitante · exemplo</small>
                </span>
              </div>
              <p>{item.texto}</p>
              <div className="rv-attachment">
                <FileTextIcon />
                <span>
                  {item.anexo}
                  <small>Documento de exemplo</small>
                </span>
              </div>
              <div className="rv-schedule" aria-live="polite">
                <CalendarBlankIcon />
                <span>
                  {agendado ? "Atendimento combinado" : "Horário sugerido"}
                  <strong>{item.hora}</strong>
                </span>
                {agendado && <CheckIcon />}
              </div>
              <button
                className="rv-primary"
                onClick={() =>
                  setAgendados((s) => ({ ...s, [item.id]: !agendado }))
                }
              >
                {agendado ? "Desfazer agendamento" : "Agendar atendimento"}
                {agendado ? <CheckIcon /> : <ArrowRightIcon />}
              </button>
            </div>
          </div>
          <footer className="rv-software-footer">
            <i /> Pessoas, documentos e etapas conectados.
            <span>Somente nesta prévia</span>
          </footer>
        </div>
      </div>
    </Janela>
  );
}

export function AplicativoDemo() {
  const [tela, setTela] = useState("inicio"),
    [dia, setDia] = useState(0),
    [reservado, setReservado] = useState(false);
  const conteudo = useRef(null),
    telaAnterior = useRef(tela);
  useLayoutEffect(() => {
    if (telaAnterior.current === tela) return;
    telaAnterior.current = tela;
    conteudo.current?.scrollTo({ top: 0, behavior: "instant" });
    conteudo.current?.querySelector("h4")?.focus({ preventScroll: true });
  }, [tela]);
  return (
    <div className="rv-app-scene">
      <div className="rv-phone">
        <div className="rv-phone-status" aria-hidden="true">
          <span>9:41</span>
          <i />
          <span>••• ▰</span>
        </div>
        <header className="rv-phone-header">
          <b>
            ponto<span>®</span>
          </b>
          <span className="rv-phone-avatar">M</span>
        </header>
        <div className="rv-phone-content" ref={conteudo}>
          {tela === "inicio" ? (
            <>
              <span className="rv-phone-eyebrow">OI, MARINA</span>
              <h4 tabIndex={-1}>
                A cidade
                <br />
                tem planos.
              </h4>
              <div
                className="rv-event-poster"
                aria-label="Forma: encontro de design"
              >
                <span>ENCONTROS QUE INSPIRAM</span>
                <strong>
                  for
                  <br />
                  ma.
                </strong>
                <i aria-hidden="true" />
                <small>DESIGN · IDEIAS · CONEXÕES</small>
              </div>
              <div className="rv-event-info">
                <div>
                  <strong>Forma — encontro de design</strong>
                  <span>Sábado · Casa das Ideias</span>
                </div>
                <span className="rv-event-date">
                  24<b>ABR</b>
                </span>
              </div>
              <button className="rv-primary" onClick={() => setTela("evento")}>
                Explorar o encontro
                <ArrowUpRightIcon />
              </button>
            </>
          ) : tela === "evento" ? (
            <>
              <button
                className="rv-phone-back"
                onClick={() => setTela("inicio")}
              >
                ← Explorar
              </button>
              <span className="rv-phone-eyebrow">
                FORMA / ENCONTRO DE DESIGN
              </span>
              <h4 tabIndex={-1}>
                Uma pausa
                <br />
                para novas ideias.
              </h4>
              <p className="rv-event-description">
                Conversas, oficinas e gente que gosta de criar. Escolha seu dia.
              </p>
              <div
                className="rv-event-days"
                role="group"
                aria-label="Dia do evento"
              >
                {["Sáb, 24", "Dom, 25"].map((d, i) => (
                  <button
                    key={d}
                    aria-pressed={dia === i}
                    onClick={() => {
                      setDia(i);
                      setReservado(false);
                    }}
                  >
                    <CalendarBlankIcon />
                    {d}
                    <small>14h às 18h</small>
                  </button>
                ))}
              </div>
              <div className="rv-event-place">
                <span>LOCAL</span>
                <strong>Casa das Ideias</strong>
                <small>Evento ilustrativo · sem compra</small>
              </div>
              <button
                className="rv-primary"
                onClick={() => {
                  setReservado(true);
                  setTela("ingresso");
                }}
              >
                Simular reserva
                <TicketIcon />
              </button>
            </>
          ) : reservado ? (
            <>
              <button
                className="rv-phone-back"
                onClick={() => setTela("evento")}
              >
                ← Voltar ao evento
              </button>
              <h4 tabIndex={-1}>
                Seu encontro.
                <br />
                Tudo aqui.
              </h4>
              <div className="rv-ticket">
                <TicketIcon size={32} />
                <span>RESERVA DEMONSTRATIVA</span>
                <strong>Forma.</strong>
                <p>Encontro de design</p>
                <div>
                  <span>
                    {dia === 0 ? "24" : "25"} ABRIL
                    <br />
                    <b>14h às 18h</b>
                  </span>
                  <span>
                    CASA
                    <br />
                    <b>das Ideias</b>
                  </span>
                </div>
                <small>Prévia sem validade como ingresso.</small>
              </div>
              <button className="rv-primary" onClick={() => setTela("inicio")}>
                Explorar novamente
                <ArrowRightIcon />
              </button>
            </>
          ) : (
            <div className="rv-ticket-empty">
              <TicketIcon size={36} />
              <h4 tabIndex={-1}>
                Seu próximo
                <br />
                encontro.
              </h4>
              <p>
                Explore o evento e simule uma reserva para ver o ingresso aqui.
              </p>
              <button className="rv-primary" onClick={() => setTela("inicio")}>
                Explorar evento
                <ArrowRightIcon />
              </button>
            </div>
          )}
        </div>
        <nav
          className="rv-phone-nav"
          aria-label="Navegação do aplicativo demonstrativo"
        >
          <button
            aria-current={tela !== "ingresso" ? "page" : undefined}
            onClick={() => setTela("inicio")}
          >
            <SquaresFourIcon />
            Explorar
          </button>
          <button
            aria-current={tela === "ingresso" ? "page" : undefined}
            onClick={() => setTela("ingresso")}
          >
            <TicketIcon />
            Meu ingresso
          </button>
        </nav>
        <div className="rv-phone-home" aria-hidden="true" />
      </div>
      <div className="rv-app-note">
        <span className="rv-eyebrow">DO TOQUE À EXPERIÊNCIA</span>
        <h4>
          Descobrir.
          <br />
          Escolher.
          <br />
          <em>Estar lá.</em>
        </h4>
        <div>
          <TicketIcon />
          <span>
            Um evento, uma reserva.
            <br />
            Tudo no mesmo aplicativo.
          </span>
        </div>
        <small>Explore as telas no celular ao lado.</small>
      </div>
    </div>
  );
}

const pedidos = [
  {
    tipo: "Orçamento",
    mensagem:
      "Olá! Preciso de uma proposta para instalar novos equipamentos na unidade.",
    classe: "Oportunidade comercial",
    time: "Comercial",
    tarefa: "Preparar proposta",
    destino: "Fila de oportunidades",
  },
  {
    tipo: "Suporte",
    mensagem:
      "Olá! Um equipamento parou de funcionar. Preciso de ajuda da equipe técnica.",
    classe: "Solicitação de suporte",
    time: "Suporte técnico",
    tarefa: "Verificar equipamento",
    destino: "Fila de atendimentos",
  },
];
export function AutomacaoDemo({ motion }) {
  const [tipo, setTipo] = useState(0),
    [etapa, setEtapa] = useState(0),
    timers = useRef([]);
  const pedido = pedidos[tipo];
  const limpar = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => () => limpar(), []);
  useEffect(() => {
    if (!motion) {
      limpar();
      setEtapa((s) => (s > 0 ? 4 : 0));
    }
  }, [motion]);
  function executar() {
    limpar();
    if (!motion) {
      setEtapa(4);
      return;
    }
    setEtapa(1);
    [2, 3, 4].forEach((n) =>
      timers.current.push(setTimeout(() => setEtapa(n), (n - 1) * 700)),
    );
  }
  return (
    <Janela nome="fluxo · automação de atendimento" className="rv-automation">
      <header className="rv-flow-header">
        <div>
          <span className="rv-eyebrow">UMA MENSAGEM. UM FLUXO COMPLETO.</span>
          <h4>Do contato à ação.</h4>
        </div>
        <span className="rv-demo-badge">Simulação</span>
      </header>
      <div className="rv-flow-input">
        <div>
          <EnvelopeSimpleIcon />
          <strong>Nova mensagem</strong>
          <label>
            <span className="rv-sr-only">Tipo de solicitação</span>
            <select
              value={tipo}
              disabled={etapa > 0 && etapa < 4}
              onChange={(e) => {
                limpar();
                setTipo(Number(e.target.value));
                setEtapa(0);
              }}
            >
              {pedidos.map((p, i) => (
                <option value={i} key={p.tipo}>
                  {p.tipo}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p>“{pedido.mensagem}”</p>
      </div>
      <ol
        className="rv-flow-path"
        aria-label="Etapas da automação"
        data-step={etapa}
      >
        {[
          {
            icon: EnvelopeSimpleIcon,
            nome: "Receber",
            sub: "Mensagem do site",
          },
          {
            icon: SparkleIcon,
            nome: "Classificar",
            sub: etapa >= 2 ? pedido.classe : "IA identifica o assunto",
          },
          {
            icon: ListChecksIcon,
            nome: "Criar tarefa",
            sub: etapa >= 3 ? pedido.destino : "No sistema da equipe",
          },
          {
            icon: BellIcon,
            nome: "Avisar",
            sub: etapa >= 4 ? pedido.time : "A pessoa responsável",
          },
        ].map((p, i) => (
          <li key={p.nome} data-done={etapa > i}>
            <div className="rv-flow-node">
              <p.icon />
              {etapa > i && <CheckIcon className="rv-node-check" />}
            </div>
            <strong>{p.nome}</strong>
            <small>{p.sub}</small>
            {i < 3 && <span className="rv-flow-line" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div
        className={"rv-flow-result " + (etapa === 4 ? "is-ready" : "")}
        aria-live="polite"
      >
        <span className="rv-result-symbol">
          {etapa === 4 ? <CheckIcon /> : <ListChecksIcon />}
        </span>
        <div>
          <strong>
            {etapa === 4
              ? pedido.tarefa
              : "A solicitação chega à equipe certa."}
          </strong>
          <p>
            {etapa === 4
              ? `Tarefa criada em ${pedido.destino.toLowerCase()}. Equipe de ${pedido.time.toLowerCase()} avisada.`
              : "Recebimento, classificação, tarefa e aviso conectados."}
          </p>
        </div>
      </div>
      <footer className="rv-flow-footer">
        <span>
          {etapa > 0 && etapa < 4
            ? `Etapa ${etapa} de 4`
            : etapa === 4
              ? "Fluxo concluído na demonstração"
              : "Nenhum dado é enviado."}
        </span>
        <button
          className="rv-primary"
          disabled={etapa > 0 && etapa < 4}
          onClick={executar}
        >
          {etapa === 4 ? "Repetir fluxo" : "Simular automação"}
          <ArrowRightIcon />
        </button>
      </footer>
    </Janela>
  );
}

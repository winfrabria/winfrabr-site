import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank";
import { TicketIcon } from "@phosphor-icons/react/dist/csr/Ticket";
import { Icon } from "../interface.jsx";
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

export function SoftwareDemo({ avancar }) {
  const [indice, setIndice] = useState(0),
    [agendados, setAgendados] = useState({});
  const [pagina, setPagina] = useState(1);
  const [arquivo, setArquivo] = useState(false);
  const paginas = ["Visão geral", "Atendimento", "Agenda"];
  const total = chamados.filter((c) => agendados[c.id]).length;
  function abrir(i) {
    setIndice(i);
    setArquivo(false);
    setPagina(1);
  }
  const item = chamados[indice],
    agendado = agendados[item.id];
  return (
    <Janela nome="orbe · plataforma de serviços" className="rv-software">
      <div className="rv-software-shell">
        <nav
          className="rv-software-rail"
          aria-label="Menu do sistema de exemplo"
        >
          <b>
            o<span>·</span>
          </b>
          {[SquaresFourIcon, ListChecksIcon, CalendarBlankIcon].map(
            (Icon, i) => (
              <button
                key={i}
                title={paginas[i]}
                aria-label={paginas[i]}
                aria-pressed={pagina === i}
                onClick={() => {
                  setPagina(i);
                  if (i === 2 && total > 0) avancar(2);
                }}
              >
                <Icon size={19} />
                <span>{paginas[i]}</span>
              </button>
            ),
          )}
          <span className="rv-avatar">JD</span>
        </nav>
        <div className="rv-software-main">
          <header className="rv-software-header">
            <span>
              Orbe <span>/</span> {paginas[pagina]}
            </span>
            <span className="rv-demo-badge">Demonstração</span>
          </header>
          <div className="rv-software-title">
            <div>
              <span className="rv-eyebrow">CADA PEDIDO, NO LUGAR CERTO</span>
              <h4>
                {pagina === 1 ? "Central de serviços" : paginas[pagina]}
                <span>.</span>
              </h4>
            </div>
            <span className="rv-open-count">
              {chamados.length - total} a agendar
            </span>
          </div>
          {pagina !== 1 ? (
            <div className="orbe-resumo">
              {pagina === 0 ? (
                <div className="orbe-painel">
                  <strong>
                    {total} de {chamados.length} agendados
                  </strong>
                  <progress
                    value={total}
                    max={chamados.length}
                    aria-label="Atendimentos agendados"
                  />
                </div>
              ) : (
                <p>
                  Confira os horários e abra uma solicitação para agendar ou
                  alterar.
                </p>
              )}
              {chamados.map((c, i) => (
                <button key={c.id} onClick={() => abrir(i)}>
                  <span>
                    <small>{pagina === 2 ? c.hora : c.pessoa}</small>
                    {c.titulo}
                  </span>
                  <b>
                    {agendados[c.id]
                      ? "Confirmado"
                      : pagina === 2
                        ? "Sugerido"
                        : "Pendente"}
                  </b>
                  <ArrowUpRightIcon />
                </button>
              ))}
            </div>
          ) : (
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
                    onClick={() => abrir(i)}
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
                <p>
                  {arquivo
                    ? [
                        "Equipamento de exemplo · 1 unidade. Conferir alimentação e testar a instalação.",
                        "Perfis de exemplo · 2 acessos de leitura e 1 de edição.",
                        "Checklist de exemplo · conferir conexões e testar o equipamento.",
                      ][indice]
                    : item.texto}
                </p>
                <button
                  className="rv-attachment"
                  aria-expanded={arquivo}
                  onClick={() => setArquivo(!arquivo)}
                >
                  <FileTextIcon />
                  <span>
                    {item.anexo}
                    <small>
                      {arquivo
                        ? "Voltar à solicitação"
                        : "Abrir documento de exemplo"}
                    </small>
                  </span>
                </button>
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
                  onClick={() => {
                    setAgendados((s) => ({ ...s, [item.id]: !agendado }));
                    if (!agendado) avancar(1);
                  }}
                >
                  {agendado ? "Desfazer agendamento" : "Agendar atendimento"}
                  {agendado ? <CheckIcon /> : <ArrowRightIcon />}
                </button>
              </div>
            </div>
          )}
          <footer className="rv-software-footer">
            <i /> Pessoas, documentos e etapas conectados.
            <span>Somente nesta prévia</span>
          </footer>
        </div>
      </div>
    </Janela>
  );
}

const datas = [
  { dia: 24, semana: "Sábado" },
  { dia: 25, semana: "Domingo" },
];

export function AplicativoDemo({ avancar }) {
  const [verso, setVerso] = useState(false);
  const [tela, setTela] = useState("inicio");
  const [dia, setDia] = useState(0);
  const [reserva, setReserva] = useState(null);
  const conteudo = useRef(null);
  const anterior = useRef(tela);
  const ingresso = tela === "ingresso";
  const data = datas[ingresso ? (reserva ?? dia) : dia];
  const confirmado = reserva !== null && (ingresso || reserva === dia);

  useLayoutEffect(() => {
    if (anterior.current === tela) return;
    anterior.current = tela;
    conteudo.current?.querySelector("h4")?.focus({ preventScroll: true });
  }, [tela]);

  function abrir(destino) {
    setTela(destino);
    avancar(
      destino === "evento"
        ? 1
        : destino === "ingresso" && reserva !== null
          ? 2
          : 0,
    );
  }
  function reservar() {
    setReserva(dia);
    setTela("ingresso");
    avancar(2);
  }

  return (
    <div className="rv-app-scene">
      <div className="vitrine-aparelho">
        <div className="aparelho" data-verso={verso}>
          <div className="celular-verso" aria-hidden="true">
            <div className="lentes">
              <i />
              <i />
              <i />
            </div>
            <strong>ponto®</strong>
          </div>
          {Array.from({ length: 14 }, (_, i) => (
            <i
              className="aro"
              aria-hidden="true"
              key={i}
              style={{ transform: "translateZ(" + (-i - 1) + "px)" }}
            />
          ))}
          <i className="volume" aria-hidden="true" />
          <div className="rv-phone" inert={verso}>
            <div className="rv-phone-status" aria-hidden="true">
              <span>9:41</span>
              <i />
              <svg
                width="37"
                height="11"
                viewBox="0 0 37 11"
                fill="currentColor"
              >
                <path d="M0 10V7h2v3zm3 0V5h2v5zm3 0V3h2v7zm3 0V1h2v9zM13 4q5-5 10 0l-5 6z" />
                <rect
                  x="25.5"
                  y="2"
                  width="10"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  fill="none"
                />
                <rect x="27" y="3.5" width="7" height="4" rx="0.75" />
                <path d="M36 4h1v3h-1z" />
              </svg>
            </div>
            <header className="rv-phone-header">
              <b>
                ponto<span>®</span>
              </b>
              <span className="rv-phone-avatar">M</span>
            </header>
            <div
              className="rv-phone-content"
              ref={conteudo}
              key={tela}
              data-tela={tela}
            >
              {tela === "inicio" ? (
                <>
                  <h4 tabIndex={-1}>Na sua cidade</h4>
                  <button
                    className="rv-event-poster"
                    aria-label="Abrir Forma, encontro de design"
                    onClick={() => abrir("evento")}
                  >
                    <span>ENCONTRO DE DESIGN</span>
                    <strong>
                      for
                      <br />
                      ma.
                    </strong>
                    <i aria-hidden="true" />
                    <ArrowUpRightIcon />
                  </button>
                  <div className="rv-event-info">
                    <div>
                      <strong>Casa das Ideias</strong>
                      <span>{data.semana} · 14h às 18h</span>
                    </div>
                    <span className="rv-event-date">
                      {data.dia}
                      <b>ABR</b>
                    </span>
                  </div>
                  <button
                    className="rv-primary"
                    onClick={() => abrir("evento")}
                  >
                    Explorar o encontro <ArrowRightIcon />
                  </button>
                </>
              ) : tela === "evento" ? (
                <>
                  <h4 tabIndex={-1}>Escolha a data</h4>
                  <p className="rv-event-description">
                    Forma · Encontro de design
                  </p>
                  <div
                    className="rv-event-days"
                    role="group"
                    aria-label="Dia do evento"
                  >
                    {datas.map((d, i) => (
                      <button
                        key={d.dia}
                        aria-pressed={dia === i}
                        onClick={() => setDia(i)}
                      >
                        <span>{d.semana}</span>
                        <b>{d.dia} abr</b>
                        {dia === i && <CheckIcon size={16} />}
                      </button>
                    ))}
                  </div>
                  <div className="rv-event-place">
                    <strong>Casa das Ideias · 14h às 18h</strong>
                    <small>Evento fictício · sem cobrança</small>
                  </div>
                  <button className="rv-primary" onClick={reservar}>
                    {reserva === null
                      ? "Simular reserva"
                      : reserva === dia
                        ? "Ver ingresso"
                        : "Alterar reserva"}{" "}
                    <TicketIcon />
                  </button>
                </>
              ) : confirmado ? (
                <>
                  <h4 tabIndex={-1}>Meu ingresso</h4>
                  <div className="rv-ticket">
                    <span>
                      <CheckIcon size={16} /> Reserva simulada
                    </span>
                    <strong>Forma.</strong>
                    <p>{data.dia} de abril · 14h às 18h</p>
                    <p>Casa das Ideias</p>
                    <i aria-hidden="true" />
                    <small>Ingresso sem validade</small>
                  </div>
                  <button
                    className="rv-primary"
                    onClick={() => abrir("evento")}
                  >
                    Alterar data <CalendarBlankIcon />
                  </button>
                </>
              ) : (
                <>
                  <TicketIcon size={40} />
                  <h4 tabIndex={-1}>Sem reservas</h4>
                  <p className="rv-event-description">
                    Escolha um dia para ver seu ingresso aqui.
                  </p>
                  <button
                    className="rv-primary"
                    onClick={() => abrir("evento")}
                  >
                    Explorar evento <ArrowRightIcon />
                  </button>
                </>
              )}
            </div>
            <nav
              className="rv-phone-nav"
              aria-label="Navegação do aplicativo demonstrativo"
            >
              <button
                aria-current={!ingresso ? "page" : undefined}
                onClick={() => abrir("inicio")}
              >
                <SquaresFourIcon /> Explorar
              </button>
              <button
                aria-current={ingresso ? "page" : undefined}
                onClick={() => {
                  if (reserva !== null) setDia(reserva);
                  abrir("ingresso");
                }}
              >
                <TicketIcon /> Meu ingresso
              </button>
            </nav>
            <div className="rv-phone-home" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="lateral-app">
        <div
          className="bilhete-app"
          aria-hidden="true"
          data-reserva={confirmado}
        >
          <TicketIcon size={28} />
          <b>Forma.</b>
          <span>{confirmado ? "Reserva simulada" : "Encontro de design"}</span>
          <strong>{data.dia} ABR · 14h</strong>
          <small>Casa das Ideias</small>
          <i />
        </div>
        <button className="girar-celular" onClick={() => setVerso(!verso)}>
          <Icon name="rotate" size={18} />
          {verso ? "Voltar à tela" : "Girar celular"}
        </button>
      </div>
    </div>
  );
}

// Valores fictícios em centavos. A conferência não envia documentos.
const notas = [
  {
    numero: "1048",
    pedido: "371",
    produto: "Luminária LED 36 W",
    quantidade: 10,
    unitario: 12800,
    previsto: 12000,
  },
  {
    numero: "1049",
    pedido: "372",
    produto: "Cabo de rede · 3 m",
    quantidade: 20,
    unitario: 2450,
    previsto: 2450,
  },
];
const reais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
function valor(centavos) {
  return reais.format(centavos / 100);
}

export function AutomacaoDemo({ avancar, motion }) {
  const [aba, setAba] = useState(0);
  const [etapas, setEtapas] = useState(() => notas.map(() => 0));
  const [simulador, setSimulador] = useState(false);
  function selecionar(i) {
    setSimulador(i === notas.length);
    if (i < notas.length) setAba(i);
    avancar(i === notas.length ? 2 : etapas[i] ? 1 : 0);
  }
  function conferir() {
    setEtapas(etapas.map((etapa, i) => (i === aba ? etapa + 1 : etapa)));
    avancar(1);
  }
  return (
    <div className="oficina-ia auditor">
      <header>
        <span>
          <FileTextIcon size={21} />
          Auditor de notas fiscais
        </span>
        <small>Simulação</small>
      </header>
      <div
        className="escolhas-ia"
        role="group"
        aria-label="Notas e estimativa de tempo"
      >
        {[...notas.map((n) => "NF " + n.numero), "Simular tempo"].map(
          (nome, i) => (
            <button
              key={nome}
              aria-pressed={i === (simulador ? notas.length : aba)}
              onClick={() => selecionar(i)}
            >
              {nome}
            </button>
          ),
        )}
      </div>
      <div className="vistas-auditor">
        <div inert={!simulador}>
          <Impacto />
        </div>
        <div inert={simulador}>
          <Nota
            key={aba}
            nota={notas[aba]}
            etapa={etapas[aba]}
            conferir={conferir}
            motion={motion}
            proxima={() => selecionar((aba + 1) % notas.length)}
          />
        </div>
      </div>
    </div>
  );
}

function Nota({ nota, etapa, conferir, proxima, motion }) {
  const { numero, pedido, produto, quantidade, unitario, previsto } = nota;
  const diferenca = (unitario - previsto) * quantidade;
  const lida = etapa > 0;
  // Linha sendo comparada agora: 0 = parado, 1 a 3 = lendo.
  const [linha, setLinha] = useState(0);
  const lendo = linha > 0 && !lida;
  const pronto = useRef(conferir);
  pronto.current = conferir;
  useEffect(() => {
    if (!lendo) return;
    const t = setTimeout(
      () => (linha < 3 ? setLinha(linha + 1) : pronto.current()),
      380,
    );
    return () => clearTimeout(t);
  }, [linha, lendo]);
  const mostra = (n) => lida || linha > n;
  const revisar = etapa === 1 && diferenca !== 0;
  const encaminhada = etapa === 2;
  return (
    <div className="auditoria folha-aula" data-lendo={lendo}>
      <table aria-label="Comparação de valores">
        <caption>{produto}</caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Pedido {pedido}</th>
            <th scope="col">NF {numero}</th>
          </tr>
        </thead>
        <tbody>
          <tr data-lendo={linha === 1}>
            <th scope="row">Quantidade</th>
            <td data-chegou={mostra(1)}>{mostra(1) ? quantidade : "—"}</td>
            <td>{quantidade}</td>
          </tr>
          <tr data-lendo={linha === 2} data-alerta={lida && !!diferenca}>
            <th scope="row">Unitário</th>
            <td data-chegou={mostra(2)}>{mostra(2) ? valor(previsto) : "—"}</td>
            <td>{valor(unitario)}</td>
          </tr>
          <tr data-lendo={linha === 3} data-alerta={lida && !!diferenca}>
            <th scope="row">Total</th>
            <td data-chegou={lida}>{lida ? valor(quantidade * previsto) : "—"}</td>
            <td>{valor(quantidade * unitario)}</td>
          </tr>
        </tbody>
      </table>
      <div
        role="status"
        className="resumo-nota"
        data-estado={revisar ? "alerta" : lida ? "ok" : "pronta"}
      >
        {lida && !revisar ? (
          <CheckIcon size={20} />
        ) : (
          <FileTextIcon size={20} />
        )}
        <p>
          {!lida ? (
            lendo ? "Comparando com o pedido de compra…" : "A nota chegou. Ela bate com o pedido de compra?"
          ) : encaminhada ? (
            "Na fila de revisão. A equipe recebe os dois valores para conferir."
          ) : revisar ? (
            <>
              <b>{valor(diferenca)} acima do pedido.</b> Diferença de{" "}
              {valor(unitario - previsto)} por unidade.
            </>
          ) : (
            <>
              <b>Sem divergências.</b> Quantidade e valor unitário conferem.
            </>
          )}
        </p>
      </div>
      <button
        className="acao-ia"
        disabled={lendo}
        onClick={
          !lida && motion
            ? () => setLinha(1)
            : !lida || revisar
              ? conferir
              : proxima
        }
      >
        {!lida
          ? lendo
            ? "Conferindo…"
            : "Conferir nota com IA"
          : revisar
            ? "Encaminhar para revisão"
            : "Ver outra nota"}
        <ArrowRightIcon size={18} />
      </button>
    </div>
  );
}

function Impacto() {
  const [dados, setDados] = useState([600, 5, 2, 40]);
  const [volume, antes, depois, custo] = dados;
  const horas = (volume * (antes - depois)) / 60;
  const moeda = (Math.abs(horas) * custo).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
  return (
    <div className="impacto">
      <div className="impacto-valores" aria-live="polite">
        <div>
          <span>
            {horas < 0 ? "Tempo extra por mês" : "Tempo liberado por mês"}
          </span>
          <strong>
            {Math.abs(horas).toLocaleString("pt-BR", {
              maximumFractionDigits: 1,
            })}{" "}
            h
          </strong>
        </div>
        <div>
          <span>Valor desse tempo</span>
          <strong>{moeda}</strong>
        </div>
      </div>
      {[
        ["Notas por mês", 60, 3000, 60, ""],
        ["Manual por nota", 1, 30, 1, " min"],
        ["IA e revisão por nota", 0, 30, 1, " min"],
        ["Custo por hora", 10, 250, 5, " R$"],
      ].map(([label, min, max, step, unidade], i) => (
        <label key={label}>
          <span>{label}</span>
          <b>{i === 3 ? "R$ " + custo : dados[i] + unidade}</b>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={dados[i]}
            aria-label={label}
            onChange={(e) => {
              const novos = [...dados];
              novos[i] = e.target.valueAsNumber;
              setDados(novos);
            }}
          />
        </label>
      ))}
      <p>
        {horas < 0
          ? "Neste cenário, a automação dá mais trabalho. Reveja o processo antes de investir."
          : "Estimativa sem descontar implantação ou mensalidades."}
      </p>
    </div>
  );
}

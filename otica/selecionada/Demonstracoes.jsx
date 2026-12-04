import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText";
import { SparkleIcon } from "@phosphor-icons/react/dist/csr/Sparkle";
import { Janela } from "./Exemplos.jsx";

const acabamentos = [
  {
    nome: "Areia",
    frente: "#d3c6ab",
    lado: "#9b8e76",
    topo: "#ebe2cf",
    fundo: "#b9ab92",
  },
  {
    nome: "Grafite",
    frente: "#59616a",
    lado: "#343b44",
    topo: "#818a93",
    fundo: "#434b55",
  },
  {
    nome: "Azul",
    frente: "#5c7ee8",
    lado: "#3152b3",
    topo: "#9bb1f7",
    fundo: "#4263bb",
  },
];

function Estante({ modulos, cor }) {
  const w = modulos * 72,
    x = (360 - w - 27) / 2,
    y = 58,
    h = 120;
  return (
    <svg
      className="sr-estante"
      viewBox="0 0 360 230"
      role="img"
      aria-label={`Estante com ${modulos} módulos, acabamento ${cor.nome}`}
    >
      <ellipse
        cx="182"
        cy="195"
        rx={w * 0.57}
        ry="10"
        fill="#293130"
        opacity=".09"
      />
      <g className="sr-produto-volume">
        <path d={`M${x} ${y}l27 -20h${w}l-27 20z`} fill={cor.topo} />
        <path d={`M${x + w} ${y}l27 -20v${h}l-27 20z`} fill={cor.lado} />
        <rect x={x} y={y} width={w} height={h} fill={cor.frente} />
        {Array.from({ length: modulos }, (_, i) => (
          <g key={i}>
            {[0, 1].map((r) => (
              <g key={r}>
                <rect
                  x={x + 7 + i * 72}
                  y={y + 7 + r * 57}
                  width="58"
                  height="48"
                  fill={cor.fundo}
                />
                <path
                  d={`M${x + 7 + i * 72} ${y + 55 + r * 57}l10 -8h48v8z`}
                  fill={cor.lado}
                  opacity=".5"
                />
              </g>
            ))}
            {i === 0 ? (
              <g fill="#f5f1e7">
                <rect x={x + 16} y={y + 20} width="10" height="34" rx="1" />
                <rect x={x + 28} y={y + 25} width="7" height="29" />
                <rect
                  x={x + 40}
                  y={y + 19}
                  width="9"
                  height="35"
                  transform={`rotate(-9 ${x + 40} ${y + 54})`}
                />
              </g>
            ) : i === 1 ? (
              <g>
                <path d={`M${x + 96} ${y + 34}h22l-3 20h-16z`} fill="#eee6d9" />
                <path
                  d={`M${x + 107} ${y + 35}q-20 -24 -15 -28q18 2 15 28q-1 -26 13 -30q9 11 -13 30`}
                  fill="#68735a"
                />
              </g>
            ) : (
              <rect
                x={x + i * 72 + 14}
                y={y + 32}
                width="41"
                height="22"
                rx="2"
                fill="#eae5d9"
              />
            )}
          </g>
        ))}
        <rect x={x + 8} y={y + h} width="8" height="10" fill={cor.lado} />
        <rect x={x + w - 16} y={y + h} width="8" height="10" fill={cor.lado} />
      </g>
      <path
        d={`M${x} 218v-8m0 4h${w}m0 -4v8`}
        fill="none"
        stroke="#7d8985"
        strokeWidth=".8"
      />
      <text
        x={x + w / 2}
        y="207"
        textAnchor="middle"
        fill="#5c6965"
        fontSize="10"
        fontFamily="Arial"
      >
        {modulos * 60} cm
      </text>
    </svg>
  );
}

export function ConfiguradorDemo() {
  const [modulos, setModulos] = useState(3),
    [tom, setTom] = useState(0),
    [resumo, setResumo] = useState(false);
  const cor = acabamentos[tom];
  return (
    <Janela nome="forma · configurador de produtos" className="sr-config">
      <header className="sr-mock-header">
        <b>
          forma<span>®</span>
        </b>
        <span>CONFIGURADOR</span>
        <span className="sr-demo-tag">Demonstração</span>
      </header>
      <div className="sr-config-body">
        <div className="sr-config-preview">
          <span>COLEÇÃO MODULAR / 01</span>
          <h4>
            Uma peça.
            <br />
            Do seu jeito.
          </h4>
          <Estante modulos={modulos} cor={cor} />
          <span className="sr-product-name">
            Estante modular <span>{modulos * 60} × 80 cm</span>
          </span>
        </div>
        <div className="sr-config-options">
          <fieldset>
            <legend>Módulos</legend>
            <div className="sr-module-options">
              {[2, 3].map((n) => (
                <button
                  key={n}
                  aria-pressed={modulos === n}
                  onClick={() => {
                    setModulos(n);
                    setResumo(false);
                  }}
                >
                  {n} módulos
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Acabamento</legend>
            <div className="sr-swatches">
              {acabamentos.map((c, i) => (
                <button
                  key={c.nome}
                  aria-label={`Acabamento ${c.nome}`}
                  aria-pressed={tom === i}
                  onClick={() => {
                    setTom(i);
                    setResumo(false);
                  }}
                >
                  <i style={{ background: c.frente }} />
                  {c.nome}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="sr-config-detail">
            <span>Feito para combinar.</span>
            <p>Medidas e opções se ajustam à sua escolha.</p>
          </div>
        </div>
      </div>
      <footer className="sr-config-footer">
        <span aria-live="polite">
          {modulos} módulos <i>·</i> {cor.nome}
        </span>
        <button onClick={() => setResumo(!resumo)} aria-expanded={resumo}>
          {resumo ? "Voltar às opções" : "Ver configuração"}{" "}
          <ArrowUpRightIcon size={15} />
        </button>
      </footer>
      {resumo && (
        <div className="sr-config-summary" role="status">
          <CheckIcon size={25} />
          <strong>Sua configuração</strong>
          <span>
            Estante de {modulos * 60} cm · {modulos} módulos · {cor.nome}
          </span>
          <small>Somente um exemplo, sem pedido ou orçamento real.</small>
          <button onClick={() => setResumo(false)}>Continuar explorando</button>
        </div>
      )}
    </Janela>
  );
}

function MapaEntrega() {
  return (
    <svg
      className="sr-delivery-map"
      viewBox="0 0 220 166"
      role="img"
      aria-label="Mapa ilustrativo do trajeto da entrega"
    >
      <rect width="220" height="166" fill="#e9ece5" />
      <g fill="#d8decf">
        <rect x="7" y="16" width="57" height="38" rx="8" />
        <rect x="145" y="101" width="58" height="51" rx="9" />
      </g>
      <g fill="#dce0d8">
        <rect x="89" y="8" width="42" height="46" rx="5" />
        <rect x="159" y="16" width="50" height="58" rx="6" />
        <rect x="12" y="83" width="52" height="64" rx="5" />
        <rect x="88" y="91" width="36" height="50" rx="5" />
      </g>
      <path
        d="M0 70H220M76 0V166M140 0V166M0 155H220"
        fill="none"
        stroke="#fafbf8"
        strokeWidth="12"
      />
      <path
        className="sr-map-route"
        d="M39 70H76V155H140V105"
        fill="none"
        stroke="#315df4"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="39" cy="70" r="11" fill="#263e38" />
      <path
        d="M35 65h7v7h-7zm7 1h3v4h-3"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
      />
      <circle
        cx="140"
        cy="105"
        r="13"
        fill="white"
        stroke="#315df4"
        strokeWidth="2"
      />
      <path d="m134 104 6-5 6 5v7h-12z" fill="#315df4" />
      <circle
        cx="76"
        cy="121"
        r="8"
        fill="#315df4"
        stroke="white"
        strokeWidth="3"
      />
      <text x="161" y="129" fontFamily="Arial" fontSize="7" fill="#74816d">
        Praça
      </text>
    </svg>
  );
}

export function EntregaAppDemo() {
  const [pedido, setPedido] = useState(false);
  return (
    <div className="sr-app-scene">
      <div className="sr-phone">
        <div className="sr-phone-status" aria-hidden="true">
          <span>9:41</span>
          <i />
          <span>▰</span>
        </div>
        <header>
          <b>perto.</b>
          <span>ENTREGAS</span>
        </header>
        <div className="sr-phone-title">
          <span>PEDIDO #024</span>
          <h4>
            Seu café.
            <br />
            Já está a caminho.
          </h4>
        </div>
        <div className="sr-phone-view">
          {pedido ? (
            <div className="sr-order-detail">
              <span>CAFÉ ALAMEDA · EXEMPLO</span>
              <h5>Seu pedido</h5>
              <div>
                <b>01</b>
                <span>
                  Café gelado<small>Leite de aveia · 300 ml</small>
                </span>
              </div>
              <div>
                <b>01</b>
                <span>
                  Pão artesanal<small>Queijo e tomate</small>
                </span>
              </div>
              <p>Pedido ilustrativo, sem compra real.</p>
            </div>
          ) : (
            <>
              <MapaEntrega />
              <div className="sr-arrival">
                <span>
                  <i /> A caminho
                </span>
                <strong>
                  8–12 min <small>estimativa ilustrativa</small>
                </strong>
              </div>
            </>
          )}
        </div>
        <button
          className="sr-phone-button"
          onClick={() => setPedido(!pedido)}
          aria-expanded={pedido}
        >
          {pedido ? "Voltar ao mapa" : "Ver meu pedido"}{" "}
          <ArrowUpRightIcon size={15} />
        </button>
        <div className="sr-phone-home" aria-hidden="true" />
      </div>
      <div className="sr-delivery-note">
        <span className="sr-note-label">DO PEDIDO À PORTA</span>
        <h4>
          O cliente acompanha.
          <br />
          Seu app informa.
        </h4>
        <ol>
          <li>
            <CheckIcon /> Pedido recebido
          </li>
          <li>
            <CheckIcon /> Preparado com cuidado
          </li>
          <li className="sr-delivery-current">
            <span /> Saiu para entrega
          </li>
        </ol>
        <small>Mapa e pedido demonstrativos.</small>
      </div>
    </div>
  );
}

const documentos = [
  {
    id: "compra",
    nome: "Pedido de compra",
    arquivo: "pedido-042.pdf",
    titulo: "Pedido de compra",
    cliente: "Papelaria Aurora",
    detalhe: "24 cadernos A5",
    destino: "Preparar orçamento",
    texto:
      "Olá, precisamos de 24 cadernos A5. Podem preparar uma proposta para nossa papelaria?",
  },
  {
    id: "suporte",
    nome: "Solicitação de suporte",
    arquivo: "solicitacao-018.pdf",
    titulo: "Solicitação de suporte",
    cliente: "Estúdio Norte",
    detalhe: "Acesso à plataforma",
    destino: "Equipe de atendimento",
    texto:
      "Nossa equipe precisa de ajuda para liberar o acesso de um novo integrante à plataforma.",
  },
];

export function DocumentoDemo({ motion }) {
  const [tipo, setTipo] = useState("compra"),
    [etapa, setEtapa] = useState(0),
    timers = useRef([]);
  const doc = documentos.find((d) => d.id === tipo),
    executando = etapa > 0 && etapa < 3;
  const limpar = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => () => limpar(), []);
  useEffect(() => {
    if (!motion && executando) {
      limpar();
      setEtapa(3);
    }
  }, [motion, executando]);
  function executar() {
    limpar();
    if (!motion) {
      setEtapa(3);
      return;
    }
    setEtapa(1);
    timers.current = [
      setTimeout(() => setEtapa(2), 650),
      setTimeout(() => setEtapa(3), 1400),
    ];
  }
  return (
    <Janela nome="fluxo · documentos em ação" className="sr-automation">
      <header className="sr-mock-header">
        <b>
          fluxo<span>↗</span>
        </b>
        <span>IA + AUTOMAÇÃO</span>
        <span className="sr-demo-tag">Demonstração</span>
      </header>
      <div className="sr-auto-top">
        <h4>
          Do arquivo
          <br />
          ao próximo passo.
        </h4>
        <label>
          Documento
          <select
            value={tipo}
            disabled={executando}
            onChange={(e) => {
              limpar();
              setTipo(e.target.value);
              setEtapa(0);
            }}
          >
            {documentos.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nome}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="sr-document-workspace" data-step={etapa}>
        <div className="sr-paper">
          <div>
            <FileTextIcon size={17} />
            <span>{doc.arquivo}</span>
          </div>
          <strong>{doc.titulo}</strong>
          <span>{doc.cliente}</span>
          <p>{doc.texto}</p>
          <i />
          <i />
          <small>Arquivo de exemplo</small>
        </div>
        <div className="sr-document-connector" aria-hidden="true">
          <span />
          <SparkleIcon size={20} />
          <span />
        </div>
        <div className="sr-extracted">
          <span className="sr-extracted-label">
            {etapa === 3 ? "PRONTO PARA REVISAR" : "DADOS ORGANIZADOS"}
          </span>
          {[
            ["Cliente", doc.cliente],
            ["Assunto", doc.detalhe],
            ["Próximo passo", doc.destino],
          ].map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>
                {etapa >= 2 ? value : <i className="sr-data-placeholder" />}
              </strong>
            </div>
          ))}
          <small>
            <CheckIcon size={13} /> A decisão continua com a equipe.
          </small>
        </div>
      </div>
      <footer className="sr-auto-footer">
        <div aria-live="polite">
          <strong>
            {
              [
                "Arquivo pronto para leitura",
                "Lendo o documento…",
                "Organizando as informações…",
                "Dados prontos para revisão",
              ][etapa]
            }
          </strong>
          <small>Simulação local, sem IA ou envio real.</small>
        </div>
        <button className="sr-action" disabled={executando} onClick={executar}>
          {etapa === 3 ? "Repetir" : "Ler documento"}
          <SparkleIcon size={15} />
        </button>
      </footer>
    </Janela>
  );
}

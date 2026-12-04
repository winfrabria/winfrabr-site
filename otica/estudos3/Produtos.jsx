import { useEffect, useRef, useState } from "react";

export const produtos = [
  {
    id: "sites",
    label: "Sites",
    titulo: "Sua marca, aberta ao mundo.",
    texto:
      "Sites institucionais, lojas e páginas de campanha com uma experiência pensada para quem chega.",
    exemplo: "FORME · loja de objetos",
    acao: "Quero criar um site",
  },
  {
    id: "systems",
    label: "Software sob medida",
    titulo: "Uma plataforma com o seu jeito.",
    texto:
      "Produtos digitais para ensinar, configurar, colaborar ou oferecer um serviço. Construídos a partir da sua ideia.",
    exemplo: "TRAMA · plataforma de aprendizagem",
    acao: "Quero criar um software",
  },
  {
    id: "apps",
    label: "Aplicativos",
    titulo: "Um serviço que vai junto.",
    texto:
      "Experiências para o celular: descobrir, reservar, aprender ou acessar seu serviço de onde estiver.",
    exemplo: "MOVA · aplicativo de mobilidade",
    acao: "Quero criar um aplicativo",
  },
  {
    id: "ai",
    label: "IA e automações",
    titulo: "Informação que segue em frente.",
    texto:
      "Assistentes e fluxos para ler documentos, organizar informações e conectar as ferramentas da sua equipe.",
    exemplo: "FLUXO · leitura de documentos",
    acao: "Quero explorar uma automação",
  },
];
function Action({ live, children, ...props }) {
  return live ? (
    <button type="button" {...props}>
      {children}
    </button>
  ) : (
    <span className={props.className || ""}>{children}</span>
  );
}
function BrowserBar({ brand, children }) {
  return (
    <>
      <div className="ep-bar">
        <span>● ● ●</span>
        <small>{brand}</small>
        <span>↗</span>
      </div>
      {children}
    </>
  );
}
export function Lamp({ tone = 0 }) {
  return (
    <div
      className={"ep-lamp " + (tone ? "ep-lamp-blue" : "")}
      aria-hidden="true"
    >
      <i className="ep-lamp-cap" />
      <i className="ep-lamp-neck" />
      <i className="ep-lamp-foot" />
      <i className="ep-lamp-shadow" />
    </div>
  );
}
function Shop({ live = false, variant = 0 }) {
  const [tone, setTone] = useState(variant),
    [details, setDetails] = useState(false);
  return (
    <div className="ep-product ep-shop">
      <BrowserBar brand="forme / objetos para viver">
        <header>
          <b>forme.</b>
          <span>Objetos &nbsp; Coleções &nbsp; Sobre</span>
          <small>Design cotidiano ↗</small>
        </header>
        <div className="ep-shop-body">
          <div>
            <small>FORMAS SIMPLES. NOVOS OLHARES.</small>
            <h4>
              O essencial
              <br />
              tem presença.
            </h4>
            <p>
              {details
                ? "Luminária Aro. Uma peça, dois acabamentos. Escolha o seu favorito."
                : "Objetos que mudam a forma de estar em casa."}
            </p>
            <Action
              live={live}
              className="ep-link"
              onClick={() => setDetails((v) => !v)}
            >
              {details ? "Voltar à coleção" : "Conhecer a coleção"}{" "}
              <span>↗</span>
            </Action>
          </div>
          <div className="ep-shop-object">
            <Lamp tone={tone} />
            <span>Aro / 01</span>
          </div>
        </div>
        <footer>
          <span>COLEÇÃO / HABITAR</span>
          <div className="ep-swatches">
            <Action
              live={live}
              aria-label="Acabamento areia"
              aria-pressed={!tone}
              onClick={() => setTone(0)}
            >
              <i />
            </Action>
            <Action
              live={live}
              aria-label="Acabamento azul"
              aria-pressed={!!tone}
              onClick={() => setTone(1)}
            >
              <i />
            </Action>
            <span>{tone ? "Azul" : "Areia"}</span>
          </div>
        </footer>
      </BrowserBar>
    </div>
  );
}
function Academy({ live = false }) {
  const [completed, setCompleted] = useState([]),
    [lesson, setLesson] = useState(0);
  const done = completed.includes(lesson);
  const lessons = [
    "O começo de uma ideia",
    "Dar forma ao que importa",
    "Colocar no mundo",
  ];
  return (
    <div className="ep-product ep-academy">
      <BrowserBar brand="trama / aprender fazendo">
        <header>
          <b>
            trama<span>↗</span>
          </b>
          <span>Minha jornada</span>
          <small>Olá, Alex</small>
        </header>
        <div className="ep-academy-body">
          <aside>
            <small>SEU PRÓXIMO CAPÍTULO</small>
            <h4>
              Aprender.
              <br />
              Criar. Avançar.
            </h4>
            <div className="ep-course-art">
              <span>a</span>
              <span>b</span>
              <span>c</span>
            </div>
            <p>Oficina de ideias / 3 encontros</p>
          </aside>
          <div className="ep-lessons">
            <small>CONTINUAR APRENDENDO</small>
            <strong>{lessons[lesson]}</strong>
            <div className="ep-lesson-list">
              {lessons.map((l, i) => (
                <Action
                  live={live}
                  key={l}
                  className={lesson === i ? "ep-active" : ""}
                  onClick={() => setLesson(i)}
                  aria-pressed={lesson === i}
                >
                  <span>0{i + 1}</span>
                  {l}
                  <i>{completed.includes(i) ? "✓" : "↗"}</i>
                </Action>
              ))}
            </div>
            <div className="ep-progress">
              <i style={{ width: `${completed.length / 3 * 100}%` }} />
            </div>
            <Action
              live={live}
              className="ep-primary"
              onClick={() => setCompleted(v => v.includes(lesson) ? v.filter(i => i !== lesson) : [...v, lesson])}
            >
              {done ? "Concluída · desfazer" : "Marcar aula como concluída"}
            </Action>
            <small aria-live={live ? "polite" : undefined}>
              {completed.length
                ? `${completed.length}/3 aulas concluídas nesta prévia.`
                : "Seu progresso fica nesta demonstração."}
            </small>
          </div>
        </div>
      </BrowserBar>
    </div>
  );
}
export function MapArt({ long = false }) {
  return (
    <div className={"ep-map " + (long ? "ep-long" : "")} aria-hidden="true">
      <span className="ep-park ep-park-a" />
      <span className="ep-park ep-park-b" />
      <i className="ep-street s1" />
      <i className="ep-street s2" />
      <i className="ep-street s3" />
      <i className="ep-street s4" />
      <div className="ep-map-path" />
      <span className="ep-pin ep-pin-a">A</span>
      <span className="ep-pin ep-pin-b">B</span>
      <small>Mapa ilustrativo</small>
    </div>
  );
}
function Mobility({ live = false, phone = false }) {
  const [long, setLong] = useState(false),
    [route, setRoute] = useState(false);
  return (
    <div className={"ep-product ep-mobility " + (phone ? "ep-is-phone" : "")}>
      <header>
        <b>
          mova<span>↗</span>
        </b>
        <span>Seu próximo caminho.</span>
      </header>
      <div className="ep-mobility-body">
        <MapArt long={long} />
        <div className="ep-ride">
          <small>UM JEITO NOVO DE IR</small>
          <h4>
            {route ? "Seu caminho está aqui." : "A cidade, no seu ritmo."}
          </h4>
          <p>{long ? "Praça → Museu · 4,8 km" : "Praça → Parque · 1,6 km"}</p>
          <div className="ep-route-options">
            <Action
              live={live}
              aria-pressed={!long}
              onClick={() => {
                setLong(false);
                setRoute(false);
              }}
            >
              Curto
            </Action>
            <Action
              live={live}
              aria-pressed={long}
              onClick={() => {
                setLong(true);
                setRoute(false);
              }}
            >
              Panorâmico
            </Action>
          </div>
          <Action
            live={live}
            className="ep-primary"
            onClick={() => setRoute((v) => !v)}
          >
            {route ? "Voltar à escolha" : "Ver trajeto"} <span>↗</span>
          </Action>
          <small aria-live={live ? "polite" : undefined}>
            {route
              ? "Trajeto de exemplo. Nenhuma viagem iniciada."
              : "Rotas fictícias para explorar a interface."}
          </small>
        </div>
      </div>
    </div>
  );
}
function Configurator({ live = false }) {
  const [pattern, setPattern] = useState(false),
    [blue, setBlue] = useState(true),
    [saved, setSaved] = useState(false);
  return (
    <div className="ep-product ep-config">
      <BrowserBar brand="atelier / configurador de produto">
        <header>
          <b>
            atelier<span>®</span>
          </b>
          <span>Sua composição.</span>
        </header>
        <div className="ep-config-body">
          <div
            className={
              "ep-tiles " +
              (pattern ? "ep-rhythm" : "") +
              " " +
              (blue ? "ep-tiles-blue" : "")
            }
            aria-hidden="true"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="ep-config-controls">
            <small>COLEÇÃO / MODULAR</small>
            <h4>
              Feito do
              <br />
              seu jeito.
            </h4>
            <p>Combine desenho e acabamento.</p>
            <div className="ep-config-options">
              <Action
                live={live}
                aria-pressed={!pattern}
                onClick={() => {
                  setPattern(false);
                  setSaved(false);
                }}
              >
                Linear
              </Action>
              <Action
                live={live}
                aria-pressed={pattern}
                onClick={() => {
                  setPattern(true);
                  setSaved(false);
                }}
              >
                Ritmo
              </Action>
            </div>
            <div className="ep-config-options">
              <Action
                live={live}
                aria-pressed={blue}
                onClick={() => {
                  setBlue(true);
                  setSaved(false);
                }}
              >
                Azul
              </Action>
              <Action
                live={live}
                aria-pressed={!blue}
                onClick={() => {
                  setBlue(false);
                  setSaved(false);
                }}
              >
                Areia
              </Action>
            </div>
            <Action
              live={live}
              className="ep-primary"
              onClick={() => setSaved((v) => !v)}
            >
              {saved ? "Prévia selecionada ✓" : "Selecionar composição"}
            </Action>
            <small aria-live={live ? "polite" : undefined}>
              {saved
                ? "Seleção apenas nesta demonstração."
                : "Explore uma combinação."}
            </small>
          </div>
        </div>
      </BrowserBar>
    </div>
  );
}
export function DocumentFlow({ live = false, stage: controlled }) {
  const [step, setStep] = useState(0);
  const timers = useRef([]);
  const stage = controlled ?? step;
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  function run() {
    timers.current.forEach(clearTimeout);
    setStep(1);
    timers.current = [
      setTimeout(() => setStep(2), 650),
      setTimeout(() => setStep(3), 1500),
    ];
  }
  return (
    <div className="ep-product ep-flow">
      <BrowserBar brand="fluxo / documentos que viram informação">
        <header>
          <b>
            fluxo<span>↗</span>
          </b>
          <span>
            {stage === 3 ? "Leitura concluída" : "Exemplo de automação"}
          </span>
        </header>
        <div className="ep-flow-body">
          <div className={"ep-document " + (stage > 0 ? "ep-active" : "")}>
            <span>PDF</span>
            <strong>
              Solicitação
              <br />
              de orçamento
            </strong>
            <i />
            <i />
            <i />
            <small>Documento de exemplo</small>
          </div>
          <div className={"ep-connector " + (stage > 1 ? "ep-active" : "")}>
            <span>→</span>
          </div>
          <div className="ep-extraction">
            <small>INFORMAÇÕES IDENTIFICADAS</small>
            <dl>
              <div>
                <dt>Assunto</dt>
                <dd>
                  {stage > 1 ? "Novo site institucional" : "Aguardando leitura"}
                </dd>
              </div>
              <div>
                <dt>Necessidade</dt>
                <dd>{stage > 1 ? "Apresentar serviços" : "—"}</dd>
              </div>
              <div>
                <dt>Próximo passo</dt>
                <dd>{stage === 3 ? "Revisar o resumo" : "—"}</dd>
              </div>
            </dl>
            <span
              className="ep-flow-state"
              aria-live={live ? "polite" : undefined}
            >
              {
                [
                  "Pronto para experimentar",
                  "Recebendo documento…",
                  "Organizando informações…",
                  "Resumo pronto para revisão.",
                ][stage]
              }
            </span>
          </div>
        </div>
        <footer>
          <span>Leitura simulada · nenhum arquivo enviado</span>
          <Action
            live={live}
            className="ep-primary"
            onClick={run}
            disabled={stage === 1 || stage === 2}
          >
            {stage === 3 ? "Repetir exemplo" : "Executar exemplo"}{" "}
            <span>↗</span>
          </Action>
        </footer>
      </BrowserBar>
    </div>
  );
}
export function Product({
  type = "sites",
  live = false,
  config = false,
  ...props
}) {
  return type === "sites" ? (
    <Shop live={live} {...props} />
  ) : type === "systems" ? (
    config ? (
      <Configurator live={live} />
    ) : (
      <Academy live={live} />
    )
  ) : type === "apps" ? (
    <Mobility live={live} {...props} />
  ) : (
    <DocumentFlow live={live} {...props} />
  );
}

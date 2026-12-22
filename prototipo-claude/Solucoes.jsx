import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { ArrowsOutSimpleIcon } from "@phosphor-icons/react/dist/csr/ArrowsOutSimple";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { WarningIcon } from "@phosphor-icons/react/dist/csr/Warning";
import { BellIcon } from "@phosphor-icons/react/dist/csr/Bell";
import { CalendarCheckIcon } from "@phosphor-icons/react/dist/csr/CalendarCheck";
import { SparkleIcon } from "@phosphor-icons/react/dist/csr/Sparkle";
import teclaBranca from "./base/selecionada/tecla.webp";
import teclaAzul from "./midia/tecla-azul.webp";
import tela from "./midia/3d/tela.webp";
import celular from "./midia/3d/celular.webp";
import leitor from "./midia/3d/leitor.webp";
import pilar1 from "./midia/3d/pilar1.webp";
import pilar2 from "./midia/3d/pilar2.webp";
import pilar3 from "./midia/3d/pilar3w.webp";
import patio from "./midia/3d/patio.webp";
import { servicoPorId } from "./textos.js";
import { Corpo, Iso, Placa, Plano, naTela, u } from "./iso.jsx";

// ---------- Sites: a página monta peça por peça, alguém pede a reserva e o pedido chega ----------
const PARTES_SITE = [
  ["Quartos", "4 opções"],
  ["Café da manhã", "Incluso"],
  ["Como chegar", "Mapa e rotas"],
];
const ergue = (dz, d) => ({ "--dz": dz, "--d": d });
function CenaSites() {
  return (
    <Iso>
      <Placa x={-150} y={-108} w={300} h={216} grossura={9} chao={20} className="st-base">
        <div className="st-barra">
          <i />
          <i />
          <i />
          <span>casadopatio.com.br</span>
        </div>
        <div className="st-linhas">
          <i />
          <i />
        </div>
      </Placa>
      <Placa x={-138} y={-78} w={276} h={96} z={3} grossura={3} chao={6} className="st-camada st-foto" style={ergue(46, 0)}>
        <img src={patio} alt="" loading="lazy" />
      </Placa>
      <Plano x={-126} y={-68} w={240} h={50} z={5} className="st-camada st-titulo" style={ergue(88, 1)}>
        <small>Pousada na serra</small>
        <p>Acorde com calma.</p>
      </Plano>
      {PARTES_SITE.map(([t, n], i) => (
        <Placa key={t} x={-138 + i * 94} y={26} w={88} h={40} z={3} grossura={3} chao={6} className="st-camada st-parte" style={ergue(30, 2 + i * 0.5)}>
          <b>{t}</b>
          <span>{n}</span>
        </Placa>
      ))}
      <Placa x={46} y={74} w={92} h={25} z={4} grossura={4} chao={8} cor="azul" className="st-camada st-botao" style={ergue(64, 4)}>
        Pedir reserva
      </Placa>
      <Plano x={90} y={86} w={20} h={26} z={9} className="st-cursor">
        <svg viewBox="0 0 20 26" aria-hidden="true">
          <path d="M2 2v19l5-5 4 9 4-2-4-8h7z" fill="#111319" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </Plano>
      <Placa x={-246} y={56} w={176} h={58} z={60} chao={30} cor="azul" className="st-aviso">
        <BellIcon weight="fill" />
        <div>
          <b>Novo pedido de reserva</b>
          <span>Ana · sexta a domingo · 2 pessoas</span>
        </div>
      </Placa>
    </Iso>
  );
}

// ---------- Aplicativos: o cliente agenda pelo celular e o horário cai na agenda da equipe ----------
const DIAS = [
  ["Seg", "14"],
  ["Ter", "15"],
  ["Qua", "16"],
  ["Qui", "17"],
];
const HORAS = [
  ["08:00", false],
  ["09:30", true],
  ["11:00", false],
  ["14:00", false],
  ["15:30", true],
  ["17:00", false],
];
function CenaApps() {
  return (
    <>
      <Corpo src={celular} w={820} h={800} por={2.6} />
      <Iso>
        <Plano x={-65} y={-137} w={130} h={274} z={16} className="sl-vidro ap-tela">
          <header>
            <small>Clínica Ipê</small>
            <b>Agendar consulta</b>
          </header>
          <div className="ap-dias">
            {DIAS.map(([d, n]) => (
              <span key={n} data-escolhido={n === "16"}>
                <small>{d}</small>
                {n}
              </span>
            ))}
          </div>
          <p className="ap-rotulo">Horários livres</p>
          <div className="ap-horas">
            {HORAS.map(([h, ocupado]) => (
              <span key={h} data-ocupado={ocupado} className={h === "14:00" ? "ap-hora-escolhida" : undefined}>
                {h}
              </span>
            ))}
          </div>
          <i className="ap-botao">
            <em>Confirmar 14h00</em>
            <em>
              <CheckIcon weight="bold" /> Confirmado
            </em>
          </i>
          <i className="ap-toque ap-toque-hora" />
          <i className="ap-toque ap-toque-botao" />
        </Plano>
        <Placa x={-188} y={30} w={136} h={66} z={56} chao={30} className="ap-agenda">
          <span>
            <CalendarCheckIcon weight="fill" /> Agenda da equipe
          </span>
          <b>Qua 16 · 14h00</b>
          <small>Nova consulta · Ana Souza</small>
        </Placa>
      </Iso>
    </>
  );
}

// ---------- IA: a nota atravessa o leitor e sai com um selo ----------
const NOTAS = [
  { n: "1048", itens: [["Luminária LED", "12"], ["Cabo de rede", "20"]], certo: true },
  { n: "1049", itens: [["Suporte metálico", "8"], ["Parafuso", "200"]], certo: false },
];
function Nota({ nota, i }) {
  return (
    <div className="ia-nota" data-nota={i}>
      <b>Nota {nota.n}</b>
      {nota.itens.map(([a, b], k) => (
        <p key={a} data-ruim={!nota.certo && k === 0}>
          {a} <span>{b}</span>
        </p>
      ))}
      <i />
      <i />
    </div>
  );
}
function CenaIA() {
  // A nota passa por dentro do leitor: uma cópia atrás dele, outra saindo na frente.
  return (
    <>
      <Iso>
        <Plano x={64} y={-90} w={330} h={180} className="ia-trilho">
          <div style={{ position: "absolute", left: u(-64), top: 0 }}>
            {NOTAS.map((n, i) => (
              <Nota key={n.n} nota={n} i={i} />
            ))}
          </div>
        </Plano>
      </Iso>
      <Corpo src={leitor} w={820} h={820} por={2.6} />
      <Iso>
        <Plano x={-37} y={-93} w={74} h={186} z={77} className="ia-visor">
          <b>IA</b>
          <span>Lendo e comparando</span>
          <i />
        </Plano>
        <Plano x={-386} y={-90} w={332} h={180} className="ia-trilho">
          <div style={{ position: "absolute", left: u(386), top: 0 }}>
            {NOTAS.map((n, i) => (
              <Nota key={n.n} nota={n} i={i} />
            ))}
          </div>
        </Plano>
        <Placa x={-250} y={48} w={152} h={46} z={24} chao={18} cor="verde" className="ia-selo ia-certo">
          <CheckIcon weight="bold" />
          <div>
            <b>Confere</b>
            <span>Igual ao pedido</span>
          </div>
        </Placa>
        <Placa x={-250} y={48} w={152} h={46} z={24} chao={18} cor="laranja" className="ia-selo ia-errado">
          <WarningIcon weight="bold" />
          <div>
            <b>Faltam 2 itens</b>
            <span>Avisar compras</span>
          </div>
        </Placa>
      </Iso>
    </>
  );
}

// ---------- Sistemas: o quadro de pedidos, com aviso do que está parado ----------
function Cartao({ x, y, z = 24, titulo, nota, cor, className }) {
  return (
    <Placa x={x} y={y} w={86} h={42} z={z} grossura={6} chao={z - 14 || 10} cor={cor} className={"si-cartao " + (className || "")}>
      <b>{titulo}</b>
      <span>{nota}</span>
    </Placa>
  );
}
function CenaSistemas() {
  return (
    <>
      <Corpo src={tela} w={1100} h={820} por={2.6} />
      <Iso>
        <Plano x={-149} y={-97} w={298} h={194} z={14} className="sl-vidro si-tela">
          <header>
            <b>Pedidos da semana</b>
            <span>Hoje, 16h</span>
          </header>
          {[
            ["Chegou", 2],
            ["Fazendo", 1],
            ["Pronto", 2],
          ].map(([c, n]) => (
            <section key={c}>
              <b>{c}</b>
              <small>{n}</small>
            </section>
          ))}
        </Plano>
        <Cartao x={50} y={-22} titulo="Pedido 368" nota="Entregue hoje" />
        <Cartao x={-43} y={-22} titulo="Pedido 370" nota="Com a Paula" />
        <Cartao x={-136} y={-22} titulo="Pedido 372" nota="Falta aprovar" />
        <Cartao x={-136} y={36} z={30} titulo="Pedido 369" nota="Parado há 2 dias" cor="laranja" className="si-parado" />
        <Cartao x={50} y={36} z={30} titulo="Pedido 371" nota="Padaria Aurora" cor="azul" className="si-anda" />
        <Placa x={-34} y={106} w={170} h={50} z={48} chao={26} className="si-alerta">
          <BellIcon weight="fill" />
          <div>
            <b>Pedido 369 parado</b>
            <span>Aviso enviado para a Paula</span>
          </div>
        </Placa>
      </Iso>
    </>
  );
}

// ---------- Treinamento: cada área aperta a sua tecla e pratica uma tarefa dela com IA ----------
const AREAS = [
  { nome: "Vendas", pedido: "Escreva a proposta da Padaria Aurora com os itens do pedido.", resposta: "Proposta pronta. Confira o desconto da linha 3 antes de enviar.", x: -58, y: -58 },
  { nome: "Compras", pedido: "Compare os três orçamentos de embalagem.", resposta: "O mais barato cobra frete à parte. Veja a tabela.", x: 58, y: -58 },
  { nome: "Financeiro", pedido: "Ache o que não bate entre o extrato e a planilha.", resposta: "Três lançamentos estão diferentes. Marquei cada um.", x: 58, y: 58 },
  { nome: "RH", pedido: "Monte a escala de dezembro com as folgas pedidas.", resposta: "Escala pronta. Duas folgas caem no mesmo dia.", x: -58, y: 58 },
];
function CenaTreino() {
  return (
    <>
      <div className="tr-teclas" style={naTela(22, 58)}>
        {AREAS.map((a, i) => (
          <div key={a.nome} className="tr-tecla" style={{ ...naTela(a.x, a.y), "--i": i }}>
            <img src={teclaBranca} alt="" loading="lazy" draggable="false" />
            <img className="tr-azul" src={teclaAzul} alt="" loading="lazy" draggable="false" />
            <b>{a.nome}</b>
          </div>
        ))}
      </div>
      <Iso>
        <Placa x={-78} y={-176} w={226} h={150} z={70} chao={40} className="tr-chat">
          <header>
            <SparkleIcon weight="fill" />
            <span>Aula prática</span>
          </header>
          {AREAS.map((a, i) => (
            <div key={a.nome} className="tr-conversa" style={{ "--i": i }}>
              <b>{a.nome}</b>
              <p className="tr-pedido">{a.pedido}</p>
              <p className="tr-resposta">{a.resposta}</p>
              <small>
                <CheckIcon weight="bold" /> A equipe conferiu antes de usar
              </small>
            </div>
          ))}
        </Placa>
      </Iso>
    </>
  );
}

// ---------- Mentoria: três degraus que a gente sobe junto com a empresa ----------
const DEGRAUS = [
  { src: pilar1, h: 56, x: -116, nome: "Escolher por onde começar" },
  { src: pilar2, h: 112, x: 0, nome: "Testar com a equipe" },
  { src: pilar3, h: 176, x: 116, nome: "Medir e decidir o próximo passo" },
];
function CenaMentoria() {
  return DEGRAUS.map((d, i) => (
    <div key={d.nome} className="me-degrau" style={{ "--i": i }}>
      <Corpo src={d.src} w={560} h={620} por={2.4} cy={-40} x={d.x} y={0} />
      <Iso>
        <Plano x={d.x - 44} y={-44} w={88} h={88} z={d.h} className="me-topo">
          <i>
            <span>{i + 1}</span>
            <CheckIcon weight="bold" />
          </i>
          <b>{d.nome}</b>
        </Plano>
      </Iso>
    </div>
  ));
}

// ciclo: duração da animação, em segundos; marcas: onde cada passo começa, de 0 a 1.
const VITRINE = [
  {
    id: "sites",
    frase: "Quem visita entende sua oferta e já deixa o pedido feito.",
    acao: "Quero um site",
    Cena: CenaSites,
    ciclo: 9,
    marcas: [0, 0.27, 0.44],
    passos: ["A gente monta o site com a sua oferta, parte por parte.", "Quem visita entende o que você faz e pede a reserva ali mesmo.", "O pedido chega para a sua equipe com tudo preenchido."],
  },
  {
    id: "apps",
    frase: "O cliente agenda pelo celular e o horário já cai na agenda da equipe.",
    acao: "Quero um aplicativo",
    Cena: CenaApps,
    ciclo: 8,
    marcas: [0, 0.3, 0.42],
    passos: ["O cliente escolhe o dia e um horário livre.", "Confirma pelo celular, sem trocar mensagem.", "O horário entra direto na agenda da equipe."],
  },
  {
    id: "ai",
    frase: "A IA confere a papelada. O que não bate vai para a sua equipe.",
    acao: "Quero automatizar",
    Cena: CenaIA,
    ciclo: 5.5,
    marcas: [0, 0.18, 0.56],
    passos: ["A nota chega e a IA lê os itens.", "Ela compara cada item com o pedido de compra.", "O que bate segue. O que não bate vai para a equipe, com o motivo."],
  },
  {
    id: "systems",
    frase: "Pedidos, prazos e documentos num lugar só. O que está parado aparece.",
    acao: "Quero um sistema",
    Cena: CenaSistemas,
    ciclo: 8,
    marcas: [0, 0.22, 0.52],
    passos: ["Todos os pedidos aparecem num quadro só.", "Quem faz o serviço atualiza o andamento.", "O que está parado ganha um aviso para o responsável."],
  },
  {
    id: "training",
    frase: "Cada área pratica com IA nas tarefas que já faz todo dia.",
    acao: "Quero treinar a equipe",
    Cena: CenaTreino,
    ciclo: 10,
    marcas: [0, 0.25, 0.5, 0.75],
    passos: ["Vendas pratica com uma proposta de verdade.", "Compras compara orçamentos.", "Financeiro confere a planilha.", "E o RH monta a escala. Sempre conferindo a resposta da IA."],
  },
  {
    id: "mentoring",
    frase: "A gente acompanha sua empresa: escolhe por onde começar, testa junto e mede o resultado.",
    acao: "Quero uma mentoria",
    Cena: CenaMentoria,
    ciclo: 9,
    marcas: [0, 0.42, 0.68],
    passos: ["Escolhemos juntos a primeira tarefa para usar IA.", "Testamos com a sua equipe, no trabalho de verdade.", "Medimos o resultado e decidimos o próximo passo."],
  },
];

function Quadro({ item, motion, setServico, abrir }) {
  const raiz = useRef(null);
  const [vivo, setVivo] = useState(false);
  const s = servicoPorId(item.id);
  // A cena só se mexe enquanto está na tela.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVivo(e.isIntersecting), { rootMargin: "-18% 0px -18% 0px" });
    io.observe(raiz.current);
    return () => io.disconnect();
  }, []);
  return (
    <li className={"sl-quadro sl-" + item.id} id={s.ancora} ref={raiz} data-vivo={vivo && motion}>
      <div className="sl-texto">
        <h3>{s.nome}</h3>
        <p>{item.frase}</p>
      </div>
      <div className="sl-cena" aria-hidden="true">
        <div className="sl-mesa">
          <item.Cena />
        </div>
      </div>
      <button type="button" className="sl-abrir" onClick={(e) => abrir(item.id, e.currentTarget)} aria-haspopup="dialog">
        <span className="sr">Ver o exemplo de {s.nome}</span>
        <span className="sl-ver" aria-hidden="true">
          <ArrowsOutSimpleIcon weight="bold" />
          <em>Ver exemplo</em>
        </span>
      </button>
      <a className="sl-link" href="#contato" onClick={() => setServico(item.id)}>
        {item.acao}
        <ArrowRightIcon size={19} weight="bold" aria-hidden="true" />
      </a>
    </li>
  );
}

// O exemplo aberto: a cena grande, contada em passos que acompanham a animação.
function Exemplo({ id, fechar, motion, setServico }) {
  const caixa = useRef(null);
  const [passo, setPasso] = useState(0);
  const item = VITRINE.find((v) => v.id === id);
  const s = item && servicoPorId(item.id);

  useEffect(() => {
    const d = caixa.current;
    if (id && !d.open) d.showModal();
    if (!id && d.open) d.close();
  }, [id]);

  useEffect(() => {
    setPasso(0);
    if (!item || !motion) return;
    const inicio = performance.now();
    const t = setInterval(() => {
      const f = (((performance.now() - inicio) / 1000) % item.ciclo) / item.ciclo;
      setPasso(item.marcas.reduce((p, m, i) => (f >= m ? i : p), 0));
    }, 120);
    return () => clearInterval(t);
  }, [item, motion]);

  return (
    <dialog
      ref={caixa}
      className="ex"
      aria-labelledby="titulo-exemplo"
      onClose={() => !caixa.current.open && fechar()}
      onClick={(e) => e.target === caixa.current && caixa.current.close()}
    >
      {item && (
        <div className="ex-corpo" key={item.id}>
          <button autoFocus type="button" className="ex-fechar" onClick={() => caixa.current.close()} aria-label="Fechar o exemplo">
            <XIcon weight="bold" />
          </button>
          <div className={"ex-cena sl-" + item.id} data-vivo={motion} aria-hidden="true">
            <div className="sl-cena">
              <div className="sl-mesa">
                <item.Cena />
              </div>
            </div>
          </div>
          <div className="ex-texto">
            <p className="ex-rotulo">Exemplo, com dados fictícios</p>
            <h2 id="titulo-exemplo">{s.nome}</h2>
            <p className="ex-frase">{item.frase}</p>
            <ol className="ex-passos" data-movimento={motion}>
              {item.passos.map((p, i) => (
                <li key={p} data-atual={motion && i === passo}>
                  <span>{i + 1}</span>
                  {p}
                </li>
              ))}
            </ol>
            <p className="ex-sub">O que pode entrar</p>
            <ul className="ex-entregas">
              {s.entregas.map((x) => (
                <li key={x}>
                  <CheckIcon weight="bold" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
            <a
              className="botao azul ex-acao"
              href="#contato"
              onClick={() => {
                setServico(item.id);
                caixa.current.close();
              }}
            >
              {s.acao} <ArrowRightIcon size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

// Soluções: seis cenas 3D, uma por serviço. Clicar abre o exemplo contado em passos.
export function Solucoes({ setServico, motion }) {
  const [aberto, setAberto] = useState(null);
  const origem = useRef(null);
  function abrir(id, botao) {
    origem.current = botao;
    setAberto(id);
  }
  function fechar() {
    setAberto(null);
    origem.current?.focus({ preventScroll: true });
  }
  return (
    <section id="solucoes" className="sl" aria-labelledby="titulo-solucoes">
      <div className="limite">
        <header className="sl-topo">
          <p className="sobretitulo">
            <i aria-hidden="true" />
            Soluções
          </p>
          <h2 id="titulo-solucoes">
            O que a gente faz <em>pela sua empresa.</em>
          </h2>
          <p>Veja qual destas cenas parece com o seu dia a dia. Toque numa delas para ver o exemplo passo a passo.</p>
        </header>
        <ul className="sl-grade">
          {VITRINE.map((item) => (
            <Quadro key={item.id} item={item} motion={motion} setServico={setServico} abrir={abrir} />
          ))}
        </ul>
        <p className="sl-aviso">As cenas são exemplos, com empresas e dados fictícios.</p>
      </div>
      <Exemplo id={aberto} fechar={fechar} motion={motion} setServico={setServico} />
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { Icon, Mark } from "./base/interface.jsx";
import { CLIENTS } from "./base/src/content.js";
import logo from "./midia/3d/winfra-logo.webp";
import setaMp4 from "./midia/3d/seta.mp4";
import setaWebm from "./midia/3d/seta.webm";
import setaParada from "./midia/3d/seta.webp";
import { Capa } from "./Capa.jsx";
import { Cena } from "./Cena.jsx";
import { Solucoes } from "./Solucoes.jsx";
import { Contato } from "./Contato.jsx";
import { Metodo } from "./Metodo.jsx";
import { PERGUNTAS, TELEFONE, linkWhatsapp, montarMensagem, saudacao } from "./textos.js";
import { useEntrou, useMovimento } from "./movimento.js";

const MENU = [
  ["#solucoes", "Soluções"],
  ["#metodo", "Como trabalhamos"],
  ["#estudio", "Sobre"],
  ["#duvidas", "Dúvidas"],
];

function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const raiz = useRef(null);
  useEffect(() => {
    if (!aberto) return;
    const fora = (e) => !raiz.current.contains(e.target) && setAberto(false);
    const esc = (e) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      raiz.current.querySelector(".menu-toggle").focus();
    };
    addEventListener("pointerdown", fora);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("pointerdown", fora);
      removeEventListener("keydown", esc);
    };
  }, [aberto]);
  const links = MENU.map(([href, nome]) => (
    <a key={href} href={href} onClick={() => setAberto(false)}>
      {nome}
    </a>
  ));
  return (
    <header className="cabecalho" ref={raiz}>
      <div className="cabecalho-dentro">
        <a className="logo-link" href="#inicio" aria-label="WinfraBR, início">
          <Mark />
        </a>
        <nav className="nav-larga" aria-label="Principal">
          {links}
        </nav>
        <div className="cab-acoes">
          <a className="botao azul nav-cta" href="#contato">
            <span className="acao-longa">Conte sua tarefa</span>
            <span className="acao-curta">Conversar</span>
          </a>
          <button className="menu-toggle" aria-expanded={aberto} aria-controls="menu" aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto(!aberto)}>
            <Icon name={aberto ? "close" : "menu"} />
          </button>
        </div>
        <nav id="menu" className="menu-painel" aria-label="Menu" hidden={!aberto}>
          {links}
        </nav>
      </div>
    </header>
  );
}

// Para ver como fica com mais clientes: ?simular-clientes=12 (só no modo de desenvolvimento).
function listaDeClientes() {
  const n = import.meta.env.DEV && Number(new URLSearchParams(location.search).get("simular-clientes"));
  if (!n) return CLIENTS;
  return Array.from({ length: n }, (_, i) => ({ ...CLIENTS[i % CLIENTS.length], chave: i }));
}

// Faixa fina de logos rolando sem fim. Com poucos clientes, a lista se repete até encher a faixa;
// com muitos, ela só fica mais longa. Sem movimento, os logos ficam parados, lado a lado.
function Marcas({ motion }) {
  const [clientes] = useState(listaDeClientes);
  const repete = motion ? Math.max(1, Math.ceil(10 / clientes.length)) : 1;
  const volta = Array.from({ length: repete }, () => clientes).flat();
  const item = (c, i, copia) => {
    const repetido = copia || i >= clientes.length;
    return (
      <li key={(copia ? "b" : "a") + i} className={"faixa-logo faixa-" + c.id} aria-hidden={repetido || undefined}>
        <img src={c.logo} alt={repetido ? "" : c.name} width={c.width} height={c.height} loading="lazy" draggable="false" />
      </li>
    );
  };
  return (
    <section className="faixa-clientes" id="clientes" aria-labelledby="titulo-marcas" data-movimento={motion ? "on" : "off"}>
      <div>
        <h2 id="titulo-marcas">
          Empresas que já trabalharam <em>com a gente</em>
        </h2>
        <div className="faixa-janela">
          <ul className="faixa-trilho" style={{ "--duracao": volta.length * 4.5 + "s" }}>
            {volta.map((c, i) => item(c, i, false))}
            {motion && volta.map((c, i) => item(c, i, true))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Prazer: a seta do logo em 3D, flutuando em cima de uma tecla da capa.
function Sobre({ motion }) {
  const secao = useRef(null);
  const video = useRef(null);
  const entrou = useEntrou(secao, "0px 0px -20% 0px");
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (entrou) v.play().catch(() => {});
    else v.pause();
  }, [entrou, motion]);
  return (
    <section className="prazer3d" id="estudio" ref={secao} aria-labelledby="titulo-estudio" data-entrou={entrou || !motion}>
      <div className="limite prazer3d-grade">
        <div className="prazer3d-nome">
          <p className="sobretitulo">
            <i aria-hidden="true" />
            Quem somos
          </p>
          <h2 id="titulo-estudio">
            <em>Prazer,</em>
            <img src={logo} alt="WinfraBR" width="1600" height="465" />
          </h2>
          <p className="prazer3d-texto">
            Somos uma empresa de tecnologia que faz <b>software sob medida</b> e ensina equipes a <b>usar IA</b> no trabalho de todo dia. A gente começa por quem vive o problema: quem perde pedido entre mensagens, quem passa a manhã conferindo planilha.
          </p>
          <a className="botao azul" href="#contato">
            Conte sua tarefa <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="prazer3d-objeto" aria-hidden="true">
          {motion ? (
            <video ref={video} poster={setaParada} width="860" height="960" muted loop playsInline preload="metadata">
              <source src={setaMp4} type="video/mp4" />
              <source src={setaWebm} type="video/webm" />
            </video>
          ) : (
            <img src={setaParada} alt="" width="860" height="960" />
          )}
        </div>
      </div>
    </section>
  );
}

const sem = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const VAZIAS = new Set("que com para uma uns umas como voces vcs meu minha meus isso esse essa tem sao the por mais qual quais quando onde preciso ser sobre".split(" "));
const EXEMPLOS = ["Quanto custa?", "Integra com a minha planilha?", "Preciso ter o projeto pronto?", "E os dados dos meus clientes?"];

// Marca na pergunta as palavras procuradas, sem ligar para acentos.
function Realce({ texto, termos }) {
  if (!termos.length) return texto;
  const base = sem(texto);
  const marcas = new Array(texto.length).fill(false);
  termos.forEach((t) => {
    let i = base.indexOf(t);
    while (i >= 0) {
      marcas.fill(true, i, i + t.length);
      i = base.indexOf(t, i + t.length);
    }
  });
  const partes = [];
  let ini = 0;
  for (let i = 1; i <= texto.length; i++) {
    if (i === texto.length || marcas[i] !== marcas[ini]) {
      const trecho = texto.slice(ini, i);
      partes.push(marcas[ini] ? <mark key={ini}>{trecho}</mark> : trecho);
      ini = i;
    }
  }
  return partes;
}

function Duvidas({ motion }) {
  const campo = useRef(null);
  const [busca, setBusca] = useState("");
  const [aberta, setAberta] = useState(0);
  const termos = sem(busca)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2 && !VAZIAS.has(t));
  const lista = PERGUNTAS.map(([pergunta, resposta, chaves], i) => {
    const onde = sem(pergunta + " " + resposta + " " + chaves);
    return { pergunta, resposta, i, pontos: termos.filter((t) => onde.includes(t)).length + termos.filter((t) => sem(pergunta).includes(t)).length };
  });
  const achadas = termos.length ? lista.filter((x) => x.pontos > 0).sort((a, b) => b.pontos - a.pontos) : lista;
  const primeira = achadas[0]?.i ?? -1;
  useEffect(() => {
    if (termos.length) setAberta(primeira);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busca, primeira]);

  // O campo vazio "digita" exemplos de perguntas, para mostrar que dá para escrever do seu jeito.
  useEffect(() => {
    const el = campo.current;
    if (!motion) {
      el.placeholder = "Ex.: " + EXEMPLOS[0];
      return;
    }
    let n = 0;
    let letra = 0;
    let apagando = false;
    let espera;
    function passo() {
      const frase = EXEMPLOS[n % EXEMPLOS.length];
      if (document.activeElement === el) {
        el.placeholder = "Escreva sua dúvida";
        espera = setTimeout(passo, 400);
        return;
      }
      letra += apagando ? -1 : 1;
      el.placeholder = frase.slice(0, letra) + (apagando ? "" : "|");
      if (!apagando && letra >= frase.length) {
        apagando = true;
        el.placeholder = frase;
        espera = setTimeout(passo, 1700);
        return;
      }
      if (apagando && letra <= 0) {
        apagando = false;
        n++;
      }
      espera = setTimeout(passo, apagando ? 28 : 62);
    }
    espera = setTimeout(passo, 600);
    return () => clearTimeout(espera);
  }, [motion]);

  const perguntar = linkWhatsapp(`Olá, ${saudacao().toLowerCase()}! Tenho uma dúvida${busca.trim() ? ": " + busca.trim() : "."}`);
  const atual = achadas.find((x) => x.i === aberta) || null;
  const resposta = (x) => (
    <>
      <h3>{x.pergunta}</h3>
      <p>{x.resposta}</p>
    </>
  );
  return (
    <section className="duvidas-novas central-duvidas" id="duvidas" aria-labelledby="titulo-duvidas">
      <div className="limite">
        <header className="duvidas-topo">
          <div>
            <p className="sobretitulo">
              <i aria-hidden="true" />
              Dúvidas
            </p>
            <h2 id="titulo-duvidas">
              Antes <em>de começar.</em>
            </h2>
          </div>
          <p>Escreva do seu jeito. Se a resposta não estiver aqui, a pergunta vai direto para o nosso WhatsApp.</p>
        </header>

        <div className="central">
          <label className="busca-duvida">
            <span className="sr">Procure sua dúvida</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input ref={campo} type="search" value={busca} maxLength={140} onChange={(e) => setBusca(e.target.value)} autoComplete="off" enterKeyHint="search" />
            {busca && (
              <button type="button" onClick={() => (setBusca(""), campo.current.focus())} aria-label="Limpar busca">
                <Icon name="close" size={18} />
              </button>
            )}
          </label>
          <p className="sr" aria-live="polite">
            {termos.length ? (achadas.length ? `${achadas.length} ${achadas.length > 1 ? "perguntas encontradas" : "pergunta encontrada"}` : "Nenhuma pergunta encontrada") : ""}
          </p>

          <div className="central-corpo" data-vazio={!achadas.length}>
            {achadas.length > 0 && (
              <ul className="indice">
                {achadas.map((x) => (
                  <li key={x.pergunta} data-atual={aberta === x.i}>
                    <button aria-expanded={aberta === x.i} onClick={() => setAberta(x.i)}>
                      <span className="texto-pergunta">
                        <Realce texto={x.pergunta} termos={termos} />
                      </span>
                      <Icon name="arrow" size={18} />
                    </button>
                    {/* No celular, a resposta abre logo abaixo da pergunta. */}
                    <div className="resposta-junto" id={"r" + x.i} hidden={aberta !== x.i}>
                      <p>{x.resposta}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div className="resposta-painel" aria-live="polite">
              {atual ? (
                <div key={atual.i} className="resposta-conteudo">
                  {resposta(atual)}
                </div>
              ) : (
                <div className="resposta-conteudo">
                  <h3>{achadas.length ? "Escolha uma pergunta ao lado." : "Essa a gente responde melhor por mensagem."}</h3>
                  {!achadas.length && <p>Mande sua pergunta do jeito que escreveu. Respondemos pelo WhatsApp.</p>}
                </div>
              )}
              <a className={achadas.length ? "pergunte" : "pergunte botao azul"} href={perguntar} target="_blank" rel="noopener noreferrer">
                <WhatsappLogoIcon size={20} aria-hidden="true" />
                {busca.trim() ? "Perguntar isso no WhatsApp" : "Não achou? Pergunte no WhatsApp"}
              </a>
            </div>
            <a className="pergunte pergunte-visivel" href={perguntar} target="_blank" rel="noopener noreferrer">
              <WhatsappLogoIcon size={20} aria-hidden="true" />
              {achadas.length ? (busca.trim() ? "Não era isso? Perguntar no WhatsApp" : "Não achou? Pergunte no WhatsApp") : "Perguntar isso no WhatsApp"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Rodapé: baixo e claro. A marca, os caminhos do site e o WhatsApp numa linha só.
function Rodape({ movimento }) {
  const link = linkWhatsapp(montarMensagem({ servico: null, tarefa: "", nome: "" }));
  return (
    <footer className="rd">
      <div className="limite">
        <div className="rd-linha">
          <div className="rd-assinatura">
            <a className="logo-link" href="#inicio" aria-label="WinfraBR, voltar ao início">
              <Mark />
            </a>
            <p>Software sob medida e inteligência artificial para empresas.</p>
          </div>
          <nav aria-label="Rodapé">
            {MENU.map(([href, nome]) => (
              <a key={href} href={href}>
                {nome}
              </a>
            ))}
          </nav>
          <a className="rd-fone" href={link} target="_blank" rel="noopener noreferrer">
            <WhatsappLogoIcon size={20} weight="fill" aria-hidden="true" />
            {TELEFONE}
            <span className="sr"> (WhatsApp, abre em nova aba)</span>
          </a>
        </div>
        <div className="rd-base">
          <span>© {new Date().getFullYear()} WinfraBR</span>
          <a href="#inicio">
            Voltar ao topo
            <Icon name="arrow" size={15} />
          </a>
          <button type="button" onClick={movimento.alternar} aria-pressed={movimento.ativo}>
            <Icon name={movimento.ativo ? "pause" : "play"} size={15} />
            {movimento.ativo ? "Desativar animações" : "Ativar animações"}
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const movimento = useMovimento();
  const [servico, definir] = useState(null);
  const setServico = useCallback((id) => definir(id), []);
  const motion = movimento.ativo;
  return (
    <div className="se-proposta landing">
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Capa servico={servico} setServico={setServico} motion={motion} reduzido={movimento.reduzidoPeloSistema} ligarMovimento={movimento.alternar} />
        <Marcas motion={motion} />
        <Cena motion={motion} testar={() => setServico("systems")} />
        <Solucoes setServico={setServico} motion={motion} />
        <Metodo motion={motion} />
        <Sobre motion={motion} />
        <Duvidas motion={motion} />
        <Contato servico={servico} setServico={setServico} />
      </main>
      <Rodape movimento={movimento} />
    </div>
  );
}

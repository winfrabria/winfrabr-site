import { useEffect, useRef, useState } from "react";
import { StorefrontIcon } from "@phosphor-icons/react/dist/csr/Storefront";
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/csr/ChatCircleText";
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock";
import { ChartBarIcon } from "@phosphor-icons/react/dist/csr/ChartBar";
import tela from "./midia/3d/tela.webp";
import { Corpo, Iso, Placa, Plano } from "./iso.jsx";
import { Icon } from "./base/interface.jsx";
import { limite, useRolagem } from "./movimento.js";

// Uma loja fictícia. Quatro momentos da mesma segunda-feira, contados na tela de um tablet 3D.
const MOMENTOS = [
  {
    rotulo: "O pedido",
    titulo: "Segunda, 8h. O diretor quer os números.",
    texto: "O Marcos precisa das vendas da semana para a reunião das 10h. Ele pede para a Júlia, como faz toda segunda.",
  },
  {
    rotulo: "Sem sistema",
    titulo: "Três lugares e uma manhã inteira.",
    texto: "As vendas estão na planilha da loja, no arquivo do site e nos pedidos anotados do WhatsApp. A Júlia copia, cola e confere a soma. Termina perto das 11h, depois da reunião.",
  },
  {
    rotulo: "Com sistema",
    titulo: "As vendas já caem num lugar só.",
    texto: "Cada venda entra no sistema na hora em que acontece, venha da loja, do site ou do WhatsApp. O total da semana se monta sozinho.",
  },
  {
    rotulo: "A resposta",
    titulo: "8h02. O Marcos já tem os números.",
    texto: "A Júlia responde em dois minutos, sem copiar nada. É esse tipo de rotina que a gente transforma em sistema.",
  },
];

// De onde vêm as vendas, sem sistema.
const PAPEIS = [
  { id: "loja", Icone: StorefrontIcon, nome: "Planilha da loja", linha: "vendas_loja.xlsx", duvida: "Atualizada?" },
  { id: "site", Icone: GlobeIcon, nome: "Pedidos do site", linha: "relatorio (3).csv", duvida: "Qual arquivo?" },
  { id: "zap", Icone: ChatCircleTextIcon, nome: "Pedidos do WhatsApp", linha: "anotados no caderno", duvida: "Faltou algum?" },
];

const VENDAS = [
  ["Loja", 148],
  ["Site", 121],
  ["WhatsApp", 93],
];
const TOTAL = VENDAS.reduce((t, [, n]) => t + n, 0);
const HORAS = ["8h00", "10h52", "8h01", "8h02"];

function Tela() {
  return (
    <Plano x={-149} y={-97} w={298} h={194} z={14} className="sl-vidro ofi3-tela">
      <div className="ofi3-camada ofi3-conversa">
        <header>
          <span className="ofi3-avatar">M</span>
          <b>Marcos</b>
          <small>diretor</small>
        </header>
        <p className="ofi3-balao ofi3-entrada">
          Bom dia, Júlia! Me manda as vendas da semana até as 10h?
          <small>08:00</small>
        </p>
        <div className="ofi3-balao ofi3-saida">
          Bom dia! Foram {TOTAL} vendas. Segue o relatório.
          <span className="ofi3-anexo">
            <ChartBarIcon weight="bold" />
            <span>
              <b>Relatório da semana</b>
              <i>Loja, site e WhatsApp</i>
            </span>
          </span>
          <small>08:02 ✓✓</small>
        </div>
      </div>

      <div className="ofi3-camada ofi3-planilha">
        <header>relatorio_semana.xlsx</header>
        <table>
          <thead>
            <tr>
              <th>Origem</th>
              <th>Vendas</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Loja</td>
              <td>148</td>
            </tr>
            <tr>
              <td>Site</td>
              <td>121</td>
            </tr>
            <tr className="ofi3-falta">
              <td>WhatsApp</td>
              <td>
                <i />
              </td>
            </tr>
            <tr className="ofi3-soma">
              <td>Total</td>
              <td>conferir</td>
            </tr>
          </tbody>
        </table>
        <footer>
          <i />
          Copiando e colando… 2 de 3
        </footer>
      </div>

      <div className="ofi3-camada ofi3-painel">
        <header>
          <b>Vendas da semana</b>
          <small>atualizado agora</small>
        </header>
        <p className="ofi3-total">
          <strong>{TOTAL}</strong> vendas
        </p>
        <ul>
          {VENDAS.map(([nome, n], i) => (
            <li key={nome} style={{ "--v": n / VENDAS[0][1], "--i": i }}>
              <span>{nome}</span>
              <i />
              <b>{n}</b>
            </li>
          ))}
        </ul>
      </div>
    </Plano>
  );
}

// Onde cada fonte de vendas fica, na mesa (x, y, z). Quando o sistema chega, elas entram na tela.
const LUGARES = { loja: [-214, -150, 52], site: [70, 56, 58], zap: [-236, 52, 40] };

function Aparelho({ momento }) {
  return (
    <div className="ofi3" data-momento={momento} aria-hidden="true">
      <div className="ofi3-mesa">
        <Corpo src={tela} w={1100} h={820} por={2.6} />
        <Iso>
          <Tela />
          {PAPEIS.map(({ id, Icone, nome, linha, duvida }) => {
            const [x, y, z] = LUGARES[id];
            // Caminho até o meio da tela, descendo até a altura do vidro.
            const vx = -(x + 65) - 0.3533 * (z - 14);
            const vy = -(y + 32) + 0.8094 * (z - 14);
            return (
              <Placa key={id} x={x} y={y} w={136} h={64} z={z} chao={z * 0.5} className={"ofi3-papel ofi3-" + id} style={{ "--vx": vx, "--vy": vy }}>
                <span className="ofi3-duvida">{duvida}</span>
                <Icone weight="bold" />
                <b>{nome}</b>
                <small>{linha}</small>
              </Placa>
            );
          })}
          <Placa x={58} y={-176} w={128} h={46} z={46} chao={22} cor={momento === 1 ? "laranja" : "branca"} className="ofi3-relogio">
            <ClockIcon weight="bold" />
            <span>Segunda</span>
            <b key={momento}>{HORAS[momento]}</b>
          </Placa>
        </Iso>
      </div>
    </div>
  );
}

function useLargo(min) {
  const consulta = `(min-width: ${min}px)`;
  const [largo, setLargo] = useState(() => matchMedia(consulta).matches);
  useEffect(() => {
    const m = matchMedia(consulta);
    const mudar = () => setLargo(m.matches);
    m.addEventListener("change", mudar);
    return () => m.removeEventListener("change", mudar);
  }, [consulta]);
  return largo;
}

export function Cena({ motion, testar }) {
  const rolo = useRef(null);
  const fixo = useRef(null);
  const [momento, setMomento] = useState(0);
  const largo = useLargo(901);
  const fixar = motion && largo;

  useRolagem(
    rolo,
    (r) => {
      const topo = parseFloat(getComputedStyle(fixo.current).top) || 0;
      return limite((topo - r.top) / Math.max(1, r.height - fixo.current.offsetHeight));
    },
    (p) => {
      fixo.current.style.setProperty("--andamento", p.toFixed(4));
      setMomento(Math.min(MOMENTOS.length - 1, Math.floor(p * MOMENTOS.length)));
    },
    fixar,
  );

  function irPara(i) {
    if (!fixar) return setMomento(i);
    const r = rolo.current.getBoundingClientRect();
    const topo = parseFloat(getComputedStyle(fixo.current).top) || 0;
    const alvo = (i + 0.35) / MOMENTOS.length;
    scrollTo({ top: scrollY + r.top - topo + alvo * (r.height - fixo.current.offsetHeight), behavior: "smooth" });
  }

  const m = MOMENTOS[momento];
  const ultimo = momento === MOMENTOS.length - 1;
  return (
    <section className="ofi" id="rotina" aria-labelledby="titulo-cena" data-modo={fixar ? "fixo" : "passos"}>
      <div className="ofi-rolo" ref={rolo}>
        <div className="ofi-fixo" ref={fixo}>
          <div className="limite ofi-grade">
            <div className="ofi-texto">
              <p className="sobretitulo">
                <i aria-hidden="true" />
                Exemplo de rotina
              </p>
              <h2 id="titulo-cena">
                Toda segunda, <em>o mesmo relatório.</em>
              </h2>
              <ol className="ofi-linha" aria-label="Momentos do exemplo">
                {MOMENTOS.map((x, i) => (
                  <li key={x.rotulo}>
                    <button type="button" onClick={() => irPara(i)} aria-current={i === momento ? "step" : undefined} data-passou={i < momento}>
                      <span>{i + 1}</span>
                      {x.rotulo}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="ofi-relato" key={momento} aria-live="polite">
                <h3>{m.titulo}</h3>
                <p>{m.texto}</p>
              </div>
              <div className="ofi-acoes">
                {!fixar && !ultimo && (
                  <button type="button" className="botao" onClick={() => setMomento(momento + 1)}>
                    Próximo momento <Icon name="arrow" size={18} />
                  </button>
                )}
                {(ultimo || fixar) && (
                  <a className="botao azul" href="#contato" onClick={testar} data-visivel={ultimo}>
                    Quero um sistema assim <Icon name="arrow" size={18} />
                  </a>
                )}
              </div>
            </div>
            <Aparelho momento={momento} />
          </div>
        </div>
      </div>
    </section>
  );
}

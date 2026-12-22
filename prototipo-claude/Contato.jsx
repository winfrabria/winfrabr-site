import { useEffect, useRef, useState } from "react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { ChecksIcon } from "@phosphor-icons/react/dist/csr/Checks";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { Icon } from "./base/interface.jsx";
import { SERVICOS, TELEFONE, linkWhatsapp, montarMensagem, servicoPorId } from "./textos.js";
import { useEntrou } from "./movimento.js";

const MAXIMO = 500;

// Exemplos que a pessoa pode tocar para começar o texto.
const EXEMPLOS = [
  "Toda segunda, alguém junta as vendas de três planilhas para montar o relatório.",
  "Os pedidos chegam pelo WhatsApp e se perdem entre as conversas.",
];

// O número da pergunta vira um visto quando ela está respondida.
function Passo({ n, feito }) {
  return (
    <i className="fc3-num" data-feito={feito} aria-hidden="true">
      {feito ? <CheckIcon weight="bold" /> : n}
    </i>
  );
}

function Balao({ texto }) {
  // *negrito* como o WhatsApp mostra.
  return texto.split(/(\*[^*\n]+\*)/).map((t, i) => (/^\*.+\*$/.test(t) ? <b key={i}>{t.slice(1, -1)}</b> : t));
}

// Hora do aparelho, para a prévia parecer a conversa de verdade.
function useHora() {
  const [agora, setAgora] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setAgora(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  return agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

export function Contato({ servico, setServico }) {
  const secao = useRef(null);
  const campo = useRef(null);
  const entrou = useEntrou(secao, "0px 0px -35% 0px");
  const hora = useHora();
  const [tarefa, setTarefa] = useState("");
  const [nome, setNome] = useState("");
  const [copiada, setCopiada] = useState(false);
  const s = servicoPorId(servico);
  const dica = s && s.dica.replace(/^Ex\.:\s*/, "");
  const exemplos = s ? [dica.charAt(0).toUpperCase() + dica.slice(1), EXEMPLOS[0]] : EXEMPLOS;
  const mensagem = montarMensagem({ servico, tarefa, nome });
  const link = linkWhatsapp(mensagem);

  // A caixa acompanha o texto, sem barra de rolagem interna.
  useEffect(() => {
    const c = campo.current;
    c.style.height = "auto";
    c.style.height = c.scrollHeight + 2 + "px";
  }, [tarefa]);

  useEffect(() => {
    if (!copiada) return;
    const t = setTimeout(() => setCopiada(false), 2200);
    return () => clearTimeout(t);
  }, [copiada]);

  function atalho(e) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      window.open(link, "_blank", "noopener,noreferrer");
    }
  }
  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensagem.replaceAll("*", ""));
      setCopiada(true);
    } catch {
      setCopiada(false);
    }
  }
  const feitos = [!!nome.trim(), !!s, tarefa.trim().length > 8];
  return (
    <section className="compositor fc3" id="contato" ref={secao} data-entrou={entrou} aria-labelledby="titulo-contato">
      <div className="limite">
        <div className="fc3-cartao">
          <div className="fc3-form">
            <p className="sobretitulo">
              <i aria-hidden="true" />
              Fale com a gente
            </p>
            <h2 id="titulo-contato" tabIndex={-1}>
              Qual tarefa <em>toma o tempo</em> <span className="junto">da sua equipe?</span>
            </h2>
            <p className="fc3-lead">Três respostas rápidas e a mensagem fica pronta para enviar pelo WhatsApp.</p>

            <div className="fc3-campo">
              <label htmlFor="fc-nome">
                <Passo n={1} feito={feitos[0]} />
                Como podemos te chamar? <small>opcional</small>
              </label>
              <input id="fc-nome" type="text" autoComplete="name" maxLength={60} value={nome} placeholder="Seu nome" onChange={(e) => setNome(e.target.value)} onKeyDown={atalho} />
            </div>

            <fieldset className="fc3-campo">
              <legend>
                <Passo n={2} feito={feitos[1]} />
                Sobre o que você quer conversar?
              </legend>
              <div className="opcoes">
                {SERVICOS.map((item) => (
                  <label key={item.id}>
                    <input type="radio" name="servico" checked={servico === item.id} onChange={() => setServico(item.id)} />
                    <span>
                      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={item.desenho} />
                      </svg>
                      {item.nome}
                    </span>
                  </label>
                ))}
                <label>
                  <input type="radio" name="servico" checked={!s} onChange={() => setServico(null)} />
                  <span>Ainda não sei</span>
                </label>
              </div>
            </fieldset>

            <div className="fc3-campo">
              <label htmlFor="fc-tarefa">
                <Passo n={3} feito={feitos[2]} />
                Como essa tarefa funciona hoje?
              </label>
              <textarea
                id="fc-tarefa"
                ref={campo}
                rows={3}
                maxLength={MAXIMO}
                value={tarefa}
                placeholder="Conte do seu jeito, como contaria a um colega."
                onChange={(e) => setTarefa(e.target.value)}
                onKeyDown={atalho}
                aria-describedby="fc-tarefa-ajuda"
              />
              <div className="fc3-dica">
                <small id="fc-tarefa-ajuda" data-perto={tarefa.length > MAXIMO - 80}>
                  {tarefa.length > MAXIMO - 80 ? `Faltam ${MAXIMO - tarefa.length} caracteres` : "Duas linhas bastam. Não inclua dados de clientes."}
                </small>
                {!tarefa.trim() && (
                  <button type="button" onClick={() => (setTarefa(exemplos[0]), campo.current.focus())}>
                    Usar um exemplo
                  </button>
                )}
              </div>
            </div>
          </div>

          <aside className="fc3-envio" aria-label="Prévia e envio">
            <p className="fc3-envio-topo">
              <span>Prévia da mensagem</span>
              <span>{feitos.filter(Boolean).length} de 3 respondidas</span>
            </p>
            <div className="conversa">
              <header>
                <WhatsappLogoIcon size={22} weight="fill" aria-hidden="true" />
                <div>
                  <strong>WhatsApp</strong>
                  <span>{TELEFONE}</span>
                </div>
              </header>
              <div className="mensagens">
                <span className="dia" aria-hidden="true">Hoje</span>
                <p className="balao" aria-label="Prévia da sua mensagem" key={servico || "geral"}>
                  <Balao texto={mensagem} />
                  <small aria-hidden="true">
                    {hora}
                    <ChecksIcon size={16} weight="bold" />
                  </small>
                </p>
              </div>
            </div>
            <a className="fc3-enviar" href={link} target="_blank" rel="noopener noreferrer">
              <WhatsappLogoIcon size={22} weight="fill" aria-hidden="true" />
              Enviar pelo WhatsApp
              <span className="sr"> (abre em nova aba)</span>
            </a>
            <div className="fc3-extra">
              <p>Nada é enviado até você confirmar no WhatsApp.</p>
              <button type="button" onClick={copiar} data-copiada={copiada}>
                <Icon name={copiada ? "check" : "copy"} size={16} />
                {copiada ? "Copiada" : "Copiar texto"}
              </button>
            </div>
            <p className="sr" aria-live="polite">
              {copiada ? "Mensagem copiada." : ""}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

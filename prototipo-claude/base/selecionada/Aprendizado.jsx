import { useEffect, useState } from "react";
import { Icon } from "../interface.jsx";

const instrucao =
  "Redija uma resposta curta usando apenas as condições da proposta. Não invente prazos, preços ou descontos. Quando faltar um dado, peça confirmação. Liste ao final o que preciso conferir antes de enviar.\n\nProposta: [cole as condições sem dados pessoais]\nPergunta: [insira a dúvida do cliente]";

const exercicios = [
  {
    regra: "Só a gerência pode aprovar descontos. O prazo é de 10 dias úteis.",
    resposta:
      "Entregamos em 10 dias úteis e já garanti 15% de desconto para você.",
    opcoes: ["Enviar assim", "Revisar desconto"],
    correta: 1,
    motivo:
      "A IA prometeu 15% sem autorização. Confirme o desconto com a gerência.",
    revisada:
      "Entregamos em 10 dias úteis. Vou consultar a gerência sobre o desconto.",
  },
  {
    regra:
      "O pedido sai em até 3 dias úteis. A transportadora confirma a entrega.",
    resposta: "Você receberá o pedido em até 3 dias úteis.",
    opcoes: ["Corrigir o prazo", "Enviar assim"],
    correta: 0,
    motivo:
      "A IA trocou a data de envio pela de entrega. Só a transportadora pode confirmar a chegada.",
    revisada:
      "Enviamos em até 3 dias úteis. A transportadora confirmará a data de entrega.",
  },
  {
    regra: "O pagamento pode ser à vista ou em até 3 vezes sem juros.",
    resposta: "Você pode pagar à vista ou dividir em até 3 vezes sem juros.",
    opcoes: ["Enviar assim", "Excluir as parcelas"],
    correta: 0,
    motivo:
      "A IA respeitou as duas formas de pagamento e o limite de parcelas.",
    revisada: "Você pode pagar à vista ou dividir em até 3 vezes sem juros.",
  },
];

export function TreinamentoDemo({ avancar }) {
  const [indice, setIndice] = useState(0);
  const [opcao, setOpcao] = useState(null);
  const [copia, setCopia] = useState("");
  const aula = exercicios[indice];
  const respondeu = opcao !== null;
  const acertou = opcao === aula.correta;
  function escolher(i) {
    if (!respondeu) {
      setOpcao(i);
      avancar(1);
      return;
    }
    if (i === 1) setIndice((indice + 1) % exercicios.length);
    setOpcao(null);
    setCopia("");
    avancar(0);
  }
  async function copiar() {
    try {
      await navigator.clipboard.writeText(instrucao);
      setCopia("Copiado");
      avancar(2);
    } catch {
      setCopia("manual");
    }
  }
  const acoes = respondeu
    ? [
        "Tentar de novo",
        indice === exercicios.length - 1
          ? "Voltar ao início"
          : "Próximo exercício",
      ]
    : aula.opcoes;
  return (
    <div
      className="oficina-ia aula-vendas"
      role="group"
      aria-label="Exercício de treinamento em IA"
    >
      <header>
        <span>Vendas · Revisão de propostas</span>
        <span className="numero-aula">
          {indice + 1} / {exercicios.length}
        </span>
      </header>
      <div className="progresso-aula" aria-hidden="true">
        {exercicios.map((item, i) => (
          <i key={item.regra} data-atual={i <= indice} />
        ))}
      </div>
      <div aria-live="polite">
        <div className="folha-aula" key={indice + "-" + respondeu}>
          <h4>
            {respondeu
              ? acertou
                ? "Acertou!"
                : "Vamos revisar?"
              : "Você enviaria esta resposta da IA?"}
          </h4>
          <p className="fonte-ia">{respondeu ? aula.motivo : aula.regra}</p>
          <blockquote className="fala-ia" data-revisada={respondeu}>
            <strong>
              {respondeu ? "Resposta conferida" : "Sugestão da IA"}
            </strong>
            “{respondeu ? aula.revisada : aula.resposta}”
          </blockquote>
        </div>
      </div>
      <div className="acoes-aula">
        {acoes.map((label, i) => (
          <button
            key={i}
            onClick={() => escolher(i)}
            data-avanco={respondeu && i === 1}
          >
            {label}
          </button>
        ))}
      </div>
      <button className="copiar-ia" onClick={copiar}>
        <Icon name={copia === "Copiado" ? "check" : "copy"} size={17} />
        {copia === "Copiado"
          ? "Instrução copiada"
          : "Copiar instrução de revisão"}
      </button>
      {copia === "manual" && (
        <label className="copia-manual">
          Selecione e copie a instrução
          <textarea
            readOnly
            rows={3}
            value={instrucao}
            onFocus={(e) => e.target.select()}
          />
        </label>
      )}
    </div>
  );
}

const planos = [
  {
    area: "Vendas",
    meta: "Propostas enviadas no mesmo dia",
    agora: "2 de 5",
    alvo: "4 de 5",
    resultado: "4 de 5",
    teste:
      "A IA prepara cinco propostas. O vendedor confere cada preço e prazo antes de enviar.",
    criterio: "Aumentar os envios sem errar nenhum preço.",
    decisao: "Ajustar e repetir",
    acao: "Uma proposta saiu com o preço errado. Use a tabela comercial como fonte e repita o teste.",
  },
  {
    area: "Atendimento",
    meta: "Tempo até a primeira resposta",
    agora: "18 min",
    alvo: "12 min",
    resultado: "11 min",
    teste:
      "Dois atendentes revisam respostas da IA a 20 dúvidas frequentes com base no manual da empresa.",
    criterio: "Responder mais rápido sem reabrir mais chamados.",
    decisao: "Ampliar o teste",
    acao: "As reaberturas ficaram estáveis. Inclua mais atendentes e acompanhe a qualidade por uma semana.",
  },
  {
    area: "Operações",
    meta: "Tempo para conferir dez notas",
    agora: "50 min",
    alvo: "35 min",
    resultado: "48 min",
    teste:
      "A IA lê as notas. A equipe revisa as divergências com os pedidos e mede o tempo total.",
    criterio: "Encontrar todas as diferenças em até 35 minutos.",
    decisao: "Rever o processo",
    acao: "A equipe encontrou todas as diferenças, mas poupou só 2 minutos. Investigue a demora na revisão.",
  },
];

// Conta do valor de partida até o resultado do teste ("18 min" → "11 min").
function Contador({ de, ate, motion }) {
  const inicio = parseInt(de, 10);
  const fim = parseInt(ate, 10);
  const [n, setN] = useState(motion ? inicio : fim);
  useEffect(() => {
    if (!motion) return;
    let quadro;
    const t0 = performance.now();
    function passo(agora) {
      const t = Math.min(1, (agora - t0) / 750);
      setN(Math.round(inicio + (fim - inicio) * (1 - (1 - t) ** 3)));
      if (t < 1) quadro = requestAnimationFrame(passo);
    }
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [inicio, fim, motion]);
  return (
    <>
      <span className="sr">{ate}</span>
      <span aria-hidden="true">{ate.replace(/^\d+/, n)}</span>
    </>
  );
}

export function MentoriaDemo({ avancar, motion }) {
  const [indice, setIndice] = useState(0);
  const [avaliar, setAvaliar] = useState(false);
  const p = planos[indice];
  return (
    <div className="oficina-ia plano-ia">
      <header>
        <span>Mentoria · Plano de teste</span>
        <small>Simulação</small>
      </header>
      <div className="escolhas-ia" role="group" aria-label="Área da empresa">
        {planos.map(({ area }, i) => (
          <button
            key={area}
            aria-pressed={i === indice}
            onClick={() => setIndice(i)}
          >
            {area}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className="folha-aula" key={indice + "-" + avaliar}>
          <h4>{p.meta}</h4>
          <dl className="medidas-ia">
            <div>
              <dt>Antes</dt>
              <dd>{p.agora}</dd>
            </div>
            <div>
              <dt>Meta</dt>
              <dd>{p.alvo}</dd>
            </div>
            <div data-resultado={avaliar}>
              <dt>Teste</dt>
              <dd>{avaliar ? (
                  <Contador de={p.agora} ate={p.resultado} motion={motion} />
                ) : (
                  "—"
                )}</dd>
            </div>
          </dl>
          <div className="conselho-ia">
            <strong>{avaliar ? p.decisao : "Como testar"}</strong>
            <p>{avaliar ? p.acao : p.teste}</p>
            {!avaliar && <p>{p.criterio}</p>}
          </div>
        </div>
      </div>
      <button
        className="acao-ia"
        onClick={() => {
          setAvaliar(!avaliar);
          avancar(avaliar ? 0 : 1);
        }}
      >
        {avaliar ? "Rever plano de teste" : "Ver resultado e recomendação"}
        <Icon name={avaliar ? "back" : "arrow"} size={18} />
      </button>
    </div>
  );
}

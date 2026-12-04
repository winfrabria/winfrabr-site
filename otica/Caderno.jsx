import { useEffect, useRef, useState } from 'react';
import { ReceiptIcon } from '@phosphor-icons/react/dist/csr/Receipt';
import { Icon } from './interface.jsx';

const pedidos = [
  {
    servico: 'Instalação de luminárias',
    unidade: 'luminária',
    quantidade: 3,
    preco: 120,
    local: 'Loja Centro',
    mensagem:
      'Olá! Quanto fica para instalar três luminárias na nossa loja do Centro?',
  },
  {
    servico: 'Montagem de pontos de rede',
    unidade: 'ponto',
    quantidade: 2,
    preco: 160,
    local: 'Unidade Norte',
    mensagem:
      'Precisamos de dois pontos de rede na unidade Norte. Vocês podem passar um orçamento?',
  },
];
const moeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});
export const etapasOrcamento = [
  {
    titulo: 'Entender o pedido',
    texto:
      'Primeiro, vemos como sua equipe recebe o pedido e quais informações precisa ter para responder.',
    entrega: 'O serviço, o local e a quantidade que entram no orçamento.',
  },
  {
    titulo: 'Desenhar a tela',
    texto:
      'Você experimenta o formulário. Neste exemplo, basta alterar a quantidade para conferir se o total faz sentido.',
    entrega: 'Um protótipo que você consegue testar antes do desenvolvimento.',
  },
  {
    titulo: 'Testar a aprovação',
    texto:
      'A equipe constrói o fluxo e testa com você. Aqui, a aprovação muda a situação da proposta dentro do sistema.',
    entrega: 'Uma proposta que registra o aceite do cliente.',
  },
  {
    titulo: 'Acompanhar o uso',
    texto:
      'Depois de usar o sistema, a equipe quer saber quem ainda precisa de uma resposta. O painel passa a mostrar os orçamentos por situação.',
    entrega: 'Uma melhoria baseada no trabalho de quem usa o sistema.',
  },
];
const titulos = [
  'Pedido recebido',
  'Montar orçamento',
  'Proposta comercial',
  'Painel de orçamentos',
];
const statusPendente = 'Aguardando aprovação',
  statusAprovado = 'Aprovado';
export function Caderno({ stage, onStage }) {
  const [selecao, setSelecao] = useState(0),
    [rascunho, setRascunho] = useState({ item: 0, qtd: '3' });
  const [proposta, setProposta] = useState({
      item: 0,
      quantidade: 3,
      aprovada: false,
    }),
    [filtro, setFiltro] = useState('Todos');
  const cab = useRef(null),
    focar = useRef(false);
  useEffect(() => {
    if (focar.current) {
      cab.current?.focus({ preventScroll: true });
      focar.current = false;
    }
  }, [stage]);
  const avanca = (n) => {
    focar.current = true;
    onStage(n);
  };
  const original = pedidos[selecao],
    item = pedidos[rascunho.item],
    pronto = pedidos[proposta.item],
    qtd = Number(rascunho.qtd);
  const valida = Number.isInteger(qtd) && qtd >= 1 && qtd <= 99;
  const historico = [
    {
      id: '024',
      nome: pronto.servico,
      valor: pronto.preco * proposta.quantidade,
      aprovada: proposta.aprovada,
    },
    { id: '023', nome: 'Revisão de cabeamento', valor: 240, aprovada: true },
    { id: '022', nome: 'Instalação de tomadas', valor: 180, aprovada: false },
  ];
  const exibidos = historico.filter(
    (o) => filtro === 'Todos' || (filtro === 'Aprovados') === o.aprovada,
  );
  function preparar(e) {
    e.preventDefault();
    if (!valida) return;
    setProposta((atual) =>
      atual.item === rascunho.item && atual.quantidade === qtd
        ? atual
        : { item: rascunho.item, quantidade: qtd, aprovada: false },
    );
    avanca(2);
  }
  return (
    <div className="mesa-orcamento">
      <article
        className="software-orcamento"
        aria-label="Demonstração de um sistema de orçamentos"
      >
        <header className="topo-orcamento">
          <span>
            <ReceiptIcon size={20} aria-hidden="true" /> Orçamentos
          </span>
          <small>Demonstração</small>
        </header>
        <div className="interior-orcamento" key={stage}>
          <h3 tabIndex={-1} ref={cab}>
            {titulos[stage]}
          </h3>
          {stage === 0 && (
            <>
              <label className="campo-orcamento">
                Mensagem de
                <select
                  value={selecao}
                  onChange={(e) => setSelecao(Number(e.target.value))}
                >
                  {pedidos.map((p, i) => (
                    <option value={i} key={p.local}>
                      {p.local}
                    </option>
                  ))}
                </select>
              </label>
              <blockquote className="conversa-pedido">
                “{original.mensagem}”
              </blockquote>
              <button
                className="acao-doc"
                onClick={() => {
                  setRascunho({
                    item: selecao,
                    qtd: String(original.quantidade),
                  });
                  avanca(1);
                }}
              >
                Montar orçamento <Icon name="arrow" size={16} />
              </button>
            </>
          )}
          {stage === 1 && (
            <form onSubmit={preparar} className="montar-proposta">
              <p className="servico-escolhido">{item.servico}</p>
              <div className="valores-proposta">
                <label className="campo-orcamento">
                  Quantidade
                  <input
                    type="number"
                    min="1"
                    max="99"
                    step="1"
                    required
                    value={rascunho.qtd}
                    onChange={(e) =>
                      setRascunho({ ...rascunho, qtd: e.target.value })
                    }
                  />
                </label>
                <div>
                  <small>Valor por {item.unidade}</small>
                  <b>{moeda.format(item.preco)}</b>
                </div>
              </div>
              <div className="total-proposta" aria-live="polite">
                <span>Total de exemplo</span>
                <strong>{valida ? moeda.format(qtd * item.preco) : '—'}</strong>
              </div>
              <button className="acao-doc" disabled={!valida}>
                Ver proposta <Icon name="arrow" size={16} />
              </button>
            </form>
          )}
          {stage === 2 && (
            <>
              <div className="linha-proposta">
                <span>Nº 024 · {pronto.local}</span>
                <span
                  className="situacao"
                  role="status"
                  data-aprovada={proposta.aprovada}
                >
                  {proposta.aprovada ? statusAprovado : statusPendente}
                </span>
              </div>
              <div className="corpo-proposta">
                <b>{pronto.servico}</b>
                <span>
                  {proposta.quantidade} × {moeda.format(pronto.preco)}
                </span>
              </div>
              <div className="total-proposta">
                <span>Total de exemplo</span>
                <strong>
                  {moeda.format(pronto.preco * proposta.quantidade)}
                </strong>
              </div>
              <div className="acoes-proposta">
                {!proposta.aprovada && (
                  <button
                    className="acao-doc"
                    onClick={() => setProposta({ ...proposta, aprovada: true })}
                  >
                    <Icon name="check" size={16} /> Simular aprovação
                  </button>
                )}
                <button
                  className={proposta.aprovada ? 'acao-doc' : 'atalho-doc'}
                  onClick={() => {
                    setFiltro('Todos');
                    avanca(3);
                  }}
                >
                  Ver no painel <Icon name="arrow" size={15} />
                </button>
              </div>
            </>
          )}
          {stage === 3 && (
            <>
              <div
                role="group"
                aria-label="Filtrar orçamentos"
                className="filtros-orcamento"
              >
                {['Todos', 'Aguardando', 'Aprovados'].map((f) => (
                  <button
                    key={f}
                    aria-pressed={filtro === f}
                    onClick={() => setFiltro(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <ul className="lista-orcamentos">
                {exibidos.map((o) => (
                  <li key={o.id}>
                    <div>
                      <small>
                        Nº {o.id} · {o.aprovada ? statusAprovado : 'Aguardando'}
                      </small>
                      <b>{o.nome}</b>
                    </div>
                    <strong>{moeda.format(o.valor)}</strong>
                  </li>
                ))}
              </ul>
              <p role="status" className="conta-orcamentos">
                {exibidos.length}{' '}
                {exibidos.length === 1
                  ? 'orçamento nesta lista'
                  : 'orçamentos nesta lista'}
              </p>
            </>
          )}
        </div>
      </article>
    </div>
  );
}

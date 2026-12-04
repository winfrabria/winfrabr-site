import { useEffect, useRef, useState } from 'react';
import patio from './midia/capas/arquitetura.webp';
import { Icon } from './interface.jsx';

function Acao({ mini, children, ...props }) {
  return mini ? (
    <span className="t-acao">{children}</span>
  ) : (
    <button type="button" className="t-acao" {...props}>
      {children}
    </button>
  );
}

function Site({ mini }) {
  const [projeto, setProjeto] = useState(false);
  return (
    <div className="t-site">
      <div className="t-navegador">
        <i /> Site do estúdio
      </div>
      <div className="t-arq-nav">
        <b>
          Vão<span>/</span>
        </b>
        <span>Arquitetura</span>
      </div>
      <div className="t-arq-foto">
        <img
          loading="lazy"
          src={patio}
          width="850"
          height="567"
          alt={
            mini
              ? ''
              : 'Casa térrea de concreto com pátio e jardim ensolarados.'
          }
        />
        <div>
          <small>
            {projeto ? 'PROJETO RESIDENCIAL' : 'ESTÚDIO DE ARQUITETURA'}
          </small>
          <strong>{projeto ? 'Casa Pátio' : 'Espaço para viver.'}</strong>
        </div>
      </div>
      <div className="t-arq-ficha">
        <p>
          {projeto
            ? 'Uma casa térrea que se abre para o jardim central.'
            : 'Conheça o projeto Casa Pátio.'}
        </p>
        <Acao mini={mini} onClick={() => setProjeto(!projeto)}>
          {projeto ? 'Voltar ao início' : 'Ver projeto'}{' '}
          <Icon name={projeto ? 'back' : 'arrow'} size={14} />
        </Acao>
      </div>
    </div>
  );
}

const documentos = [
  {
    nome: 'Memorial descritivo',
    sigla: 'MD',
    descricao: 'Esquadrias em alumínio e acabamento fosco.',
  },
  {
    nome: 'Planta de iluminação',
    sigla: 'PI',
    descricao: 'Pontos de luz e circuitos da entrada principal.',
  },
];
function Portal({ mini }) {
  const [arquivo, setArquivo] = useState(0);
  const [vistos, setVistos] = useState([]);
  const doc = documentos[arquivo];
  const lido = vistos.includes(arquivo);
  return (
    <div className="t-portal">
      <div className="t-portal-nav">
        <b>
          <i>f</i> fólio
        </b>
        <span>Portal do cliente</span>
      </div>
      <div className="t-portal-miolo">
        <small>ÁREA DE DOCUMENTOS</small>
        <strong>Arquivos da obra</strong>
        <div className="t-lista-doc">
          {documentos.map((d, i) =>
            mini ? (
              <span key={d.sigla} className={i === 0 ? 'escolhido' : ''}>
                {d.nome}
                <b>PDF</b>
              </span>
            ) : (
              <button
                key={d.sigla}
                type="button"
                aria-pressed={arquivo === i}
                onClick={() => setArquivo(i)}
              >
                {d.nome}
                <b>{vistos.includes(i) ? '✓' : 'PDF'}</b>
              </button>
            ),
          )}
        </div>
        <div className="t-doc">
          <i>{doc.sigla}</i>
          <div>
            <b>{doc.nome}</b>
            <p>{doc.descricao}</p>
          </div>
        </div>
        {!mini && (
          <div className="t-doc-acoes">
            <Acao
              mini={false}
              onClick={() =>
                setVistos(
                  lido
                    ? vistos.filter((i) => i !== arquivo)
                    : [...vistos, arquivo],
                )
              }
            >
              {lido ? 'Desmarcar leitura' : 'Marcar como lido'}
            </Acao>
            <span role="status">
              {lido ? 'Lido' : 'A ler'} · {vistos.length} de 2
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

const palavras = [
  ['janela', 'window'],
  ['ponte', 'bridge'],
  ['chuva', 'rain'],
];
function Idioma({ mini }) {
  const [indice, setIndice] = useState(0),
    [virado, setVirado] = useState(false);
  function avancar() {
    setIndice((indice + 1) % palavras.length);
    setVirado(false);
  }
  return (
    <div className="t-idioma">
      <div className="t-movel">
        <div className="t-movel-nav">
          <b>
            elo<span>•</span>
          </b>
          <span>PT / EN</span>
        </div>
        <small>PRÁTICA DE VOCABULÁRIO</small>
        <div className="t-palavra" data-virado={virado}>
          <span>{virado ? 'Em inglês' : 'Em português'}</span>
          <strong>{palavras[indice][Number(virado)]}</strong>
          <Acao mini={mini} onClick={() => setVirado(!virado)}>
            {virado ? 'Ver em português' : 'Ver tradução'}
          </Acao>
        </div>
        <div className="t-aula-base">
          <span>{indice + 1} de 3</span>
          {!mini && (
            <button type="button" onClick={avancar}>
              Próxima palavra <Icon name="arrow" size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const mensagens = [
  ['Segunda via', 'Preciso da segunda via da fatura deste mês.'],
  ['Erro de acesso', 'Não consigo acessar minha conta. Meu login expirou.'],
  ['Novo site', 'Quero uma proposta para o novo site da empresa.'],
];
const regras = [
  [
    /fatura|boleto|pagamento|cobranca/,
    'Faturamento',
    'Financeiro',
    'Conferir a fatura e preparar a segunda via',
  ],
  [
    /acesso|acessar|login|erro|senha/,
    'Acesso à conta',
    'Suporte',
    'Verificar o acesso do solicitante',
  ],
  [
    /proposta|orcamento|comprar|novo site/,
    'Novo projeto',
    'Comercial',
    'Preparar o retorno comercial',
  ],
];
function Triagem({ motion }) {
  const [mensagem, setMensagem] = useState(mensagens[0][1]),
    [amostra, setAmostra] = useState('0'),
    [etapa, setEtapa] = useState(0);
  const tempo = useRef([]);
  function limpar() {
    tempo.current.forEach(clearTimeout);
    tempo.current = [];
  }
  useEffect(() => limpar, []);
  useEffect(() => {
    if (!motion) {
      limpar();
      setEtapa((i) => (i === 1 || i === 2 ? 3 : i));
    }
  }, [motion]);
  function trocar(valor, id) {
    limpar();
    setEtapa(0);
    setMensagem(valor);
    setAmostra(id);
  }
  const normal = mensagem
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  const [, assunto, equipe, tarefa] = regras.find(([re]) =>
    re.test(normal),
  ) || [
    null,
    'Sem regra correspondente',
    'Triagem humana',
    'Ler a mensagem e escolher a equipe',
  ];
  function executar() {
    limpar();
    if (!mensagem.trim()) return;
    if (!motion) {
      setEtapa(3);
      return;
    }
    setEtapa(1);
    tempo.current = [
      setTimeout(() => setEtapa(2), 240),
      setTimeout(() => setEtapa(3), 560),
    ];
  }
  return (
    <div className="t-triagem">
      <div className="t-triagem-nav">
        <b>
          fluxo<span>↳</span>
        </b>
        <small>Demonstração local</small>
      </div>
      <div className="auto-entrada">
        <label>
          Mensagem de entrada
          <select
            aria-label="Mensagem de exemplo"
            value={amostra}
            onChange={(e) => {
              if (e.target.value === 'livre') trocar('', 'livre');
              else trocar(mensagens[Number(e.target.value)][1], e.target.value);
            }}
          >
            {mensagens.map(([n], i) => (
              <option value={i} key={n}>
                {n}
              </option>
            ))}
            <option value="livre">Escrever outra</option>
          </select>
        </label>
        <textarea
          aria-label="Texto da mensagem"
          rows="2"
          value={mensagem}
          onChange={(e) => trocar(e.target.value, 'livre')}
        />
      </div>
      <div className="auto-controle">
        <button
          type="button"
          className="rodar-fluxo"
          disabled={!mensagem.trim() || etapa === 1 || etapa === 2}
          onClick={executar}
        >
          {etapa === 3 ? 'Executar novamente' : 'Executar automação'}{' '}
          <Icon name="arrow" size={15} />
        </button>
        <div className="auto-passos" aria-hidden="true">
          {['Receber', 'Classificar', 'Criar tarefa'].map((s, i) => (
            <span key={s} data-feito={etapa > i}>
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="auto-resultado" role="status" aria-live="polite">
        {etapa === 3 ? (
          <>
            <strong>{tarefa}</strong>
            <span>{equipe} · A fazer</span>
          </>
        ) : (
          <>
            <strong>
              {['Aguardando a mensagem', 'Mensagem recebida', assunto][etapa]}
            </strong>
            <span>{etapa === 2 ? equipe : 'Saída da automação'}</span>
          </>
        )}
      </div>
    </div>
  );
}
const telas = { sites: Site, systems: Portal, apps: Idioma, ai: Triagem };
export function TelaProduto({ tipo, mini = false, motion = true }) {
  const Tela = telas[tipo];
  return (
    <div
      className={'t-mock mock-' + tipo + (mini ? ' t-mini' : ' t-interativo')}
      aria-hidden={mini || undefined}
    >
      <Tela mini={mini} motion={motion} />
    </div>
  );
}

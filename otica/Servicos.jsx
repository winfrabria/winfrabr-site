import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react';
import { BrowsersIcon } from '@phosphor-icons/react/dist/csr/Browsers';
import { FolderOpenIcon } from '@phosphor-icons/react/dist/csr/FolderOpen';
import { DeviceMobileIcon } from '@phosphor-icons/react/dist/csr/DeviceMobile';
import { FlowArrowIcon } from '@phosphor-icons/react/dist/csr/FlowArrow';
import { Icon } from './interface.jsx';
import { TelaProduto } from './Experiencias.jsx';
import { principal } from './direcoes.js';
import './especialidades.css';
const ProdutoDaDirecao = lazy(() => import('./ProdutosDasDirecoes.jsx'));
const exemplosDaDirecao = {
  agenda: {
    titulo: 'Uma visita pelo celular',
    descricao:
      'Escolha um dia e um horário para ver o comprovante de reserva no aplicativo.',
  },
  assinatura: {
    titulo: 'Aprovar uma versão',
    necessidade: 'Aprovar um documento',
    descricao:
      'Confira o arquivo e aprove a versão 2. O portal registra a decisão e permite reabrir a revisão.',
  },
  loja: {
    titulo: 'Uma loja de objetos',
    descricao:
      'Teste a página de produto. Escolha o acabamento da garrafa e confira o item na sacola de exemplo.',
  },
  busca: {
    titulo: 'Consultar um guia interno',
    necessidade: 'Encontrar respostas no guia',
    descricao:
      'Pesquise formatos e limites e abra a fonte da resposta. A opção Automação mostra a triagem de mensagens.',
    convite: 'Planejar uma solução de IA',
  },
};
const especialidades = [
  {
    id: 'sites',
    nome: 'Sites',
    necessidade: 'Apresentar minha empresa',
    titulo: 'Um site de arquitetura',
    descricao:
      'Conheça o estúdio e abra o projeto Casa Pátio em seu portfólio.',
    convite: 'Planejar um site',
    icone: BrowsersIcon,
  },
  {
    id: 'systems',
    nome: 'Sistemas sob medida',
    necessidade: 'Consultar documentos',
    titulo: 'Um portal para o cliente',
    descricao:
      'Escolha um arquivo e marque o que já leu. Cada documento tem seu próprio histórico de leitura nesta visita.',
    convite: 'Planejar um sistema',
    icone: FolderOpenIcon,
  },
  {
    id: 'apps',
    nome: 'Aplicativos móveis',
    necessidade: 'Criar uma experiência móvel',
    titulo: 'Uma aula no celular',
    descricao:
      'Revele a tradução de uma palavra e avance para o próximo cartão de estudo.',
    convite: 'Planejar um aplicativo',
    icone: DeviceMobileIcon,
  },
  {
    id: 'ai',
    nome: 'IA e automações',
    necessidade: 'Encaminhar pedidos',
    titulo: 'Uma mensagem vira tarefa',
    descricao:
      'Edite a mensagem e execute a automação. Regras locais identificam o assunto e criam uma tarefa para a equipe responsável.',
    convite: 'Planejar uma automação',
    icone: FlowArrowIcon,
  },
];

export function Servicos({ openBrief, motion, direcao = principal }) {
  const [atual, setAtual] = useState(direcao.primeiro),
    grupo = useId(),
    botoes = useRef([]);
  const complemento = exemplosDaDirecao[direcao.id],
    colecao = complemento
      ? especialidades.map((s) =>
          s.id === direcao.primeiro ? { ...s, ...complemento } : s,
        )
      : especialidades;
  const secao = useRef(null),
    [perto, setPerto] = useState(false);
  useEffect(() => {
    if (!complemento) return;
    const ob = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setPerto(true);
          ob.disconnect();
        }
      },
      { rootMargin: '180px' },
    );
    ob.observe(secao.current);
    return () => ob.disconnect();
  }, [complemento]);
  const modo = direcao.seletor,
    disclosure = modo === 'acordeao',
    ativo = colecao.find((s) => s.id === atual);
  function navegar(e, i) {
    const fim = colecao.length - 1;
    const proximo = {
      ArrowRight: (i + 1) % (fim + 1),
      ArrowDown: (i + 1) % (fim + 1),
      ArrowLeft: (i + fim) % (fim + 1),
      ArrowUp: (i + fim) % (fim + 1),
      Home: 0,
      End: fim,
    }[e.key];
    if (proximo === undefined) return;
    e.preventDefault();
    if (!disclosure) setAtual(colecao[proximo].id);
    botoes.current[proximo]?.focus();
  }
  return (
    <section
      ref={secao}
      id="solucoes"
      className={'sec bancada-servicos bancada-' + modo}
      aria-labelledby="titulo-especialidades"
    >
      <div className="limite interior-bancada">
        <header className="cabeca-bancada">
          <h2 id="titulo-especialidades">{direcao.servicos}</h2>
        </header>
        <div className="escolher-servico">
          {modo === 'menu' ? (
            <label>
              Tipo de projeto
              <select value={atual} onChange={(e) => setAtual(e.target.value)}>
                {colecao.map((s) => (
                  <option value={s.id} key={s.id}>
                    {s.nome}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div
              className="opcoes-servicos"
              role={disclosure ? 'group' : 'tablist'}
              aria-label="Escolher demonstração"
            >
              {colecao.map((s, i) => {
                const selecionado = atual === s.id,
                  idPainel = grupo + 'painel-' + s.id;
                const acao = (
                  <button
                    type="button"
                    key={s.id}
                    id={grupo + s.id}
                    role={disclosure ? undefined : 'tab'}
                    ref={(el) => {
                      botoes.current[i] = el;
                    }}
                    aria-selected={disclosure ? undefined : selecionado}
                    aria-expanded={disclosure ? selecionado : undefined}
                    aria-controls={
                      disclosure
                        ? grupo + 'texto-' + s.id + ' ' + idPainel
                        : idPainel
                    }
                    tabIndex={disclosure || selecionado ? 0 : -1}
                    onClick={() =>
                      setAtual(disclosure && selecionado ? null : s.id)
                    }
                    onKeyDown={(e) => navegar(e, i)}
                  >
                    <s.icone size={19} />
                    <span>
                      {modo === 'assuntos' || disclosure
                        ? s.necessidade
                        : s.nome}
                    </span>
                    <Icon
                      name={
                        disclosure ? (selecionado ? 'menos' : 'plus') : 'arrow'
                      }
                      size={14}
                    />
                  </button>
                );
                return disclosure ? (
                  <div className="linha-necessidade" key={s.id}>
                    {acao}
                    <p id={grupo + 'texto-' + s.id} hidden={!selecionado}>
                      {s.descricao}
                    </p>
                  </div>
                ) : (
                  acao
                );
              })}
            </div>
          )}
        </div>
        <div className="mostrar-servico">
          {ativo ? (
            <div className="explicacao-produto" key={ativo.id}>
              <h3>{ativo.titulo}</h3>
              {!disclosure && <p>{ativo.descricao}</p>}
              <button
                onClick={() => openBrief(ativo.id)}
                aria-haspopup="dialog"
              >
                {ativo.convite}
                <Icon name="diagonal" size={15} />
              </button>
            </div>
          ) : (
            <p className="escolha-necessidade">
              Abra uma necessidade para experimentar o exemplo.
            </p>
          )}
          {colecao.map((s) => (
            <div
              key={s.id}
              id={grupo + 'painel-' + s.id}
              role={modo === 'menu' || disclosure ? 'region' : 'tabpanel'}
              aria-label={s.nome}
              hidden={atual !== s.id}
              className="produto-em-uso"
            >
              {complemento && s.id === direcao.primeiro ? (
                perto ? (
                  <Suspense
                    fallback={
                      <div className="carregando-exemplo" role="status">
                        Abrindo demonstração…
                      </div>
                    }
                  >
                    <ProdutoDaDirecao id={direcao.id} motion={motion} />
                  </Suspense>
                ) : (
                  <div className="carregando-exemplo" aria-hidden="true" />
                )
              ) : (
                <TelaProduto tipo={s.id} motion={motion} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import palco from './midia/capas/pulso.webp';
import objetos from './midia/capas/barro.webp';
import jazz from './midia/capas/frequencia.webp';
import folha from './midia/capas/herbario.webp';
import skate from './midia/capas/pista.webp';

function Barra({ children }) {
  return (
    <div className="p-barra">
      <i className="p-pontos" />
      {children}
    </div>
  );
}

function Pulso({ ativo }) {
  return (
    <>
      <div className="p-evento p-material">
        <Barra>Site do evento</Barra>
        <div
          className="p-cartaz"
          style={{ backgroundImage: 'url(' + palco + ')' }}
        >
          <small>ENCONTRO DE DANÇA</small>
          <strong>
            Pulso<i>.</i>
          </strong>
          <span>
            18 NOV <b>/</b> 19H
          </span>
        </div>
        <div className="p-rodape-site">
          <b>{ativo ? 'Inscrição feita ✓' : 'Fazer inscrição ↗'}</b>
          <span>Festival Pulso</span>
        </div>
      </div>
      <div className="p-lista p-material">
        <div className="p-lista-topo">
          <i className="p-emblema">P</i>Sistema da equipe
        </div>
        <div className="p-lista-interno">
          <small>FESTIVAL PULSO</small>
          <strong>
            Inscrições<span>{ativo ? '03' : '02'}</span>
          </strong>
          <div className="p-pessoa">
            <i>CL</i>Clara Lima <b>✓</b>
          </div>
          <div className="p-pessoa">
            <i>RM</i>Rui Melo <b>✓</b>
          </div>
          <div className={'p-lugar' + (ativo ? ' preenchido' : '')}>
            {ativo ? '✓  Sua inscrição' : '+  Próxima inscrição'}
          </div>
        </div>
      </div>
    </>
  );
}

function Barro({ ativo }) {
  return (
    <div className="p-barro p-material">
      <Barra>{ativo ? 'Site no celular' : 'Site no computador'}</Barra>
      <div className="p-barro-nav">
        <b>
          barro<span>®</span>
        </b>
        <small>{ativo ? 'Menu ☰' : 'Estúdio     ·     Coleção'}</small>
      </div>
      <div className="p-barro-corpo">
        <div>
          <small>DESIGN DE OBJETOS</small>
          <strong>
            Forma
            <br />
            <em>livre.</em>
          </strong>
        </div>
        <img src={objetos} alt="" draggable="false" />
      </div>
      <div className="p-barro-base">
        Cerâmica de autor <span>Estúdio Barro</span>
      </div>
    </div>
  );
}

function Frequencia({ ativo }) {
  return (
    <>
      <div className="p-disco">
        <div className="p-sulcos">
          <div style={{ backgroundImage: 'url(' + jazz + ')' }} />
        </div>
      </div>
      <div className="p-player p-material">
        <div className="p-player-nav">
          frequência<span>FM</span>
        </div>
        <div
          className="p-album"
          style={{ backgroundImage: 'url(' + jazz + ')' }}
        >
          <span>SESSÃO 01</span>
        </div>
        <div className="p-faixa">
          <small>APP DE ÁUDIO</small>
          <strong>Jazz de perto.</strong>
        </div>
        <div className="p-onda">
          {Array.from({ length: 31 }, (_, i) => (
            <i key={i} style={{ height: 17 + ((i * 37) % 79) + '%' }} />
          ))}
        </div>
      </div>
      <div className="p-transcricao">
        <small>TRANSCRIÇÃO · 00:12</small>
        <b>♪ Trompete solo</b>
        <p>
          {ativo
            ? '“Ouça como o som muda quando respiro entre as notas.”'
            : 'Jazz de perto'}
        </p>
      </div>
    </>
  );
}

function Prova({ ativo }) {
  return (
    <>
      <div className="p-prova-app p-material">
        <Barra>Prova · Portal de revisão</Barra>
        <div className="p-prova-nav">
          <b>
            Prova<span>/</span>
          </b>
          <small>Arquivos compartilhados</small>
        </div>
        <div className="p-versoes">
          <small>VERSÕES</small>
          <b className={!ativo ? 'escolhida' : ''}>V1 · Inicial</b>
          <b className={ativo ? 'escolhida' : ''}>V2 · Ajustada</b>
        </div>
      </div>
      <div
        className="p-folha p-material"
        style={{ '--botanica': 'url(' + folha + ')' }}
      >
        <div />
        <small>EXPOSIÇÃO BOTÂNICA</small>
        <strong>Herbário</strong>
        <span>GALERIA 04</span>
      </div>
      <div className="p-parecer">
        <small>{ativo ? 'VERSÃO 02' : 'VERSÃO 01'}</small>
        <b>{ativo ? 'Título ampliado ✓' : 'Ampliar o título'}</b>
      </div>
    </>
  );
}

function Correio({ ativo }) {
  return (
    <>
      <div className="p-correio p-material">
        <Barra>Caixa de entrada</Barra>
        <div className="p-mensagem">
          <span className="p-remetente">
            <i>LC</i> Lia Castro
          </span>
          <strong>Materiais da campanha</strong>
          <p>
            Precisamos das <b>fotos de produto</b> até <b>sexta-feira.</b>
          </p>
          <small>Para a equipe de criação</small>
        </div>
      </div>
      <div className="p-impressora">
        <i />
      </div>
      <div className="p-tarefa">
        <div className="p-recibo-topo">
          TAREFA <span>014</span>
        </div>
        <strong>{ativo ? 'Fotos de produto' : 'Aguardando leitura'}</strong>
        <dl>
          <dt>Equipe</dt>
          <dd>{ativo ? 'Criação' : '—'}</dd>
          <dt>Prazo</dt>
          <dd>{ativo ? 'Sexta-feira' : '—'}</dd>
        </dl>
        <div className="p-codigo" />
      </div>
    </>
  );
}

function Legendas({ ativo }) {
  return (
    <>
      <div className="p-editor p-material">
        <Barra>Corte · Editor de legendas</Barra>
        <div
          className="p-filme"
          style={{ backgroundImage: 'url(' + skate + ')' }}
        >
          <span>PISTA LIVRE</span>
          {ativo && <b>[rodas no concreto]</b>}
        </div>
      </div>
      <div className="p-timeline p-material">
        <div>
          <b>Sequência 01</b>
          <span>00:04 / 00:12</span>
        </div>
        <div className="p-fotogramas">
          {Array.from({ length: 6 }, (_, i) => (
            <i
              key={i}
              style={{
                backgroundImage: 'url(' + skate + ')',
                backgroundPosition: 32 + i * 8 + '% 55%',
              }}
            />
          ))}
        </div>
        <div className="p-canal-cc">
          <b>CC</b>
          <span>{ativo ? 'rodas no concreto' : 'Faixa de legendas'}</span>
        </div>
        <i className="p-agulha" />
      </div>
    </>
  );
}

function Voto({ ativo }) {
  const resultados = [6, ativo ? 5 : 4, 2];
  return (
    <>
      <div className="p-voto-lousa p-material">
        <Barra>Votação ao vivo</Barra>
        <div className="p-enquete">
          <small>ENCONTRO DE TECNOLOGIA</small>
          <strong>
            Qual a próxima
            <br />
            <em>oficina?</em>
          </strong>
          <span>{ativo ? 13 : 12} votos</span>
        </div>
      </div>
      <div className="p-grafico">
        {['Design', 'Código', 'Dados'].map((nome, i) => (
          <div className={'p-coluna coluna-' + i} key={nome}>
            <div
              className="p-barra-voto"
              style={{ height: resultados[i] * 2.85 + 'cqw' }}
            >
              <i />
              <b>{resultados[i]}</b>
            </div>
            <small>{nome}</small>
          </div>
        ))}
      </div>
    </>
  );
}

export const CAPAS = [
  {
    id: 'inscricao',
    nome: 'Da página à lista',
    tipo: 'Site de evento + sistema de inscrições',
    cena: Pulso,
    acao: ['Simular inscrição', 'Desfazer inscrição'],
    status: [
      'A lista da equipe tem 2 inscrições.',
      'Sua inscrição apareceu na lista da equipe. Agora são 3.',
    ],
  },
  {
    id: 'formatos',
    nome: 'Um site, dois formatos',
    tipo: 'Site responsivo de um estúdio de cerâmica',
    cena: Barro,
    acao: ['Ver no celular', 'Ver no computador'],
    status: [
      'O texto e a fotografia dividem a página no computador.',
      'No celular, o site reorganiza o texto, a fotografia e o menu.',
    ],
  },
  {
    id: 'frequencia',
    nome: 'Som no bolso',
    tipo: 'Aplicativo de áudio com transcrição',
    cena: Frequencia,
    acao: ['Ler transcrição', 'Voltar ao episódio'],
    status: [
      'O episódio Jazz de perto está selecionado.',
      'Transcrição aberta no trecho de 12 segundos.',
    ],
  },
  {
    id: 'revisao',
    nome: 'Prova de tela',
    tipo: 'Sistema de revisão de arquivos',
    cena: Prova,
    acao: ['Comparar com a versão 2', 'Voltar à versão 1'],
    status: [
      'Na primeira versão, a equipe pediu um título maior.',
      'A segunda versão aplica o ajuste e mostra o título maior.',
    ],
  },
  {
    id: 'automacao',
    nome: 'Do e-mail à tarefa',
    tipo: 'Automação de pedidos para uma equipe de criação',
    cena: Correio,
    acao: ['Processar e-mail', 'Reiniciar exemplo'],
    status: [
      'Uma mensagem aguarda leitura na caixa de entrada.',
      'Tarefa criada para Criação. Fotos de produto até sexta-feira.',
    ],
  },
  {
    id: 'legendas',
    nome: 'Na linha do tempo',
    tipo: 'Editor web de legendas de vídeo',
    cena: Legendas,
    acao: ['Aplicar legenda', 'Remover legenda'],
    status: [
      'O vídeo está no quarto segundo, com a faixa de legendas vazia.',
      'A legenda “rodas no concreto” aparece na imagem e na linha do tempo.',
    ],
  },
  {
    id: 'votacao',
    nome: 'Voto ao vivo',
    tipo: 'Aplicação web de votação',
    cena: Voto,
    acao: ['Votar em Código', 'Retirar meu voto'],
    status: [
      'Design tem 6 votos, Código tem 4 e Dados tem 2.',
      'Seu voto elevou Código para 5 e o total para 13.',
    ],
  },
];

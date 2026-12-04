import { useState } from 'react';
import { TelaProduto } from './Experiencias.jsx';
import { midiasDirecao } from './midiasDirecoes.js';
import './produtos-direcoes.css';

function Agenda() {
  const [dia, setDia] = useState('Qua 18'),
    [hora, setHora] = useState('14h30'),
    [reserva, setReserva] = useState(null);
  const dias = ['Qua 18', 'Qui 19', 'Sex 20'],
    horas = ['09h00', '14h30', '16h00'];
  return (
    <div className="aplicacao agenda-app">
      <header>
        <b>hora.</b>
        <span>Agenda de exemplo</span>
      </header>
      <h4>Marcar uma visita</h4>
      <div className="controles-app" role="group" aria-label="Dia da visita">
        {dias.map((d) => (
          <button aria-pressed={dia === d} key={d} onClick={() => setDia(d)}>
            {d}
          </button>
        ))}
      </div>
      <div
        className="controles-app"
        role="group"
        aria-label="Horário da visita"
      >
        {horas.map((h) => (
          <button key={h} aria-pressed={hora === h} onClick={() => setHora(h)}>
            {h}
          </button>
        ))}
      </div>
      <button
        className="principal-app"
        onClick={() => setReserva({ dia, hora })}
      >
        Confirmar horário
      </button>
      <p role="status">
        {reserva
          ? 'Reserva de exemplo · ' + reserva.dia + ' às ' + reserva.hora
          : 'Escolha um dia e um horário.'}
      </p>
    </div>
  );
}
function Revisao() {
  const [aprovado, setAprovado] = useState(false);
  return (
    <div className="aplicacao revisao-app">
      <header>
        <b>fólio</b>
        <span>Portal de revisão</span>
      </header>
      <div className="folha-revisao">
        <span>DOCUMENTO · VERSÃO 2</span>
        <h4>Layout da página inicial</h4>
        <p>Revisão da página de abertura e da navegação no celular.</p>
        <strong role="status">
          {aprovado ? 'Versão 2 aprovada' : 'Aguardando aprovação'}
        </strong>
      </div>
      <button className="principal-app" onClick={() => setAprovado(!aprovado)}>
        {aprovado ? 'Reabrir versão' : 'Aprovar versão 2'}
      </button>
    </div>
  );
}
function Loja() {
  const [acabamento, setAcabamento] = useState(0),
    [sacola, setSacola] = useState(null);
  const nomes = ['Azul cobalto', 'Aço natural'],
    vistas = midiasDirecao('loja').vistas;
  return (
    <div className="aplicacao loja-app">
      <header>
        <b>
          Forma<span>/</span>
        </b>
        <span>Loja de exemplo</span>
      </header>
      <div className="ficha-garrafa">
        <div className="foto-garrafa">
          <img
            src={vistas[acabamento][1]}
            alt={'Garrafa em ' + nomes[acabamento]}
            loading="lazy"
          />
        </div>
        <div>
          <span>500 ml · Aço inox</span>
          <h4>Garrafa térmica</h4>
          <div
            className="controles-app"
            role="group"
            aria-label="Cor da garrafa"
          >
            {nomes.map((n, i) => (
              <button
                key={n}
                aria-pressed={i === acabamento}
                onClick={() => setAcabamento(i)}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            className="principal-app"
            onClick={() => setSacola(acabamento)}
          >
            Adicionar à sacola
          </button>
          <p role="status">
            {sacola == null
              ? 'Sacola vazia'
              : 'Na sacola · 1 garrafa em ' + nomes[sacola]}
          </p>
        </div>
      </div>
    </div>
  );
}
const trechos = [
  {
    teste: /tamanho|limite|pesad|megabyte|\bmb\b/,
    pagina: 3,
    titulo: 'Tamanho por envio',
    trecho: 'Cada envio pode conter até 20 MB de anexos.',
    resposta: 'O limite é de 20 MB por envio.',
  },
  {
    teste: /trocar|substituir|corrigir|reenviar/,
    pagina: 4,
    titulo: 'Correção de anexos',
    trecho:
      'Abra o protocolo, escolha Substituir anexo e selecione o arquivo corrigido.',
    resposta: 'O arquivo pode ser substituído no próprio protocolo.',
  },
  {
    teste: /format|anex|pdf|png|arquiv/,
    pagina: 2,
    titulo: 'Formatos aceitos',
    trecho: 'O portal aceita arquivos nos formatos PDF e PNG.',
    resposta: 'Os formatos aceitos são PDF e PNG.',
  },
];
function Busca({ motion }) {
  const [modo, setModo] = useState('Guia'),
    [pergunta, setPergunta] = useState('Quais formatos de anexo são aceitos?'),
    [achado, setAchado] = useState(undefined);
  function consultar(e) {
    e.preventDefault();
    const termos = pergunta
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
    setAchado(trechos.find((t) => t.teste.test(termos)) || null);
  }
  return (
    <div className="busca-modulo">
      <div
        className="controles-app modulos-busca"
        role="group"
        aria-label="Tipo de demonstração"
      >
        {['Guia', 'Automação'].map((n) => (
          <button key={n} aria-pressed={modo === n} onClick={() => setModo(n)}>
            {n}
          </button>
        ))}
      </div>
      {modo === 'Automação' ? (
        <TelaProduto tipo="ai" motion={motion} />
      ) : (
        <div className="aplicacao busca-app">
          <header>
            <b>Índice.</b>
            <span>Guia de anexos · Exemplo</span>
          </header>
          <form onSubmit={consultar}>
            <label>
              Pergunta sobre o guia
              <input
                value={pergunta}
                onChange={(e) => {
                  setPergunta(e.target.value);
                  setAchado(undefined);
                }}
              />
            </label>
            <button
              type="submit"
              className="principal-app"
              disabled={!pergunta.trim()}
            >
              Consultar
            </button>
          </form>
          <p role="status">
            {achado
              ? achado.resposta
              : achado === null
                ? 'O guia de exemplo não contém essa informação.'
                : 'Consulte formatos, tamanho máximo ou substituição de arquivos.'}
          </p>
          {achado && (
            <details key={achado.pagina}>
              <summary>Ver fonte · p. {achado.pagina}</summary>
              <blockquote>
                <b>{achado.titulo}</b>
                <br />
                {achado.trecho}
              </blockquote>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
const produtos = {
  agenda: Agenda,
  assinatura: Revisao,
  loja: Loja,
  busca: Busca,
};
export default function ProdutoDaDirecao({ id, motion }) {
  const Produto = produtos[id];
  return (
    <div data-demo-direcao={id}>
      <Produto motion={motion} />
    </div>
  );
}

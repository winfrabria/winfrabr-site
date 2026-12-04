import { useId, useState } from 'react';
import { CLIENTS } from '../src/content.js';
import { Icon, Mark } from './interface.jsx';
import { principal } from './direcoes.js';
import matriz from './midia/marca/papelaria.webp';
const setores = {
  onze: 'Jornalismo',
  hwn: 'Engenharia',
  mra: 'Pecuária',
  lies: 'Moda íntima',
};
function Logo({ c }) {
  return (
    <span className="marca-cliente" data-logo={c.id}>
      <img
        src={c.logo}
        alt={c.name}
        width={c.width}
        height={c.height}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}
export function Clientes({ clientes = CLIENTS, direcao = principal }) {
  const [completo, setCompleto] = useState(false),
    [pagina, setPagina] = useState(0),
    [busca, setBusca] = useState(''),
    [selecionado, setSelecionado] = useState(0);
  const lista = useId(),
    modo = direcao.marcas;
  if (!clientes.length) return null;
  const porNome = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const achados =
    modo === 'busca'
      ? clientes.filter((c) =>
          porNome(c.name + ' ' + (setores[c.id] || c.setor || '')).includes(
            porNome(busca.trim()),
          ),
        )
      : clientes;
  const paginado = modo === 'trilho' && achados.length > 2;
  const ultimo = Math.max(0, Math.ceil(achados.length / 2) - 1),
    grupo = Math.min(pagina, ultimo);
  const mostrar = paginado
    ? achados.slice(grupo * 2, grupo * 2 + 2)
    : achados.slice(0, completo ? undefined : 8);
  const ativo = mostrar[Math.min(selecionado, mostrar.length - 1)];
  return (
    <section
      id="clientes"
      className={'sec novas-marcas marcas-' + modo}
      aria-labelledby="titulo-clientes"
    >
      <div className="limite">
        <header className="marcas-topo">
          <h2 id="titulo-clientes">{direcao.clientes}</h2>
          {modo === 'busca' && (
            <label>
              Buscar empresa ou setor
              <input
                value={busca}
                onChange={(e) => {
                  setBusca(e.target.value);
                  setCompleto(false);
                }}
                type="search"
                placeholder="Nome ou setor"
              />
            </label>
          )}
          {paginado && (
            <div className="folhear-marcas">
              <button
                type="button"
                disabled={grupo === 0}
                aria-label="Empresas anteriores"
                onClick={() => setPagina(grupo - 1)}
              >
                <Icon name="back" size={16} />
              </button>
              <span role="status">
                {grupo + 1} / {ultimo + 1}
              </span>
              <button
                type="button"
                disabled={grupo === ultimo}
                aria-label="Próximas empresas"
                onClick={() => setPagina(grupo + 1)}
              >
                <Icon name="arrow" size={16} />
              </button>
            </div>
          )}
        </header>
        {modo === 'indice' && ativo ? (
          <div className="foco-cliente">
            <div className="quadro-cliente" data-quadro={ativo.id}>
              <Logo c={ativo} />
            </div>
            <ul id={lista} className="indice-clientes">
              {mostrar.map((c, i) => (
                <li key={c.id}>
                  <button
                    type="button"
                    aria-pressed={c.id === ativo.id}
                    onClick={() => setSelecionado(i)}
                  >
                    <b>{c.name}</b>
                    <span>{setores[c.id] || c.setor}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ul
            id={lista}
            className="parede-clientes"
            aria-label="Empresas que já confiaram na WinfraBR"
          >
            {mostrar.map((c) => (
              <li key={c.id} data-marca={c.id}>
                <div className="quadro-cliente" data-quadro={c.id}>
                  <Logo c={c} />
                </div>
                <div className="legenda-cliente">
                  <strong>{c.name}</strong>
                  {(setores[c.id] || c.setor) && (
                    <span>{setores[c.id] || c.setor}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        {modo === 'busca' && !achados.length && (
          <p role="status">Nenhuma empresa encontrada.</p>
        )}
        {!paginado && achados.length > 8 && (
          <button
            className="mais-marcas"
            type="button"
            aria-controls={lista}
            aria-expanded={completo}
            onClick={() => setCompleto(!completo)}
          >
            {completo
              ? 'Recolher lista'
              : 'Ver mais empresas (' + (achados.length - 8) + ')'}{' '}
            <Icon name={completo ? 'menos' : 'plus'} size={15} />
          </button>
        )}
      </div>
    </section>
  );
}
export function Estudio() {
  return (
    <section
      id="estudio"
      className="sec perfil-estudio"
      aria-labelledby="titulo-estudio"
    >
      <div className="limite perfil-layout">
        <div className="perfil-conversa">
          <h2 id="titulo-estudio" className="assinatura-estudio">
            <span>Prazer,</span>
            <Mark />
          </h2>
          <p className="perfil-intro">
            Somos um estúdio de design e desenvolvimento de software.
          </p>
          <p className="perfil-corpo">
            Antes de desenhar uma tela, queremos ver como sua equipe trabalha.
            Você traz uma situação real, nós construímos a primeira versão e,
            juntos, testamos se ela resolve o problema.
          </p>
          <a href="#contato" className="link-estudio">
            Falar com o estúdio <Icon name="diagonal" size={16} />
          </a>
        </div>
        <figure className="perfil-impressao">
          <img
            src={matriz}
            width="1024"
            height="600"
            decoding="async"
            loading="lazy"
            alt="A seta da WinfraBR em relevo e a matriz com o mesmo contorno gravado em azul."
          />
        </figure>
      </div>
    </section>
  );
}

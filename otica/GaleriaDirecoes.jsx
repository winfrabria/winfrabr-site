import { useEffect, useRef, useState } from 'react';
import { Mark, Icon } from './interface.jsx';
import { direcoes, linkDirecao } from './direcoes.js';
import { midiasDirecao } from './midiasDirecoes.js';
import './galeria-direcoes.css';
function MiniCena({ d, animado }) {
  const video = useRef(null),
    area = useRef(null),
    [pronto, setPronto] = useState(false);
  const midia = midiasDirecao(d.id);
  useEffect(() => {
    const el = video.current;
    let naTela = false,
      montado = true,
      epoca = 0;
    function exibir() {
      const vez = ++epoca;
      if (animado && naTela && !document.hidden) {
        if (!el.hasAttribute('src')) el.src = midia.filme;
        el.play()
          .then(() => {
            if (montado && vez === epoca) setPronto(true);
          })
          .catch(() => {});
      } else {
        el.pause();
        setPronto(false);
      }
    }
    const ob = new IntersectionObserver(([e]) => {
      naTela = e.isIntersecting;
      exibir();
    });
    ob.observe(area.current);
    document.addEventListener('visibilitychange', exibir);
    return () => {
      montado = false;
      epoca++;
      ob.disconnect();
      el.pause();
      document.removeEventListener('visibilitychange', exibir);
    };
  }, [animado, midia.filme]);
  return (
    <div className={'mini-cena mini-' + d.id} ref={area}>
      <img src={midia.vistas[0][1]} alt="" width="1150" height="690" />
      <video
        muted
        playsInline
        loop
        aria-hidden="true"
        preload="none"
        ref={video}
        data-visivel={pronto}
      />
    </div>
  );
}

const grupos = [
  { id: 'capas', nome: 'Capas 3D', fragmento: '' },
  { id: 'clientes', nome: 'Clientes', fragmento: '#clientes' },
  { id: 'servicos', nome: 'Serviços', fragmento: '#solucoes' },
];
const capturas = import.meta.glob('./midia/comparacao/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});
function grupoAtual() {
  return grupos.find((item) => '#' + item.id === location.hash)?.id || 'capas';
}
export function GaleriaDirecoes() {
  const p = new URLSearchParams(location.search),
    [grupo, setGrupo] = useState(grupoAtual);
  const [animado, setAnimado] = useState(
    () =>
      p.get('motion') === 'full' ||
      (p.get('motion') !== 'off' &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches),
  );
  const manual = useRef(false),
    abas = useRef([]);
  const secao = grupos.find((g) => g.id === grupo);
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)');
    function atual() {
      if (!manual.current && !p.has('motion')) setAnimado(!m.matches);
    }
    function hash() {
      setGrupo(grupoAtual());
    }
    m.addEventListener('change', atual);
    window.addEventListener('hashchange', hash);
    return () => {
      m.removeEventListener('change', atual);
      window.removeEventListener('hashchange', hash);
    };
  }, []);
  function escolher(i) {
    setGrupo(grupos[i].id);
    history.replaceState(
      null,
      '',
      location.pathname + location.search + (i ? '#' + grupos[i].id : ''),
    );
  }
  function teclado(e, i) {
    const n = {
      ArrowRight: (i + 1) % 3,
      ArrowLeft: (i + 2) % 3,
      Home: 0,
      End: 2,
    }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    escolher(n);
    abas.current[n]?.focus();
  }
  return (
    <main className="galeria-direcoes">
      <header className="limite topo-direcoes">
        <a href="./" aria-label="Site da WinfraBR">
          <Mark />
        </a>
        <a href={linkDirecao('inscricao')}>
          Capa principal <Icon name="diagonal" size={16} />
        </a>
      </header>
      <div className="limite intro-direcoes">
        <h1>
          Seis direções para a <em>WinfraBR.</em>
        </h1>
        <p>
          Compare as três partes de cada proposta. Clique em uma prévia para
          experimentá-la.
        </p>
        <div className="controle-comparacao">
          <div role="tablist" aria-label="Comparar por seção">
            {grupos.map((g, i) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={grupo === g.id}
                tabIndex={grupo === g.id ? 0 : -1}
                id={'aba-' + g.id}
                aria-controls="comparacoes"
                ref={(el) => {
                  abas.current[i] = el;
                }}
                onClick={() => escolher(i)}
                onKeyDown={(e) => teclado(e, i)}
              >
                {g.nome}
              </button>
            ))}
          </div>
          {grupo === 'capas' && (
            <button
              className="animar-direcoes"
              aria-pressed={animado}
              onClick={() => {
                manual.current = true;
                setAnimado(!animado);
              }}
            >
              <Icon name={animado ? 'pause' : 'play'} size={15} />
              {animado ? 'Pausar prévias' : 'Animar as seis prévias'}
            </button>
          )}
        </div>
      </div>
      <div
        className={'limite grade-capas grade-' + grupo}
        role="tabpanel"
        id="comparacoes"
        aria-labelledby={'aba-' + grupo}
      >
        {direcoes.map((d, i) => {
          const nome =
              grupo === 'clientes'
                ? d.clientes
                : grupo === 'servicos'
                  ? d.servicos
                  : d.nome,
            alvo = linkDirecao(d.id),
            chave = grupo === 'clientes' ? 'clientes' : 'solucoes';
          return (
            <article className="estudo-completo" key={d.id}>
              <a className="opcao-capa" href={alvo + secao.fragmento}>
                {grupo === 'capas' ? (
                  <MiniCena d={d} animado={animado} />
                ) : (
                  <div className={'mini-secao mini-' + grupo + '-' + d.id}>
                    <img
                      src={
                        capturas[
                          './midia/comparacao/' + d.id + '-' + chave + '.webp'
                        ]
                      }
                      alt=""
                      width="1060"
                      height="350"
                    />
                  </div>
                )}
                <div className="titulo-opcao">
                  <small>{String(i + 1).padStart(2, '0')}</small>
                  <h2>{nome}</h2>
                  <Icon name="diagonal" size={18} />
                </div>
              </a>
              <div className="atalhos-estudo">
                {grupo === 'capas' ? (
                  <>
                    <a href={alvo + '#clientes'}>Clientes</a>
                    <i aria-hidden="true">·</i>
                    <a href={alvo + '#solucoes'}>{d.servicos}</a>
                  </>
                ) : (
                  <a href={alvo}>{d.nome}</a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

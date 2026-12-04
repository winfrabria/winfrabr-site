import { useEffect, useRef, useState } from 'react';
import { Icon, Mark } from './interface.jsx';
import { CAPAS } from './ProdutosCapa.jsx';
import './capas-produto.css';

const params = new URLSearchParams(location.search);
const escolha = CAPAS.find((c) => c.id === params.get('capa')) || CAPAS[0];

function destino(id) {
  const destino = new URLSearchParams();
  if (id) destino.set('capa', id);
  else destino.set('capas', 'todas');
  if (['full', 'off'].includes(params.get('motion')))
    destino.set('motion', params.get('motion'));
  return '?' + destino;
}

function Cena({ capa, ativo = false, movimento = false, miniatura = false }) {
  const palco = useRef(null);
  const Produto = capa.cena;
  useEffect(() => {
    if (!movimento) return;
    const el = palco.current;
    let frame = 0,
      visivel = false,
      x = 0,
      y = 0;
    function atualizar() {
      el.style.setProperty('--olhar-x', x + 'deg');
      el.style.setProperty('--olhar-y', y + 'deg');
      frame = 0;
    }
    function mover(e) {
      if (e.pointerType !== 'mouse' || !visivel) return;
      const rect = el.getBoundingClientRect();
      x = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
      y = (0.5 - (e.clientY - rect.top) / rect.height) * 5;
      if (!frame) frame = requestAnimationFrame(atualizar);
    }
    function voltar() {
      x = y = 0;
      cancelAnimationFrame(frame);
      atualizar();
    }
    function pausar() {
      el.dataset.animando = String(
        visivel && !document.hidden && !document.querySelector('dialog[open]'),
      );
    }
    const observador = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      pausar();
    });
    observador.observe(el);
    el.addEventListener('pointermove', mover);
    el.addEventListener('pointerleave', voltar);
    document.addEventListener('visibilitychange', pausar);
    document.addEventListener('otica-wake', pausar);
    return () => {
      observador.disconnect();
      el.removeEventListener('pointermove', mover);
      el.removeEventListener('pointerleave', voltar);
      document.removeEventListener('visibilitychange', pausar);
      document.removeEventListener('otica-wake', pausar);
      voltar();
      delete el.dataset.animando;
    };
  }, [movimento]);
  return (
    <div
      ref={palco}
      className={'palco-produto palco-' + capa.id}
      data-ativo={ativo}
      aria-hidden="true"
    >
      <div className="p-perspectiva">
        <div className="p-maquete">
          <Produto ativo={ativo} />
        </div>
      </div>
      {!miniatura && <span className="p-demonstracao">Demonstração</span>}
    </div>
  );
}

function Comparar({ capa }) {
  const i = CAPAS.indexOf(capa);
  return (
    <nav className="nav-propostas" aria-label="Comparar capas">
      <a href={destino()}>
        <Icon name="back" size={15} /> Todas as capas
      </a>
      <div>
        <a
          aria-label="Capa anterior"
          href={destino(CAPAS[(i + CAPAS.length - 1) % CAPAS.length].id)}
        >
          <Icon name="back" size={17} />
        </a>
        <span>{i === 0 ? 'Capa atual' : 'Alternativa ' + i + ' de 6'}</span>
        <a
          aria-label="Próxima capa"
          href={destino(CAPAS[(i + 1) % CAPAS.length].id)}
        >
          <Icon name="arrow" size={17} />
        </a>
      </div>
    </nav>
  );
}

export function CapaEstudio({ openBrief, motion }) {
  const [ativo, setAtivo] = useState(false);
  const estado = Number(ativo);
  return (
    <section
      className="entrada-estudio entrada-produto"
      aria-labelledby="capa-titulo"
    >
      <div className="limite entrada-layout">
        <div className="entrada-texto">
          <p className="entrada-oficio">Estúdio de desenvolvimento</p>
          <h1 id="capa-titulo">
            Sites e software
            <br />
            <em>sob medida.</em>
          </h1>
          <p className="entrada-resumo">
            Criamos o site que seu cliente visita e o software que sua equipe
            usa todos os dias.
          </p>
          <div className="entrada-acoes">
            <button
              type="button"
              className="botao azul"
              aria-haspopup="dialog"
              onClick={() => openBrief()}
            >
              Conte seu projeto <Icon name="diagonal" size={16} />
            </button>
            <a href="#solucoes">
              Ver especialidades <Icon name="down" size={16} />
            </a>
          </div>
        </div>
        <figure
          className="vitrine-produto"
          id="demo-capa"
          aria-labelledby="nome-produto"
          tabIndex={-1}
        >
          <button
            className="acionar-cena"
            type="button"
            tabIndex={-1}
            aria-label={escolha.acao[estado] + ' na demonstração'}
            onClick={() => setAtivo(!ativo)}
          >
            <Cena capa={escolha} ativo={ativo} movimento={motion} />
          </button>
          <figcaption>
            <div>
              <strong id="nome-produto">{escolha.nome}</strong>
              <span>{ativo ? escolha.status[1] : escolha.tipo}</span>
            </div>
            <button
              type="button"
              className="acionar-produto"
              onClick={() => setAtivo(!ativo)}
            >
              {escolha.acao[estado]}{' '}
              <Icon name={ativo ? 'back' : 'arrow'} size={16} />
            </button>
          </figcaption>
          <p className="sr" role="status">
            {escolha.status[estado]}
          </p>
        </figure>
      </div>
      {params.has('capa') && (
        <div className="limite">
          <Comparar capa={escolha} />
        </div>
      )}
    </section>
  );
}

export function GaleriaCapas() {
  const atual = CAPAS[0];
  const [rodando, setRodando] = useState(
    () =>
      params.get('motion') === 'full' ||
      (params.get('motion') !== 'off' &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches),
  );
  const [amostra, setAmostra] = useState(false);
  const escolhaManual = useRef(false);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    function preferencia() {
      if (!escolhaManual.current && !params.has('motion'))
        setRodando(!media.matches);
    }
    media.addEventListener('change', preferencia);
    return () => media.removeEventListener('change', preferencia);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = rodando ? 'on' : 'off';
    if (!rodando) return;
    let intervalo;
    function sincronizar() {
      clearInterval(intervalo);
      if (!document.hidden)
        intervalo = setInterval(() => setAmostra((v) => !v), 3400);
    }
    sincronizar();
    document.addEventListener('visibilitychange', sincronizar);
    return () => {
      clearInterval(intervalo);
      document.removeEventListener('visibilitychange', sincronizar);
    };
  }, [rodando]);
  return (
    <main className="galeria-capas">
      <header className="galeria-topo limite">
        <a href="./" aria-label="Voltar para o site da WinfraBR">
          <Mark />
        </a>
        <a href="./">
          Voltar ao site <Icon name="diagonal" size={16} />
        </a>
      </header>
      <div className="limite galeria-intro">
        <h1>
          Seis ideias de <em>abertura.</em>
        </h1>
        <p>Abra uma capa para experimentar o movimento e testar o produto.</p>
        <div className="galeria-acoes">
          <button
            type="button"
            aria-pressed={rodando}
            className="galeria-animar"
            onClick={() => {
              escolhaManual.current = true;
              setRodando(!rodando);
            }}
          >
            <Icon name={rodando ? 'pause' : 'play'} size={14} />
            {rodando ? 'Pausar prévias' : 'Animar as seis prévias'}
          </button>
          <a className="galeria-atual" href={destino(atual.id)}>
            Ver a capa atual · {atual.nome} <Icon name="diagonal" size={14} />
          </a>
        </div>
      </div>
      <div className="limite grade-capas">
        {CAPAS.slice(1).map((c, i) => (
          <a className="opcao-capa" key={c.id} href={destino(c.id)}>
            <Cena capa={c} miniatura ativo={amostra} movimento={rodando} />
            <div className="titulo-opcao">
              <span>0{i + 1}</span>
              <h2>{c.nome}</h2>
              <Icon name="diagonal" size={19} />
            </div>
            <p>{c.tipo}</p>
          </a>
        ))}
      </div>
    </main>
  );
}

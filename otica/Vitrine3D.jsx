import { useEffect, useRef, useState } from 'react';
import { Icon } from './interface.jsx';
import aberto from './midia/dispositivos/aberto-frente.webp';
import abertoEsq from './midia/dispositivos/aberto-esquerda.webp';
import abertoDir from './midia/dispositivos/aberto-direita.webp';
import inscrito from './midia/dispositivos/inscrito-frente.webp';
import inscritoEsq from './midia/dispositivos/inscrito-esquerda.webp';
import inscritoDir from './midia/dispositivos/inscrito-direita.webp';
import orbita from './midia/dispositivos/orbita.mp4';
import './vitrine-3d.css';
import { principal } from './direcoes.js';
import { midiasDirecao } from './midiasDirecoes.js';
const vistasPrincipais = [
  [abertoEsq, aberto, abertoDir],
  [inscritoEsq, inscrito, inscritoDir],
];
const limitar = (v) => Math.max(-34, Math.min(34, v));
export function Vitrine3D({ motion, direcao = principal }) {
  const outra = direcao.id !== principal.id;
  const midia = outra
    ? midiasDirecao(direcao.id)
    : { vistas: vistasPrincipais, filme: orbita };
  const progresso = useRef(0),
    contextoPerdido = useRef(false);
  const area = useRef(null),
    canvas = useRef(null),
    video = useRef(null),
    mundo = useRef(null);
  const ponteiro = useRef(null),
    angulo = useRef(0),
    destino = useRef(0),
    quadro = useRef(0),
    confirmado = useRef(false),
    movimento = useRef(motion);
  const [pedido, setPedido] = useState(false),
    [aoVivo, setAoVivo] = useState(false),
    [falhou, setFalhou] = useState(false);
  const [visivel, setVisivel] = useState(false),
    [filme, setFilme] = useState(false),
    [matriculado, setMatriculado] = useState(false),
    [vista, setVista] = useState(1);
  const mostrarVideo = motion && visivel && !pedido && !matriculado;
  function desenhar() {
    quadro.current = 0;
    if (!mundo.current || !area.current || contextoPerdido.current) return;
    const el = area.current,
      escala = Math.min(devicePixelRatio || 1, 1.65, 1450 / el.clientWidth);
    const diferenca = destino.current - angulo.current;
    angulo.current =
      movimento.current && Math.abs(diferenca) > 0.07
        ? angulo.current + diferenca * 0.27
        : destino.current;
    const fim = Number(confirmado.current);
    progresso.current =
      outra && movimento.current && Math.abs(fim - progresso.current) > 0.012
        ? progresso.current + (fim - progresso.current) * 0.16
        : fim;
    mundo.current.desenhar(
      angulo.current,
      progresso.current,
      Math.max(1, Math.round(el.clientWidth * escala)),
      Math.max(1, Math.round(el.clientHeight * escala)),
    );
    if (angulo.current !== destino.current || progresso.current !== fim)
      quadro.current = requestAnimationFrame(desenhar);
  }
  function atualizar() {
    if (mundo.current && !contextoPerdido.current && !quadro.current)
      quadro.current = requestAnimationFrame(desenhar);
  }
  function girar(v) {
    if (!pedido && video.current && filme)
      angulo.current =
        (outra ? 13 : 10) *
        Math.sin((2 * Math.PI * video.current.currentTime) / (outra ? 4 : 6));
    destino.current = limitar(v);
    setVista(destino.current < -9 ? 0 : destino.current > 9 ? 2 : 1);
    setPedido(true);
    atualizar();
  }
  useEffect(() => {
    movimento.current = motion;
    atualizar();
  }, [motion]);
  useEffect(() => {
    let dentro = false;
    const el = area.current;
    function verificar() {
      setVisivel(
        dentro && !document.hidden && !document.querySelector('dialog[open]'),
      );
    }
    const ob = new IntersectionObserver(([e]) => {
      dentro = e.isIntersecting;
      verificar();
    });
    ob.observe(el);
    document.addEventListener('visibilitychange', verificar);
    document.addEventListener('otica-wake', verificar);
    return () => {
      ob.disconnect();
      document.removeEventListener('visibilitychange', verificar);
      document.removeEventListener('otica-wake', verificar);
    };
  }, []);
  useEffect(() => {
    const el = video.current;
    let ativo = true;
    setFilme(false);
    if (mostrarVideo) {
      if (!el.hasAttribute('src')) el.src = midia.filme;
      el.play()
        .then(() => {
          if (ativo) setFilme(true);
        })
        .catch(() => {});
    } else el.pause();
    return () => {
      ativo = false;
      el.pause();
    };
  }, [mostrarVideo]);
  useEffect(() => {
    if (!pedido) return;
    const el = canvas.current;
    let cancelado = false,
      observador;
    function perder(e) {
      e.preventDefault();
      contextoPerdido.current = true;
      cancelAnimationFrame(quadro.current);
      quadro.current = 0;
      setAoVivo(false);
      setFalhou(true);
    }
    el.addEventListener('webglcontextlost', perder);
    async function preparar() {
      try {
        if (
          !el.getContext('webgl2', {
            antialias: true,
            alpha: true,
            powerPreference: 'low-power',
          })
        ) {
          if (!cancelado) setFalhou(true);
          return;
        }
        const criar = outra
          ? (await import('./modelos/direcoes-3d.js')).criarCenario
          : (await import('./modelos/dispositivos.js')).criarDispositivos;
        if (cancelado) return;
        const cena = await criar(el, outra ? direcao.id : false);
        if (cancelado) {
          cena.destruir();
          return;
        }
        mundo.current = cena;
        desenhar();
        setAoVivo(true);
        observador = new ResizeObserver(atualizar);
        observador.observe(area.current);
      } catch {
        if (!cancelado) setFalhou(true);
      }
    }
    preparar();
    return () => {
      cancelado = true;
      el.removeEventListener('webglcontextlost', perder);
      observador?.disconnect();
      cancelAnimationFrame(quadro.current);
      mundo.current?.destruir();
      mundo.current = null;
    };
  }, [pedido]);
  function aplicar(proximo) {
    confirmado.current = proximo;
    setMatriculado(proximo);
    if (outra && motion) setPedido(true);
    atualizar();
  }
  function simular() {
    aplicar(!confirmado.current);
  }
  function iniciar(e) {
    if (!e.isPrimary || e.button !== 0) return;
    ponteiro.current = {
      x: e.clientX,
      y: e.clientY,
      angulo: destino.current,
      arrastando: false,
    };
  }
  function arrastar(e) {
    const p = ponteiro.current;
    if (!p || !e.isPrimary) return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    if (!p.arrastando) {
      if (Math.abs(dy) > Math.abs(dx) + 4) {
        ponteiro.current = null;
        return;
      }
      if (Math.abs(dx) < 4) return;
      p.arrastando = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    girar(p.angulo - (dx / Math.max(260, area.current.clientWidth)) * 105);
  }
  function tecla(e) {
    const a = {
      ArrowLeft: destino.current - 14,
      ArrowRight: destino.current + 14,
      Home: 0,
    }[e.key];
    if (a !== undefined) {
      e.preventDefault();
      girar(a);
    }
  }
  return (
    <figure
      className="produto-conectado"
      id="demo-capa"
      tabIndex={-1}
      aria-labelledby="nome-produto"
    >
      <div
        className="orbita-produto"
        ref={area}
        tabIndex={0}
        role="group"
        aria-label={'Modelo tridimensional. ' + direcao.nome}
        aria-describedby="instrucao-giro"
        onPointerDown={iniciar}
        onPointerMove={arrastar}
        onPointerUp={() => {
          ponteiro.current = null;
        }}
        onPointerCancel={() => {
          ponteiro.current = null;
        }}
        onPointerLeave={() => {
          if (!ponteiro.current?.arrastando) ponteiro.current = null;
        }}
        onKeyDown={tecla}
        data-motor={falhou ? 'vistas' : aoVivo ? 'webgl' : 'fotografia'}
      >
        <img
          src={midia.vistas[Number(matriculado)][vista]}
          width="1440"
          height="864"
          fetchPriority="high"
          draggable="false"
          alt={
            outra
              ? direcao.status[Number(matriculado)]
              : matriculado
                ? 'O site confirma a inscrição e o sistema da equipe exibe três participantes.'
                : 'Celular com o site do Festival Pulso e notebook com a lista de duas inscrições.'
          }
        />
        <video
          ref={video}
          muted
          playsInline
          loop
          preload="none"
          aria-hidden="true"
          disablePictureInPicture
          data-visivel={mostrarVideo && filme}
          onError={() => setFilme(false)}
        />
        <canvas
          ref={canvas}
          data-visivel={aoVivo && !falhou}
          aria-hidden="true"
        />
      </div>
      <div className="controle-orbita">
        <span id="instrucao-giro">
          Arraste para girar
          <span className="sr">
            {' '}
            ou use as setas do teclado. A tecla Home centraliza a vista.
          </span>
        </span>
        <div>
          <button
            type="button"
            aria-label="Girar para a esquerda"
            onClick={() => girar(destino.current - 16)}
          >
            <Icon name="back" size={16} />
          </button>
          <button
            type="button"
            aria-label="Centralizar modelo"
            onClick={() => girar(0)}
          >
            <Icon name="rotate" size={15} />
          </button>
          <button
            type="button"
            aria-label="Girar para a direita"
            onClick={() => girar(destino.current + 16)}
          >
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
      <figcaption>
        <div>
          <strong id="nome-produto">{direcao.nome}</strong>
          <span role="status">{direcao.status[Number(matriculado)]}</span>
        </div>
        {direcao.id === 'loja' ? (
          <div
            className="acabamentos"
            role="group"
            aria-label="Acabamento da garrafa"
          >
            {['Azul cobalto', 'Aço natural'].map((nome, i) => (
              <button
                type="button"
                key={nome}
                aria-pressed={Number(matriculado) === i}
                onClick={() => aplicar(Boolean(i))}
              >
                <i aria-hidden="true" />
                {nome}
              </button>
            ))}
          </div>
        ) : (
          <button type="button" className="acao-inscricao" onClick={simular}>
            {direcao.acao[Number(matriculado)]}{' '}
            <Icon name={matriculado ? 'back' : 'arrow'} size={16} />
          </button>
        )}
      </figcaption>
    </figure>
  );
}

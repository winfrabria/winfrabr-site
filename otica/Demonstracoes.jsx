import { useReducer, useRef, useState } from 'react';
import { BrowserIcon } from '@phosphor-icons/react/dist/csr/Browser';
import { StackIcon } from '@phosphor-icons/react/dist/csr/Stack';
import { DeviceMobileIcon } from '@phosphor-icons/react/dist/csr/DeviceMobile';
import { MagicWandIcon } from '@phosphor-icons/react/dist/csr/MagicWand';
import { PackageIcon } from '@phosphor-icons/react/dist/csr/Package';
import { TruckIcon } from '@phosphor-icons/react/dist/csr/Truck';
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/csr/ArrowRight';
import { MinusIcon } from '@phosphor-icons/react/dist/csr/Minus';
import { PlusIcon } from '@phosphor-icons/react/dist/csr/Plus';
import { MapPinIcon } from '@phosphor-icons/react/dist/csr/MapPin';
import { TextAlignLeftIcon } from '@phosphor-icons/react/dist/csr/TextAlignLeft';
import { ClipboardTextIcon } from '@phosphor-icons/react/dist/csr/ClipboardText';
import {
  initialOrders,
  ordersReducer,
  weight,
  MOAGENS,
  DESTINOS,
  SITUACOES,
  extractOrder,
} from './operacao.js';
import small from './midia/dobra-480.webp';
import large from './midia/dobra-960.webp';
import { Eyebrow } from './interface.jsx';
import './dobra.css';
const tabs = [
  ['Site', BrowserIcon],
  ['Sistema', StackIcon],
  ['Aplicativo', DeviceMobileIcon],
  ['IA e automações', MagicWandIcon],
];
const seedMessage =
  'Separe 4 pacotes de 250 g, com moagem para filtro, para o Empório da Praça.';
function Dobra({ sub }) {
  return (
    <div className="dobra-marca">
      <b>
        DOBRA<span>.</span>
      </b>
      <span>{sub}</span>
    </div>
  );
}
function Status({ o }) {
  return (
    <span className={'situacao status-' + o.status}>
      <i />
      {SITUACOES[o.status]}
    </span>
  );
}
function Next({ children, onClick, disabled = false }) {
  return (
    <button
      type="button"
      className="acao-demo"
      disabled={disabled}
      onClick={onClick}
    >
      {children}
      <ArrowRightIcon size={17} />
    </button>
  );
}
function OrderSite({ onAdd, onInspect, created }) {
  const [qty, setQty] = useState(1),
    [grind, setGrind] = useState(MOAGENS[0]),
    [destination, setDest] = useState(DESTINOS[0]);
  return (
    <div className="loja-dobra">
      <div className="loja-foto">
        <img
          src={large}
          srcSet={small + ' 480w, ' + large + ' 960w'}
          sizes="(max-width: 680px) 94vw, 42vw"
          width="960"
          height="640"
          alt="Pacote de café Dobra de 250 g ao lado de uma colher de prova."
          loading="lazy"
        />
      </div>
      <div className="loja-produto">
        <Dobra sub="Catálogo de cafés" />
        <h3>
          Café da casa<span>.</span>
        </h3>
        <p>Torra média com notas de cacau. Pacote de 250 g.</p>
        <div className="loja-campos">
          <label>
            Moagem
            <select value={grind} onChange={(e) => setGrind(e.target.value)}>
              {MOAGENS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label>
            Destino de entrega
            <select
              value={destination}
              onChange={(e) => setDest(e.target.value)}
            >
              {DESTINOS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="pedido-acoes">
          <div
            className="quantidade"
            role="group"
            aria-label="Quantidade de pacotes"
          >
            <button
              type="button"
              aria-label="Diminuir quantidade"
              disabled={qty === 1}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              <MinusIcon />
            </button>
            <output aria-label="Quantidade">{qty}</output>
            <button
              type="button"
              aria-label="Aumentar quantidade"
              disabled={qty === 99}
              onClick={() => setQty((q) => Math.min(99, q + 1))}
            >
              <PlusIcon />
            </button>
          </div>
          <Next onClick={() => onAdd({ qty, grind, dest: destination })}>
            Criar pedido de exemplo
          </Next>
        </div>
        {created && (
          <div className="pedido-criado">
            <span role="status">
              <CheckIcon /> Pedido #{created} criado.
            </span>
            <button onClick={() => onInspect(created)}>
              Ver no sistema <ArrowRightIcon />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
function Operations({ state, dispatch, switchTo, filter, setFilter }) {
  const selected =
    state.orders.find((o) => o.id === state.selected) || state.orders[0];
  const visible = state.orders.filter(
    (o) => filter === 'todos' || o.status === filter,
  );
  const chosen = visible.find((o) => o.id === selected.id) || visible[0];
  return (
    <div className="sistema-dobra">
      <header className="console-top">
        <Dobra sub="Operação" />
        <span className="console-area">
          <PackageIcon /> Expedição
        </span>
      </header>
      <div className="console-corpo">
        <div className="fila">
          <div className="fila-titulo">
            <h3>Pedidos</h3>
            <label className="sr" htmlFor="status-pedidos">
              Filtrar pedidos
            </label>
            <select
              id="status-pedidos"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="todos">Todos os status</option>
              {Object.entries(SITUACOES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
          <div className="fila-lista" role="group" aria-label="Escolher pedido">
            {visible.map((o) => (
              <button
                key={o.id}
                onClick={() => dispatch({ type: 'select', id: o.id })}
                aria-pressed={chosen?.id === o.id}
              >
                <strong>#{o.id}</strong>
                <span>{o.dest}</span>
                <Status o={o} />
              </button>
            ))}
            {!visible.length && <p>Nenhum pedido neste status.</p>}
          </div>
        </div>
        <div className="romaneio">
          {chosen ? (
            <>
              <span className="demo-kicker">Ficha de separação</span>
              <h4>Pedido #{chosen.id}</h4>
              <p>{chosen.dest}</p>
              <dl>
                <div>
                  <dt>Produto</dt>
                  <dd>Café da casa</dd>
                </div>
                <div>
                  <dt>Pacotes de 250 g</dt>
                  <dd>
                    {chosen.qty} · {weight(chosen.qty)}
                  </dd>
                </div>
                <div>
                  <dt>Moagem</dt>
                  <dd>{chosen.grind}</dd>
                </div>
              </dl>
              {chosen.status === 'preparo' ? (
                <Next
                  onClick={() =>
                    dispatch({ type: 'advance', id: chosen.id, to: 'pronto' })
                  }
                >
                  Liberar para entrega
                </Next>
              ) : (
                <Next
                  onClick={() => {
                    dispatch({ type: 'select', id: chosen.id });
                    switchTo(2);
                  }}
                >
                  Ver no aplicativo
                </Next>
              )}
            </>
          ) : (
            <p>Selecione outro filtro para consultar a ficha.</p>
          )}
        </div>
      </div>
    </div>
  );
}
const stops = {
  'Balcão do Centro': [68, 31],
  'Empório da Praça': [73, 72],
  'Café da Estação': [49, 18],
};
function MapView({ order }) {
  const [x, y] = stops[order?.dest] || [68, 31];
  const step =
    order?.status === 'entregue' ? 1 : order?.status === 'caminho' ? 0.55 : 0;
  const elbow = (x - 18) * 0.47 + 18;
  const dy = y - 73;
  const dist = Math.abs(elbow - 18) + Math.abs(dy) + Math.abs(x - elbow),
    travel = dist * step;
  let mx = 18,
    my = 73;
  if (travel <= elbow - 18) mx += travel;
  else if (travel <= elbow - 18 + Math.abs(dy)) {
    mx = elbow;
    my += Math.sign(dy) * (travel - elbow + 18);
  } else {
    my = y;
    mx = elbow + travel - (elbow - 18) - Math.abs(dy);
  }
  return (
    <div className="mapa">
      <svg
        viewBox="-14 0 128 100"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="ruas-dobra"
            patternUnits="userSpaceOnUse"
            width="14"
            height="12"
            patternTransform="rotate(-13)"
          >
            <rect width="14" height="12" fill="#e9eae1" />
            <rect
              x="1.4"
              y="1.1"
              width="10.8"
              height="8.5"
              rx=".9"
              fill="#d4d8ce"
            />
            <path d="M3 4h7" stroke="#bdc4ba" strokeWidth=".35" />
          </pattern>
        </defs>
        <rect
          x="-240"
          y="-120"
          width="580"
          height="400"
          fill="url(#ruas-dobra)"
        />
        <path
          d="M77 -8Q59 28 81 47T76 110"
          fill="none"
          stroke="#c2d7d8"
          strokeWidth="8"
        />
        <path
          d="M-8 37Q23 60 65 39T106 29M4 -5L55 103"
          fill="none"
          stroke="#faf8ed"
          strokeWidth="4"
        />
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path
            d={'M18 73H' + elbow + 'V' + y + 'H' + x}
            stroke="#f6f5ec"
            strokeWidth="3.2"
          />
          <path
            d={'M18 73H' + elbow + 'V' + y + 'H' + x}
            stroke="#315df4"
            strokeWidth="1.65"
          />
        </g>
        <circle cx="18" cy="73" r="2.2" fill="#171d2c" />
        <circle
          cx={x}
          cy={y}
          r="2.7"
          fill="#fff"
          stroke="#283e9e"
          strokeWidth="1.1"
        />
        <circle
          className="ponto-rota"
          cx={mx}
          cy={my}
          r="2.25"
          fill="#315df4"
          stroke="white"
          strokeWidth="1.1"
        />
      </svg>
      <div className="mapa-origem">
        <i /> Torrefação
      </div>
    </div>
  );
}
function Delivery({ state, dispatch, switchTo }) {
  const possible = state.orders.filter((o) => o.status !== 'preparo');
  const order =
    possible.find((o) => o.id === state.selected) ||
    possible.find((o) => o.status !== 'entregue') ||
    possible[0];
  return (
    <div className="app-dobra">
      <div className="mapa-grande">
        <MapView order={order} />
      </div>
      <div className="app-painel">
        <div className="app-ident">
          <TruckIcon size={22} />
          <Dobra sub="Entregas" />
        </div>
        <h3>Minha rota.</h3>
        {order ? (
          <>
            <label className="demo-field">
              Pedido na rota
              <select
                value={order.id}
                onChange={(e) =>
                  dispatch({ type: 'select', id: Number(e.target.value) })
                }
              >
                {possible.map((o) => (
                  <option key={o.id} value={o.id}>
                    #{o.id} · {o.dest}
                  </option>
                ))}
              </select>
            </label>
            <div className="destino">
              <MapPinIcon size={20} />
              <strong>{order.dest}</strong>
            </div>
            <p>
              {order.qty} {order.qty === 1 ? 'pacote' : 'pacotes'} ·{' '}
              {order.grind}
            </p>
            <Status o={order} />
            {order.status === 'pronto' && (
              <Next
                onClick={() =>
                  dispatch({ type: 'advance', id: order.id, to: 'caminho' })
                }
              >
                Iniciar entrega
              </Next>
            )}
            {order.status === 'caminho' && (
              <Next
                onClick={() =>
                  dispatch({ type: 'advance', id: order.id, to: 'entregue' })
                }
              >
                Confirmar entrega
              </Next>
            )}
            {order.status === 'entregue' && (
              <Next
                onClick={() => {
                  dispatch({ type: 'select', id: order.id });
                  switchTo(1);
                }}
              >
                Conferir no sistema
              </Next>
            )}
          </>
        ) : (
          <p>Libere um pedido no sistema para colocá-lo na rota.</p>
        )}
      </div>
    </div>
  );
}
function Assistant({ onAdd, onInspect }) {
  const [message, setMessage] = useState(seedMessage),
    [review, setReview] = useState(null),
    [added, setAdded] = useState(null),
    [error, setError] = useState('');
  function edit(k, v) {
    setReview((fields) => ({ ...fields, [k]: v }));
    setError('');
  }
  function analyze() {
    if (!message.trim()) {
      setError('Escreva uma mensagem para analisar.');
      return;
    }
    setReview(extractOrder(message));
    setAdded(null);
    setError('');
  }
  function approve() {
    if (
      !review ||
      !Number.isInteger(Number(review.qty)) ||
      Number(review.qty) < 1 ||
      Number(review.qty) > 99 ||
      !review.grind ||
      !review.dest
    ) {
      setError('Revise quantidade, moagem e destino antes de criar o pedido.');
      return;
    }
    const id = onAdd({ ...review, qty: Number(review.qty) });
    setAdded(id);
    setError('');
  }
  return (
    <div className="ia-dobra">
      <header className="console-top">
        <Dobra sub="Leitura de pedidos" />
        <span className="console-area">
          <MagicWandIcon /> Simulação local
        </span>
      </header>
      <div className="ia-colunas">
        <div className="mensagem">
          <label className="demo-kicker" htmlFor="mensagem-ia">
            <TextAlignLeftIcon /> Mensagem recebida
          </label>
          <textarea
            id="mensagem-ia"
            value={message}
            maxLength={600}
            onChange={(e) => {
              setMessage(e.target.value);
              setReview(null);
              setAdded(null);
              setError('');
            }}
          />
          <Next onClick={analyze} disabled={added !== null}>
            Ler mensagem
          </Next>
        </div>
        <div className="extracao">
          <div className="demo-kicker">
            <ClipboardTextIcon /> Pedido sugerido
          </div>
          {!review ? (
            <p className="extracao-vazia">
              Quantidade, moagem e destino aparecem aqui para conferência.
            </p>
          ) : (
            <>
              <div className="extracao-campos">
                <label>
                  Pacotes de 250 g
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={review.qty}
                    disabled={added !== null}
                    onChange={(e) => edit('qty', e.target.value)}
                  />
                </label>
                <label>
                  Moagem sugerida
                  <select
                    value={review.grind}
                    disabled={added !== null}
                    onChange={(e) => edit('grind', e.target.value)}
                  >
                    <option value="">Escolher moagem</option>
                    {MOAGENS.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Destino sugerido
                  <select
                    value={review.dest}
                    disabled={added !== null}
                    onChange={(e) => edit('dest', e.target.value)}
                  >
                    <option value="">Escolher destino</option>
                    {DESTINOS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>
              </div>
              {added === null ? (
                <Next onClick={approve}>Aprovar pedido de exemplo</Next>
              ) : (
                <div className="pedido-criado">
                  <span role="status">
                    <CheckIcon /> Pedido #{added} criado.
                  </span>
                  <button onClick={() => onInspect(added)}>
                    Ver no sistema <ArrowRightIcon />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {error && (
        <p role="alert" className="demo-erro">
          {error}
        </p>
      )}
    </div>
  );
}
export function Demonstracoes() {
  const [tab, setTab] = useState(0),
    [state, dispatch] = useReducer(ordersReducer, initialOrders),
    refs = useRef([]);
  const [filter, setFilter] = useState('todos');
  function switchTo(n, focus = true) {
    if (n === 1 && focus) setFilter('todos');
    setTab(n);
    if (focus) refs.current[n]?.focus({ preventScroll: true });
  }
  function key(e, i) {
    const next = {
      ArrowRight: (i + 1) % 4,
      ArrowLeft: (i + 3) % 4,
      Home: 0,
      End: 3,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      switchTo(next);
    }
  }
  function add(order, origin) {
    dispatch({ type: 'add', order, origin });
    return state.next;
  }
  function inspect(id) {
    dispatch({ type: 'select', id });
    switchTo(1);
  }
  return (
    <section
      id="solucoes"
      className="demonstracoes sec"
      aria-labelledby="serv-title"
    >
      <div className="limite">
        <div className="demo-titulo">
          <div>
            <Eyebrow>O que fazemos</Eyebrow>
            <h2 id="serv-title">Software em uso.</h2>
          </div>
          <p>
            <strong>Dobra</strong> é uma torrefação fictícia.{' '}
            {
              [
                'Monte um pedido no catálogo e acompanhe o que acontece depois.',
                'Confira a moagem de cada pedido e libere os pacotes para entrega.',
                'Siga a rota de um pedido e registre a entrega pelo aplicativo.',
                'Transforme uma mensagem em pedido e confira os dados antes de aprovar.',
              ][tab]
            }
          </p>
        </div>
        <div
          className="demo-tabs"
          role="tablist"
          aria-label="Soluções demonstrativas"
        >
          {tabs.map(([name, I], i) => (
            <button
              type="button"
              role="tab"
              id={'aba-' + i}
              key={name}
              aria-selected={i === tab}
              aria-controls={'demo-' + i}
              tabIndex={i === tab ? 0 : -1}
              ref={(el) => {
                refs.current[i] = el;
              }}
              onKeyDown={(e) => key(e, i)}
              onClick={() => switchTo(i, false)}
            >
              <I size={20} />
              {name}
            </button>
          ))}
        </div>
        {[
          <OrderSite
            key="site"
            onAdd={(o) => add(o, 'site')}
            onInspect={inspect}
            created={state.created.site}
          />,
          <Operations
            key="ops"
            filter={filter}
            setFilter={setFilter}
            state={state}
            dispatch={dispatch}
            switchTo={switchTo}
          />,
          <Delivery
            key="app"
            state={state}
            dispatch={dispatch}
            switchTo={switchTo}
          />,
          <Assistant
            key="ia"
            onAdd={(o) => add(o, 'ai')}
            onInspect={inspect}
          />,
        ].map((content, i) => (
          <div
            className="demo-painel"
            key={i}
            role="tabpanel"
            id={'demo-' + i}
            aria-labelledby={'aba-' + i}
            hidden={i !== tab}
          >
            {content}
          </div>
        ))}
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { CLIENTS } from '../content';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';
import './ClientsSection.css';

export function ClientsSection() {
  const [active, setActive] = useState(0);
  const items = useRef([]);
  const count = CLIENTS.length;
  function change(index) { setActive((index + count) % count); }
  function navigate(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % count;
    else if (event.key === 'ArrowLeft') next = (index + count - 1) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    else return;
    event.preventDefault();
    change(next);
    items.current[next]?.focus();
  }
  return <section id="clientes" className="clients-section" aria-labelledby="clients-title" tabIndex={-1}>
    <div className="wrap clients-layout">
      <header><p className="eyebrow">Clientes</p><h2 id="clients-title">Empresas que já confiaram na WinfraBR.</h2></header>
      <div className="clients-arc">
        <ul className="clients-grid" aria-label="Clientes da WinfraBR">
          {CLIENTS.map((client, index) => <li key={client.id} style={{ '--position': index, '--angle': (index - (count - 1) / 2) * 3.4 + 'deg' }}>
            <button type="button" aria-label={client.name} aria-pressed={active === index} tabIndex={active === index ? 0 : -1}
              ref={el => { items.current[index] = el; }} onKeyDown={event => navigate(event,index)} onClick={() => change(index)}>
              <img className={'client-logo client-logo--' + client.id} src={client.logo} width={client.width} height={client.height} alt="" loading="lazy" decoding="async" />
            </button>
          </li>)}
        </ul>
        <div className="clients-control"><span className="client-active" aria-live="polite" aria-atomic="true"><small>{active + 1} / {count}</small>{CLIENTS[active].name}</span>
          <button type="button" aria-label="Cliente anterior" onClick={() => change(active - 1)}><ArrowLeftIcon size={16} /></button>
          <button type="button" aria-label="Próximo cliente" onClick={() => change(active + 1)}><ArrowRightIcon size={16} /></button>
        </div>
      </div>
    </div>
  </section>;
}

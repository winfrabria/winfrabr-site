import { useRef, useState } from 'react';
import { ArrowUpRightIcon } from './Icons';
import { FAQ } from '../content';
import './FaqSection.css';

export function FaqSection({ onContact }) {
  const [selected, setSelected] = useState(0);
  const keys = useRef([]);

  function navigateKeys(event, index) {
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % FAQ.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + FAQ.length) % FAQ.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = FAQ.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    keys.current[next]?.focus({ preventScroll: true });
  }

  return <section className="faq-section section-pad" id="perguntas" aria-labelledby="faq-title" tabIndex={-1}>
    <div className="wrap faq-layout">
      <header className="faq-heading">
        <p className="eyebrow">Perguntas frequentes</p><h2 className="section-title" id="faq-title">Antes de começar.</h2>
        <button id="faq-contact" className="link-arrow" type="button" aria-haspopup="dialog" onClick={onContact}>
          Converse com a WinfraBR <ArrowUpRightIcon size={18} aria-hidden="true" />
        </button>
      </header>
      <div className="faq-console">
        <div className="faq-choices">
          <p id="faq-keyboard-label">Escolha um assunto</p>
          <div className="faq-keyboard" role="tablist" aria-labelledby="faq-keyboard-label">
            {FAQ.map((item, index) => <button className="faq-key" type="button" role="tab" id={`faq-topic-${item.id}`} key={item.id}
              aria-selected={selected === index} aria-controls={`faq-answer-${item.id}`}
              tabIndex={selected === index ? 0 : -1} ref={element => { keys.current[index] = element; }}
              onClick={() => setSelected(index)} onKeyDown={event => navigateKeys(event, index)}>
              <img src={selected === index ? '/assets/faq/key-blue.webp' : '/assets/faq/key-ivory.webp'} alt="" width="768" height="640" loading="lazy" decoding="async" draggable="false" />
              <span>{item.topic}</span>
            </button>)}
          </div>
        </div>
        <div className="faq-stage">
          <span className="faq-index" aria-hidden="true">{String(selected + 1).padStart(2, '0')} / {String(FAQ.length).padStart(2, '0')}</span>
          {FAQ.map((item, index) => <div className="faq-answer" key={item.id} id={`faq-answer-${item.id}`} role="tabpanel"
            aria-labelledby={`faq-topic-${item.id}`} aria-hidden={selected !== index} inert={selected !== index} tabIndex={selected === index ? 0 : -1}>
            <h3>{item.question}</h3><p>{item.answer}</p>
          </div>)}
        </div>
      </div>
    </div>
  </section>;
}

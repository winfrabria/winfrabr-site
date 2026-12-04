import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { PlusIcon } from '@phosphor-icons/react/dist/csr/Plus';
import { MinusIcon } from '@phosphor-icons/react/dist/csr/Minus';
import { FAQ } from '../content';
import './FaqSection.css';

export function FaqSection({ onContact }) {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState({});
  const [interacted, setInteracted] = useState({});

  function finishEntry(id) {
    setInteracted(current => current[id] ? current : { ...current, [id]: true });
  }

  useEffect(() => {
    const parts = [...sectionRef.current.querySelectorAll('[data-faq-part]')];
    if (!('IntersectionObserver' in window)) {
      setRevealed(Object.fromEntries(parts.map(part => [part.dataset.faqPart, true])));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (!visible.length) return;
      setRevealed(current => ({
        ...current,
        ...Object.fromEntries(visible.map(entry => [entry.target.dataset.faqPart, true])),
      }));
      visible.forEach(entry => observer.unobserve(entry.target));
    }, { threshold: 0.15, rootMargin: '0px 0px -4% 0px' });
    parts.forEach(part => observer.observe(part));
    return () => observer.disconnect();
  }, []);

  return <section className="faq-section" id="perguntas" ref={sectionRef}
    aria-labelledby="faq-title" tabIndex={-1}>
    <div className="faq-content">
      <header className="faq-heading" data-faq-part="heading" data-revealed={!!revealed.heading}>
        <p className="eyebrow">PERGUNTAS FREQUENTES</p>
        <h2 id="faq-title">Antes de<br />começar.</h2>
        <p className="faq-intro">Algumas respostas para dar o próximo passo com clareza.</p>
      </header>
      <div className="faq-list">
        {FAQ.map((item, index) => <details className="faq-item" key={item.id} id={`faq-${item.id}`}
          open={index === 0 || undefined} data-faq-part={item.id} data-revealed={!!revealed[item.id]}
          data-interacted={!!interacted[item.id]} onFocus={() => finishEntry(item.id)} onPointerDown={() => finishEntry(item.id)}>
          <summary>
            <h3>{item.question}</h3>
            <span className="faq-indicator" aria-hidden="true">
              <PlusIcon className="faq-plus" size={24} weight="regular" />
              <MinusIcon className="faq-minus" size={24} weight="regular" />
            </span>
          </summary>
          <div className="faq-answer"><p>{item.answer}</p></div>
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(corner =>
            <span key={corner} className={`selection-handle ${corner}`} aria-hidden="true" />)}
        </details>)}
      </div>
      <div className="faq-contact" data-faq-part="contact" data-revealed={!!revealed.contact}
        data-interacted={!!interacted.contact} onFocus={() => finishEntry('contact')} onPointerDown={() => finishEntry('contact')}>
        <button id="faq-contact" className="text-link" onClick={onContact} aria-haspopup="dialog">
          <span>Converse com a WinfraBR</span><ArrowUpRightIcon size={25} aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>;
}

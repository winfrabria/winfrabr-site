import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { PROCESS } from '../content';
import './ProcessSection.css';

export function ProcessSection({ onContact }) {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    const parts = [...sectionRef.current.querySelectorAll('[data-process-part]')];
    if (!('IntersectionObserver' in window)) {
      setRevealed(Object.fromEntries(parts.map(part => [part.dataset.processPart, true])));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (!visible.length) return;
      setRevealed(current => ({
        ...current,
        ...Object.fromEntries(visible.map(entry => [entry.target.dataset.processPart, true])),
      }));
      visible.forEach(entry => observer.unobserve(entry.target));
    }, { threshold: 0.15, rootMargin: '0px 0px -4% 0px' });
    parts.forEach(part => observer.observe(part));
    return () => observer.disconnect();
  }, []);

  return <section className="process-section" id="como-trabalhamos" ref={sectionRef}
    aria-labelledby="process-title" tabIndex={-1}>
    <div className="process-content">
      <div className="process-heading" data-process-part="heading" data-revealed={!!revealed.heading}>
        <p className="eyebrow">COMO TRABALHAMOS</p>
        <h2 id="process-title">Clareza em cada etapa.</h2>
        <p className="process-intro">Você acompanha as decisões, entende o que está sendo construído e participa da evolução.</p>
      </div>
      <ol className="process-steps" aria-label="Etapas do trabalho">
        {PROCESS.map((step, index) => <li key={step.id}
          className={`process-step${step.review ? ' process-step--review' : ''}`}
          data-process-part={step.id} data-revealed={!!revealed[step.id]}
          style={{ '--process-delay': `${index * 100}ms` }}>
          {index < PROCESS.length - 1 && <span className="process-connector" aria-hidden="true" />}
          <span className="process-marker" aria-hidden="true" />
          <div className="process-step-body">
            <div className="process-step-heading">
              <span className="process-number" aria-hidden="true">0{index + 1}</span>
              <h3>{step.title}</h3>
            </div>
            <p className="process-step-description">{step.description}</p>
            <p className="process-outcome"><span>RESULTADO</span>{step.outcome}</p>
            {step.review && ['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(corner =>
              <span key={corner} className={`selection-handle ${corner}`} aria-hidden="true" />)}
          </div>
        </li>)}
      </ol>
      <div className="process-action" data-process-part="action" data-revealed={!!revealed.action}>
        <p>Escopo, prazo e valor combinados por escrito.</p>
        <button id="process-contact" className="text-link" onClick={onContact} aria-haspopup="dialog">
          Conte seu projeto <ArrowUpRightIcon size={26} aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>;
}

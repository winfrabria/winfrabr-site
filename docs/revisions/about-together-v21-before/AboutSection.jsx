import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { ABOUT } from '../content';
import './AboutSection.css';

export function AboutSection({ onContact, onSection }) {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    const parts = [...sectionRef.current.querySelectorAll('[data-about-part]')];
    if (!('IntersectionObserver' in window)) {
      setRevealed(Object.fromEntries(parts.map(part => [part.dataset.aboutPart, true])));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (!visible.length) return;
      setRevealed(current => ({
        ...current,
        ...Object.fromEntries(visible.map(entry => [entry.target.dataset.aboutPart, true])),
      }));
      visible.forEach(entry => observer.unobserve(entry.target));
    }, { threshold: 0.15, rootMargin: '0px 0px -4% 0px' });
    parts.forEach(part => observer.observe(part));
    return () => observer.disconnect();
  }, []);

  return <section id="a-winfra" className="about-section" ref={sectionRef}
    aria-labelledby="about-title" tabIndex={-1}>
    <div className="about-content">
      <header className="about-heading" data-about-part="heading" data-revealed={!!revealed.heading}>
        <p className="eyebrow">A WINFRABR</p>
        <h2 id="about-title">Tecnologia feita com<br className="about-title-break" /> atenção às pessoas.</h2>
      </header>
      <div className="about-layout">
        <div className="about-copy" data-about-part="copy" data-revealed={!!revealed.copy}>
          <p className="about-lead">{ABOUT.intro}</p>
          <p className="about-description">{ABOUT.description}</p>
        </div>
        <figure className="about-focus" data-about-part="focus" data-revealed={!!revealed.focus}>
          <figcaption>Quem usa importa.</figcaption>
          <p className="about-words">
            {['Negócio.', 'Experiência.', 'Software.'].map((word, index) =>
              <span className={`about-word${index === 1 ? ' about-word--selected' : ''}`}
                key={word} style={{ '--word-delay': `${index * 100}ms` }}>
                {word}
                {index === 1 && ['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(corner =>
                  <span key={corner} className={`selection-handle ${corner}`} aria-hidden="true" />)}
              </span>)}
          </p>
        </figure>
        <ul className="about-principles" aria-label="Princípios da WinfraBR"
          data-about-part="principles" data-revealed={!!revealed.principles}>
          {ABOUT.principles.map((principle, index) =>
            <li key={principle} style={{ '--principle-delay': `${index * 80}ms` }}>{principle}</li>)}
        </ul>
        <div className="about-actions" data-about-part="actions" data-revealed={!!revealed.actions}>
          <button id="about-contact" className="text-link" onClick={onContact} aria-haspopup="dialog">
            Vamos conversar <ArrowUpRightIcon size={24} aria-hidden="true" />
          </button>
          <a className="about-process-link" href="#como-trabalhamos" onClick={onSection}>
            Conheça nosso processo <ArrowUpRightIcon size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>;
}

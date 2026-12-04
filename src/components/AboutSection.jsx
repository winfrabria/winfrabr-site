import { useEffect, useRef, useState } from 'react';
import { EarIcon, ChatsCircleIcon, ArrowsClockwiseIcon, PlusIcon } from './Icons';
import './AboutSection.css';

const commitments = [
  { id: 'contexto', label: 'Escuta', title: 'Contexto antes de código.', icon: EarIcon,
    text: 'Antes de propor uma solução, queremos entender a rotina, as pessoas e o que precisa mudar.',
    detail: 'Sua experiência com o negócio ajuda a definir prioridades. A tecnologia vem para atender a elas.' },
  { id: 'parceria', label: 'Parceria', title: 'Decisões lado a lado.', icon: ChatsCircleIcon,
    text: 'Trocamos ideias, explicamos as escolhas e ajustamos a direção com você.',
    detail: 'Protótipos e conversas sobre cada entrega tornam as decisões visíveis antes de seguir adiante.' },
  { id: 'evolucao', label: 'Evolução', title: 'O uso orienta o próximo passo.', icon: ArrowsClockwiseIcon,
    text: 'O projeto ganha novos caminhos a partir de quem usa e do que o negócio precisa.',
    detail: 'Observamos o que funciona, ouvimos os retornos e planejamos melhorias de acordo com as prioridades.' },
];

export function AboutSection({ motion = true }) {
  const section = useRef(null);
  const artwork = useRef(null);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const targets = [...section.current.querySelectorAll('[data-enter]')];
    if (!motion || !('IntersectionObserver' in window)) {
      targets.forEach(el => { el.dataset.enter = 'visible'; });
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) { target.dataset.enter = 'visible'; observer.unobserve(target); }
      });
    }, { threshold: .12 });
    targets.forEach(el => { el.dataset.enter = 'pending'; observer.observe(el); });
    return () => observer.disconnect();
  }, [motion]);

  useEffect(() => {
    const el = artwork.current;
    if (!motion || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    const reset = () => { cancelAnimationFrame(frame); el.style.setProperty('--hand-x', '0px'); el.style.setProperty('--hand-y', '0px'); };
    const move = event => {
      if (document.hidden) return;
      const rect = el.getBoundingClientRect();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--hand-x', `${((event.clientX - rect.left) / rect.width - .5) * 8}px`);
        el.style.setProperty('--hand-y', `${((event.clientY - rect.top) / rect.height - .5) * 5}px`);
      });
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
    document.addEventListener('visibilitychange', reset);
    return () => { reset(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); document.removeEventListener('visibilitychange', reset); };
  }, [motion]);

  return <section id="a-winfra" ref={section} className="about-section section-pad" aria-labelledby="about-title" tabIndex={-1} data-motion={motion ? 'on' : 'off'}
    onFocusCapture={event => { const part = event.target.closest('[data-enter]'); if (part) part.dataset.enter = 'visible'; }}>
    <div className="wrap">
      <header className="about-heading" data-enter="visible">
        <div><p className="eyebrow">A WinfraBR</p><h2 className="section-title" id="about-title">Construir juntos.</h2></div>
        <p>Você conhece o seu negócio. Nossa equipe cuida do design e da engenharia. As decisões de produto são tomadas em conjunto.</p>
      </header>
      <figure className="about-art" ref={artwork} data-enter="visible">
        <img src="/assets/about-together.webp" loading="lazy" decoding="async" width="1536" height="540" alt="Duas mãos seguram a mesma interface com a frase Uma ideia em comum." />
      </figure>
      <div className="about-principles">
        {commitments.map(item => {
          const Icon = item.icon;
          const isOpen = expanded === item.id;
          return <article className="principle" data-open={isOpen} key={item.id}>
            <h3><button className="principle-toggle" type="button" aria-expanded={isOpen} aria-controls={'about-detail-'+item.id}
              onClick={() => setExpanded(isOpen ? null : item.id)}>
              <span className="principle-icon"><Icon size={22} /></span>
              <span>{item.label}</span><PlusIcon size={18} className="principle-plus" />
            </button></h3>
            <p className="principle-title">{item.title}</p>
            <div className="principle-detail" id={'about-detail-'+item.id} hidden={!isOpen}><p>{item.text}</p><p>{item.detail}</p></div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

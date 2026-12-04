import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { PhoneIcon } from '@phosphor-icons/react/dist/csr/Phone';
import { Brand } from './Brand';
import { CONTACT } from '../content';
import './ContactSection.css';

export function ContactSection({ onContact }) {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState({});
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const parts = [...sectionRef.current.querySelectorAll('[data-contact-part]')];
    if (!('IntersectionObserver' in window)) {
      setRevealed(Object.fromEntries(parts.map(part => [part.dataset.contactPart, true])));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (!visible.length) return;
      setRevealed(current => ({ ...current,
        ...Object.fromEntries(visible.map(entry => [entry.target.dataset.contactPart, true])),
      }));
      visible.forEach(entry => observer.unobserve(entry.target));
    }, { threshold: 0.15, rootMargin: '0px 0px -4% 0px' });
    parts.forEach(part => observer.observe(part));
    return () => observer.disconnect();
  }, []);

  return <section className="contact-section" id="contato" ref={sectionRef}
    aria-labelledby="contact-title" tabIndex={-1}>
    <div className="contact-layout">
      <header className="contact-heading" data-contact-part="heading" data-revealed={!!revealed.heading}>
        <p className="eyebrow">VAMOS CONSTRUIR O PRÓXIMO PASSO</p>
        <h2 id="contact-title">Vamos dar<br />forma à sua<br className="contact-title-break" /> ideia.</h2>
        <p className="contact-intro">Conte o que precisa mudar.<br />Podemos começar pelo seu desafio.</p>
      </header>
      <div className="contact-invitation" data-contact-part="invitation" data-revealed={!!revealed.invitation}
        data-interacted={interacted} onFocus={() => setInteracted(true)} onPointerDown={() => setInteracted(true)}>
        <div className="contact-callout" aria-hidden="true">
          <img src="/assets/annotation.webp" width="180" height="139" alt="" />
          <span>Começa com uma conversa</span>
        </div>
        <button id="contact-start" className="contact-project" onClick={onContact} aria-haspopup="dialog">
          <span>Conte seu projeto</span><ArrowUpRightIcon size={40} aria-hidden="true" />
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(corner =>
            <span className={`selection-handle ${corner}`} key={corner} aria-hidden="true" />)}
        </button>
        <address className="contact-direct">
          <p>Fale com a WinfraBR</p>
          <a id="contact-phone" href={CONTACT.href} aria-label={`Ligar para a WinfraBR: ${CONTACT.display}`}>
            <PhoneIcon size={22} weight="duotone" aria-hidden="true" />{CONTACT.display}
          </a>
        </address>
      </div>
    </div>
  </section>;
}

export function SiteFooter({ onSection }) {
  return <footer className="site-footer">
    <div className="footer-content">
      <div className="footer-identity">
        <Brand link />
        <p>Sites, sistemas, aplicativos e IA.<br />Da primeira conversa à evolução do produto.</p>
      </div>
      <nav className="footer-nav" aria-label="Navegação do rodapé">
        <a href="#o-que-fazemos" onClick={onSection}>O que fazemos</a>
        <a href="#clientes" onClick={onSection}>Clientes</a>
        <a href="#como-trabalhamos" onClick={onSection}>Como trabalhamos</a>
        <a href="#a-winfra" onClick={onSection}>A WinfraBR</a>
        <a href="#perguntas" onClick={onSection}>Perguntas frequentes</a>
        <a href="#contato" onClick={onSection}>Contato</a>
      </nav>
      <div className="footer-ending">
        <a className="footer-top" href="#inicio" onClick={onSection}>Voltar ao topo <ArrowUpRightIcon size={19} aria-hidden="true" /></a>
        <p>WinfraBR · {new Date().getFullYear()}</p>
      </div>
    </div>
  </footer>;
}

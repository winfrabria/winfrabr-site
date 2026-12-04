import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, ArrowUpIcon } from './Icons';
import { Brand } from './Brand';
import { CONTACT, NAVIGATION } from '../content';
import './ContactSection.css';

const letterCuts = [[0,0], [16.7,16.7], [39.2,39.2], [60.6,57.6], [72.7,67.3], [100,100]];

export function ContactSection({ onContact, motion = true }) {
  const sectionRef = useRef(null);
  const artworkRef = useRef(null);
  const imageRef = useRef(null);
  const frame = useRef(0);
  const [entered, setEntered] = useState(false);
  const [loaded, setLoaded] = useState(false);

  function resetArtwork() {
    cancelAnimationFrame(frame.current);
    artworkRef.current?.style.removeProperty('transform');
  }

  useEffect(() => {
    return resetArtwork;
  }, [motion]);

  useEffect(() => {
    if (imageRef.current?.complete) setLoaded(true);
    if (!('IntersectionObserver' in window)) { setEntered(true); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: .12 });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  function moveArtwork(event) {
    if (!motion || event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      artworkRef.current.style.transform = `translate(${x * 5}px,${y * 4}px) rotate(${x * .5}deg)`;
    });
  }

  return <section className="contact-section section-pad" id="contato" ref={sectionRef}
    aria-labelledby="contact-title" tabIndex={-1} data-entered={entered} data-motion={motion}>
    <div className="wrap contact-spread">
      <div className="contact-copy">
        <p className="eyebrow">Contato</p>
        <h2 className="section-title" id="contact-title">Tem uma ideia?<br /><em>Vamos construir.</em></h2>
        <p className="contact-intro">Organize sua ideia em um briefing de três etapas. Você pode revisar e copiar o resumo.</p>
        <div className="contact-controls">
          <button id="contact-start" className="button button-blue" type="button" onClick={onContact} aria-haspopup="dialog">
            Iniciar briefing <ArrowUpRightIcon size={18} aria-hidden="true" />
          </button>
          <address><span>Prefere conversar?</span><a id="contact-phone" href={CONTACT.href} aria-label={`Ligar para a WinfraBR: ${CONTACT.display}`}>{CONTACT.display}</a></address>
        </div>
      </div>
      <div className="contact-studio" data-ready={loaded} aria-hidden="true" onPointerMove={moveArtwork} onPointerLeave={resetArtwork}>

        <div className="contact-art" ref={artworkRef}><img ref={imageRef} src="/assets/contact-idea.webp" width="2172" height="724"
          alt="" loading="lazy" decoding="async" draggable="false" onLoad={() => setLoaded(true)} />
          {motion && loaded && letterCuts.slice(0,-1).map(([top,bottom],index) => <i key={index} className="idea-letter" style={{
            '--letter': index, '--left-top': top+'%', '--left-bottom': bottom+'%', '--right-top': letterCuts[index+1][0]+'%', '--right-bottom': letterCuts[index+1][1]+'%'
          }} />)}
        </div>
      </div>
    </div>
  </section>;
}

export function SiteFooter({ onSection }) {
  return <footer className="site-footer">
    <div className="wrap footer-content">
      <div className="footer-identity"><Brand link /><p>Sites, sistemas, aplicativos e IA.</p></div>
      <nav className="footer-nav" aria-label="Navegação do rodapé">
        {NAVIGATION.map(item => <a href={`#${item.id}`} onClick={onSection} key={item.id}>{item.label}</a>)}
      </nav>
      <div className="footer-end">
        <small>WinfraBR · {new Date().getFullYear()}</small>
        <a className="footer-top" href="#inicio" onClick={onSection}>Voltar ao topo <ArrowUpIcon size={17} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>;
}

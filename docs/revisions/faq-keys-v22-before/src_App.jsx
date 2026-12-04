import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { ListIcon } from '@phosphor-icons/react/dist/csr/List';
import { CodeIcon } from '@phosphor-icons/react/dist/csr/Code';
import { HandshakeIcon } from '@phosphor-icons/react/dist/csr/Handshake';
import { UsersThreeIcon } from '@phosphor-icons/react/dist/csr/UsersThree';
import { BuildingsIcon } from '@phosphor-icons/react/dist/csr/Buildings';
import { QuestionIcon } from '@phosphor-icons/react/dist/csr/Question';
import { Brand } from './components/Brand';
import { HeroScene } from './components/HeroScene';
import { InfoDialog } from './components/InfoDialog';
import { ServicePicker } from './components/ServicePicker';
import { ClientsSection } from './components/ClientsSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection, SiteFooter } from './components/ContactSection';
import { BriefingDialog } from './components/BriefingDialog';

export function App() {
  const motionPreview = import.meta.env.DEV && new URLSearchParams(window.location.search).get('motion') === 'full';
  const [panel, setPanel] = useState(null);
  const [service, setService] = useState(null);
  const openerRef = useRef(null);

  useEffect(() => {
    // React mounts after the browser's first attempt to resolve the fragment.
    // Position direct section links once their real content is available.
    const id = window.location.hash.slice(1);
    if (!['clientes', 'o-que-fazemos', 'como-trabalhamos', 'a-winfra', 'perguntas', 'contato'].includes(id)) return;
    let frame;
    const positionSection = () => {
      frame = requestAnimationFrame(() => {
        const section = document.getElementById(id);
        section?.focus({ preventScroll: true });
        section?.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
    };
    if (document.readyState === 'complete') positionSection();
    else window.addEventListener('load', positionSection, { once: true });
    return () => {
      window.removeEventListener('load', positionSection);
      cancelAnimationFrame(frame);
    };
  }, []);

  function openPanel(name, event) {
    if (!panel && event) openerRef.current = event.currentTarget;
    setPanel(name);
  }
  function closePanel() {
    setPanel(null);
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }
  const contact = (event) => openPanel('contact', event);
  const briefing = (event) => openPanel('briefing', event);

  function goToSection(event) {
    // The desktop link uses native fragment navigation. Close the mobile
    // dialog before moving focus and scrolling to the same section.
    if (!panel) return;
    event.preventDefault();
    const hash = event.currentTarget.hash;
    setPanel(null);
    requestAnimationFrame(() => {
      const section = document.getElementById(hash.slice(1));
      if (!section) return;
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: 'start' });
    });
  }

  return <div className={`site-experience${motionPreview ? ' motion-preview' : ''}`}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div className="site-page" id="inicio" tabIndex={-1}>
      <header className="site-header">
        <Brand link />
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#o-que-fazemos" onClick={goToSection}><CodeIcon size={20} weight="duotone" aria-hidden="true" /> O que fazemos</a>
          <a href="#clientes" onClick={goToSection}><UsersThreeIcon size={20} weight="duotone" aria-hidden="true" /> Clientes</a>
          <a href="#como-trabalhamos" onClick={goToSection}><HandshakeIcon size={20} weight="duotone" aria-hidden="true" /> Como trabalhamos</a>
          <a href="#a-winfra" onClick={goToSection}><BuildingsIcon size={20} weight="duotone" aria-hidden="true" /> A WinfraBR</a>
          <a href="#perguntas" onClick={goToSection}><QuestionIcon size={20} weight="duotone" aria-hidden="true" /> Dúvidas</a>
          <a className="nav-contact" href="#contato" onClick={goToSection}>Contato <ArrowUpRightIcon size={18} aria-hidden="true" /></a>
        </nav>
        <button className="menu-trigger" onClick={(event) => openPanel('menu', event)} aria-haspopup="dialog" aria-expanded={panel === 'menu'}>Menu <ListIcon size={27} weight="regular" aria-hidden="true" /></button>
      </header>
      <main id="conteudo" tabIndex={-1}>
      <section className="hero" id="o-que-fazemos" aria-labelledby="hero-title" tabIndex={-1}>
        <div className="hero-heading">
          <h1 id="hero-title" aria-label="Sites e software feitos para o seu negócio.">
            {['Sites e software', 'feitos para o', 'seu negócio.'].map((line) => <span className="title-line" aria-hidden="true" key={line}>
              <span className="title-text">{line}</span>
            </span>)}
          </h1>
          <div className="hero-actions intro-copy" style={{ '--intro-delay': '200ms' }}>
            <button className="primary-cta hero-cta" onClick={briefing} aria-haspopup="dialog">Conte seu projeto <ArrowUpRightIcon size={21} aria-hidden="true" /></button>
            <a className="process-link" href="#como-trabalhamos" onClick={goToSection}>Como trabalhamos <HandshakeIcon size={20} weight="duotone" aria-hidden="true" /></a>
          </div>
          <p className="hero-promise intro-copy" style={{ '--intro-delay': '300ms' }}>Da primeira conversa à evolução<br />do seu produto.</p>
        </div>
        <div className="hero-description">
          <p className="hero-summary intro-copy" id="service-summary" aria-live="polite" style={{ '--intro-delay': '120ms' }}>{service?.description ?? 'Da presença digital aos processos da sua empresa, a solução começa pelo que você precisa.'}</p>
          <ServicePicker selected={service} onSelect={setService} />
          <p className="service-hint intro-copy" style={{ '--intro-delay': '420ms' }}>Você traz a ideia.<br />A gente desenvolve com você.</p>
        </div>
        <HeroScene onContact={briefing} motionPreview={motionPreview} service={service} />
        <div className="beige-edge" aria-hidden="true" />
      </section>
      <ClientsSection onContact={briefing} motionPreview={motionPreview} />
      <ProcessSection onContact={briefing} motionPreview={motionPreview} />
      <AboutSection onContact={contact} onSection={goToSection} motionPreview={motionPreview} />
      <FaqSection onContact={contact} />
      <ContactSection onContact={briefing} />
      </main>
      <SiteFooter onSection={goToSection} />
    </div>
    <InfoDialog panel={panel === 'briefing' ? null : panel} service={service} onNavigate={(name) => setPanel(name)} onSection={goToSection} onClose={closePanel} />
    <BriefingDialog open={panel === 'briefing'} service={service} onClose={closePanel} />
  </div>;
}

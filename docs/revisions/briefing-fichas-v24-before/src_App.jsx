import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { ArrowDownIcon } from '@phosphor-icons/react/dist/csr/ArrowDown';
import { ListIcon } from '@phosphor-icons/react/dist/csr/List';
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
import { NAVIGATION } from './content';

export function App() {
  const motionPreview = import.meta.env.DEV && new URLSearchParams(window.location.search).get('motion') === 'full';
  const [panel, setPanel] = useState(null);
  const [service, setService] = useState(null);
  const [currentSection, setCurrentSection] = useState('');
  const opener = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const sections = NAVIGATION.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const readingLine = header.current.getBoundingClientRect().height + Math.min(170, window.innerHeight * .21);
      const current = sections.filter(section => section.getBoundingClientRect().top <= readingLine).at(-1);
      setCurrentSection(current?.id ?? '');
    }
    function queueUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function openFragment() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target || ![...sections, document.getElementById('inicio'), document.getElementById('conteudo')].includes(target)) return;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    if (document.readyState === 'complete') openFragment();
    else window.addEventListener('load', openFragment, { once: true });
    update();
    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
    return () => {
      window.removeEventListener('load', openFragment);
      window.removeEventListener('scroll', queueUpdate);
      window.removeEventListener('resize', queueUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  function openPanel(name, event) {
    if (!panel && event) opener.current = event.currentTarget;
    setPanel(name);
  }
  function closePanel() {
    setPanel(null);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }
  function goToSection(event) {
    if (panel !== 'menu') return;
    event.preventDefault();
    const hash = event.currentTarget.hash;
    setPanel(null);
    requestAnimationFrame(() => {
      const section = document.getElementById(hash.slice(1));
      if (!section) return;
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  }
  const briefing = event => openPanel('briefing', event);
  const contact = event => openPanel('contact', event);

  return <div className={`site-experience${motionPreview ? ' motion-preview' : ''}`}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div className="site-page" id="inicio" tabIndex={-1}>
      <header className="site-header" ref={header}>
        <div className="wrap masthead">
          <Brand link />
          <nav className="desktop-nav" aria-label="Navegação principal">
            {NAVIGATION.filter(item => item.id !== 'contato').map(item =>
              <a key={item.id} href={`#${item.id}`} aria-current={currentSection === item.id ? 'location' : undefined}>{item.short}</a>)}
          </nav>
          <div className="header-actions">
            <a className="nav-contact" href="#contato" aria-current={currentSection === 'contato' ? 'location' : undefined}>Contato <ArrowUpRightIcon size={17} aria-hidden="true" /></a>
            <button className="menu-trigger" type="button" aria-label="Abrir menu" aria-haspopup="dialog" aria-expanded={panel === 'menu'} onClick={event => openPanel('menu', event)}><ListIcon size={24} aria-hidden="true" /></button>
          </div>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-layout">
            <div className="hero-copy">
              <h1 id="hero-title"><span>Sites e software</span> <span>feitos para o</span> <em>seu negócio.</em></h1>
              <p className="hero-summary" id="service-summary">{service?.description ?? 'Da presença digital aos processos da sua empresa, criamos tecnologia a partir do que você precisa.'}</p>
              <div className="hero-actions">
                <button className="button button-blue hero-cta" onClick={briefing} aria-haspopup="dialog">Conte seu projeto <ArrowUpRightIcon size={20} aria-hidden="true" /></button>
                <a className="link-arrow" href="#o-que-fazemos">Ver soluções <ArrowDownIcon size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hero-studio">
              <div className="studio-orbit" aria-hidden="true"><i /><i /></div>
              <HeroScene onContact={briefing} service={service} motionPreview={motionPreview} />
            </div>
          </div>
        </section>
        <ServicePicker selected={service} onSelect={setService} onContact={briefing} />
        <ClientsSection onContact={briefing} motionPreview={motionPreview} />
        <ProcessSection onContact={briefing} motionPreview={motionPreview} />
        <AboutSection onContact={contact} onSection={goToSection} motionPreview={motionPreview} />
        <FaqSection onContact={contact} />
        <ContactSection onContact={briefing} motionPreview={motionPreview} />
      </main>
      <SiteFooter onSection={goToSection} />
    </div>
    <InfoDialog panel={panel === 'briefing' ? null : panel} service={service} onNavigate={setPanel} onSection={goToSection} onClose={closePanel} />
    <BriefingDialog open={panel === 'briefing'} service={service} onClose={closePanel} />
  </div>;
}

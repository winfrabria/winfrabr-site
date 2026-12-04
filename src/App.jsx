import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, ArrowDownIcon, ListIcon, PauseIcon, PlayIcon } from './components/Icons';
import { Brand } from './components/Brand';
import { GestureShowcase } from './components/GestureShowcase';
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
  const [systemMotion, setSystemMotion] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [motionChoice, setMotionChoice] = useState(() => new URLSearchParams(location.search).get('motion') === 'full' ? true : null);
  const motion = motionChoice ?? systemMotion;
  const [panel, setPanel] = useState(null);
  const [service, setService] = useState(null);
  const [currentSection, setCurrentSection] = useState('');
  const opener = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setSystemMotion(!preference.matches);
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const scenes = [...document.querySelectorAll('#conteudo > section')];
    let frame = 0;
    function update() {
      frame = 0;
      const height = window.innerHeight;
      const readingLine = header.current.offsetHeight + Math.min(170, height * .21);
      const bounds = scenes.map(scene => scene.getBoundingClientRect());
      const end = document.documentElement.scrollHeight - height;
      let current = '';
      scenes.forEach((scene, index) => {
        const {top, bottom, height: size} = bounds[index];
        if (top <= readingLine) current = scene.id;
        if (bottom >= 0 && top <= height) {
          scene.dataset.seen = 'true';
          const travel = (height - 2 * top - size) / (height + size);
          scene.style.setProperty('--travel', motion ? travel.toFixed(3) : '0');
        }
      });
      header.current.style.setProperty('--read', end > 0 ? String(scrollY / end) : '0');
      setCurrentSection(current);
    }
    function queueUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
    return () => {
      window.removeEventListener('scroll', queueUpdate);
      window.removeEventListener('resize', queueUpdate);
      cancelAnimationFrame(frame);
    };
  }, [motion]);

  useEffect(() => {
    function openFragment() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target || !['inicio', 'conteudo', ...NAVIGATION.map(item => item.id)].includes(target.id)) return;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    if (document.readyState === 'complete') openFragment();
    else window.addEventListener('load', openFragment, { once: true });
    return () => window.removeEventListener('load', openFragment);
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

  return <div className={motion ? 'site-experience motion-preview' : 'site-experience'} data-motion={motion ? 'on' : 'off'}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div className="site-page" id="inicio" tabIndex={-1}>
      <header className="site-header" ref={header}>
        <div className="wrap masthead">
          <Brand link />
          <nav className="desktop-nav" aria-label="Navegação principal">
            {NAVIGATION.filter(item => ['o-que-fazemos', 'como-trabalhamos', 'a-winfra'].includes(item.id)).map(item =>
              <a key={item.id} href={`#${item.id}`} aria-current={currentSection === item.id ? 'location' : undefined}>{item.short}</a>)}
          </nav>
          <div className="header-actions">
            <button className="motion-switch" type="button" aria-label={motion ? 'Pausar movimento do site' : 'Ativar movimento do site'} title={motion ? 'Pausar movimento' : 'Ativar movimento'} aria-pressed={motion} onClick={() => setMotionChoice(!motion)}>
              {motion ? <PauseIcon size={16} aria-hidden="true" /> : <PlayIcon size={16} aria-hidden="true" />}
            </button>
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
            </div>
            <div className="hero-aside">
              <p className="hero-summary">Uma página para apresentar sua empresa. Um sistema para organizar a rotina. O ponto de partida é o que você precisa resolver.</p>
              <button className="ink-link hero-cta" type="button" onClick={briefing} aria-haspopup="dialog">Conte seu projeto <ArrowUpRightIcon size={21} /></button>
            </div>
            <GestureShowcase onContact={briefing} motion={motion && !panel} />
            <a className="hero-explore" href="#o-que-fazemos"><ArrowDownIcon size={19} /> Explore as soluções</a>
          </div>
        </section>
        <ClientsSection />
        <ServicePicker selected={service} onSelect={setService} onContact={briefing} />
        <ProcessSection onContact={briefing} motion={motion} />
        <AboutSection onContact={contact} onSection={goToSection} motion={motion} />
        <FaqSection onContact={contact} />
        <ContactSection onContact={briefing} motion={motion} />
      </main>
      <SiteFooter onSection={goToSection} />
    </div>
    <InfoDialog panel={panel === 'briefing' ? null : panel} service={service} onNavigate={setPanel} onSection={goToSection} onClose={closePanel} />
    <BriefingDialog open={panel === 'briefing'} service={service} onClose={closePanel} siteMotion={motion} explicitSiteMotion={motionChoice !== null} />
  </div>;
}

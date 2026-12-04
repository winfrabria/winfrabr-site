import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Brand } from '../src/components/Brand';
import { ArrowUpRightIcon, ArrowUpIcon, ListIcon, PlayIcon, PauseIcon } from '../src/components/Icons';
import { InfoDialog } from '../src/components/InfoDialog';
import { BriefingDialog } from '../src/components/BriefingDialog';
import { AboutSection } from '../src/components/AboutSection';
import { FaqSection } from '../src/components/FaqSection';
import { CONTACT, NAVIGATION } from '../src/content';
import { Capa } from './Capa';
import { Solucoes, Clientes, Processo } from './Capitulos';
import '../src/base.css';
import './estudio.css';
import './camadas.css';

function Estudio() {
  const [panel,setPanel] = useState(null);
  const [service,setService] = useState(null);
  const [preference,setPreference] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [choice,setChoice] = useState(() => new URLSearchParams(location.search).get('motion') === 'full' ? true : null);
  const motion = choice ?? preference;
  const opener = useRef(null);
  const mast = useRef(null);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setPreference(!query.matches);
    query.addEventListener('change',change);
    return () => query.removeEventListener('change',change);
  },[]);

  useEffect(() => {
    const sections = [...document.querySelectorAll('#conteudo > section[id]')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.dataset.seen = 'true';
        observer.unobserve(entry.target);
      }
    },{threshold:.05});
    sections.forEach(el => observer.observe(el));
    let frame = 0;
    function paint() {
      frame = 0;
      const line = mast.current.offsetHeight + 12;
      const chapter = sections.find(el => el.getBoundingClientRect().bottom > line) || sections.at(-1);
      mast.current.dataset.on = chapter.dataset.surface || 'paper';
      mast.current.querySelectorAll('nav a, a.st-talk').forEach(link => {
        if (link.hash.slice(1) === chapter.id) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    }
    function queue() { if (!frame) frame = requestAnimationFrame(paint); }
    paint();
    window.addEventListener('scroll',queue,{passive:true});
    window.addEventListener('resize',queue);
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({behavior:'instant'});
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll',queue); window.removeEventListener('resize',queue); };
  },[]);

  function open(id,event,requestedService) {
    opener.current = event.currentTarget;
    if (requestedService) setService(requestedService);
    setPanel(id);
  }
  function close() { setPanel(null); requestAnimationFrame(() => opener.current?.focus({preventScroll:true})); }
  function go(event) {
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    if (!target || panel !== 'menu') return;
    event.preventDefault();
    setPanel(null);
    window.history.pushState(null,'','#'+target.id);
    requestAnimationFrame(() => { target.focus({preventScroll:true}); target.scrollIntoView({behavior:'instant'}); });
  }
  const brief = (event,category) => open('briefing',event,category);
  return <div className="st-site site-experience" data-motion={motion ? 'on':'off'} id="inicio" tabIndex={-1}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div className="site-page">
      <header className="st-header" ref={mast} data-on="cover"><div className="st-width st-bar">
        <Brand link /><nav aria-label="Navegação principal"><a href="#o-que-fazemos">Soluções</a><a href="#como-trabalhamos">Processo</a><a href="#a-winfra">A WinfraBR</a></nav>
        <div className="st-bar-actions"><button className="st-move" type="button" aria-pressed={motion} aria-label={motion?'Pausar animações do site':'Ativar animações do site'} onClick={() => setChoice(!motion)}>{motion?<PauseIcon size={16}/>:<PlayIcon size={16}/>}</button>
          <a href="#contato" className="st-talk">Contato <ArrowUpRightIcon size={16}/></a>
          <button className="st-menu" type="button" aria-label="Abrir menu" aria-expanded={panel==='menu'} aria-haspopup="dialog" onClick={e=>open('menu',e)}><ListIcon size={22}/></button></div>
      </div></header>
      <main id="conteudo" tabIndex={-1}>
        <Capa motion={motion && !panel} onBrief={brief}/>
        <Solucoes onBrief={brief} />
        <Clientes />
        <Processo motion={motion && !panel}/>
        <AboutSection motion={motion && !panel}/>
        <FaqSection onContact={e=>open('contact',e)}/>
        <section id="contato" data-surface="ink" className="st-contact" tabIndex={-1} aria-labelledby="st-contact-title">
          <div className="st-width"><p className="st-label">Contato</p><div className="st-contact-content"><div>
            <h2 id="st-contact-title">Tem uma ideia?<br/><em>Vamos construir.</em></h2>
            <button className="st-light-action" type="button" aria-haspopup="dialog" onClick={brief}>Iniciar briefing <ArrowUpRightIcon size={18}/></button>
            <a className="st-phone" href={CONTACT.href}>{CONTACT.display}</a>
          </div><div className="st-idea"><img src="/assets/contact-idea.webp" alt="" width="2172" height="724" loading="lazy"/></div></div></div>
        </section>
      </main>
      <footer className="st-footer"><div className="st-width"><Brand link/><nav aria-label="Navegação do rodapé">{NAVIGATION.map(item=><a href={'#'+item.id} key={item.id}>{item.label}</a>)}</nav><a className="st-top" href="#inicio" aria-label="Voltar ao topo"><ArrowUpIcon size={19}/></a></div></footer>
    </div>
    <InfoDialog panel={panel==='briefing'?null:panel} service={service} onNavigate={setPanel} onSection={go} onClose={close}/>
    <BriefingDialog open={panel==='briefing'} service={service} onClose={close} siteMotion={motion} explicitSiteMotion={choice!==null}/>
  </div>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><Estudio/></React.StrictMode>);

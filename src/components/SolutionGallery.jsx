import { useRef, useState } from 'react';
import { SERVICES } from '../content';
import { ArrowUpRightIcon, ArrowRightIcon } from './Icons';
import { SiteDemo, SystemDemo, AppDemo, AutomationDemo } from './ServiceExamples';
import './ServicePicker.css';

const examples = [
  {title:'Uma presença digital com a sua cara.', body:'Sites institucionais, portfólios e páginas de campanha. O conteúdo e a navegação partem de quem você quer alcançar.', action:'Quero criar um site', demo:SiteDemo},
  {title:'A operação em um só lugar.', body:'Reúna pedidos, aprovações e tarefas em um sistema que acompanha a rotina da sua equipe.', action:'Quero criar um sistema', demo:SystemDemo},
  {title:'Seu serviço na palma da mão.', body:'Aplicativos para clientes ou equipes em campo, com os atalhos que cada pessoa precisa para trabalhar.', action:'Quero criar um aplicativo', demo:AppDemo},
  {title:'Menos triagem manual.', body:'Conecte ferramentas e automatize etapas repetitivas. Nesta simulação, uma solicitação é classificada e encaminhada para a equipe certa.', action:'Quero automatizar uma rotina', demo:AutomationDemo},
];

export function SolutionGallery({ selected, onSelect, onContact }) {
  const current = Math.max(0, SERVICES.findIndex(item => item.id === selected?.id));
  const tabs = useRef([]);
  function navigate(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % SERVICES.length;
    else if (event.key === 'ArrowLeft') next = (index + SERVICES.length - 1) % SERVICES.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = SERVICES.length - 1;
    else return;
    event.preventDefault();
    onSelect(SERVICES[next]);
    tabs.current[next]?.focus();
  }
  return <section className="services-section section-pad" id="o-que-fazemos" tabIndex={-1} aria-labelledby="services-title">
    <div className="wrap">
      <header className="service-intro"><div><p className="eyebrow">O que fazemos</p><h2 id="services-title" className="section-title">Do site à operação.</h2></div><p>Escolha uma solução e experimente um exemplo.</p></header>
      <div className="service-tabs" role="tablist" aria-label="Tipos de solução">
        {SERVICES.map((item,index) => <button key={item.id} id={'solution-tab-'+item.id} role="tab" type="button" ref={el => { tabs.current[index] = el; }}
          aria-controls={'solution-panel-'+item.id} aria-selected={index === current} tabIndex={index === current ? 0 : -1}
          onClick={() => onSelect(item)} onKeyDown={event => navigate(event,index)}>{item.title}<ArrowRightIcon size={17} /></button>)}
      </div>
      {SERVICES.map((service,index) => {
        const example = examples[index], Demo = example.demo;
        return <div key={service.id} id={'solution-panel-'+service.id} role="tabpanel" aria-labelledby={'solution-tab-'+service.id} hidden={current !== index}>
          {current === index && <div className="solution-spread"><div className={'solution-art solution-'+service.id}><Demo /></div>
            <div className="solution-copy"><span className="demo-caption">Demonstração interativa</span><h3>{example.title}</h3><p>{example.body}</p>
              <button type="button" className="ink-link" onClick={event => { onSelect(service); onContact(event); }} aria-haspopup="dialog">{example.action}<ArrowUpRightIcon size={18} /></button>
            </div></div>}
        </div>;
      })}
    </div>
  </section>;
}

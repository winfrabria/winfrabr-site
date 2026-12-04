import { useRef, useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '../src/components/Icons';
import { CLIENTS, SERVICES, PROCESS } from '../src/content';
import { SiteDemo, SystemDemo, AppDemo, AutomationDemo } from '../src/components/ServiceExamples';
import { ConstructionMarker } from '../src/components/ConstructionMarker';

const layers = [
  ['Interface', 'Onde a equipe acompanha as tarefas.'],
  ['Regras', 'O que muda quando uma tarefa é concluída.'],
  ['Dados', 'Onde o sistema guarda o estado de cada tarefa.'],
];

function SistemaAberto() {
  const [inside,setInside] = useState(false);
  return <div className="st-inside">
    <div className="st-work-face" hidden={inside}><SystemDemo /></div>
    <div className="st-exploded" hidden={!inside} id="camadas-do-sistema">
      <div className="st-slabs" aria-hidden="true">
        <i className="st-slab st-data"><b/><b/><b/></i>
        <i className="st-slab st-logic"><b/><b/><b/></i>
        <i className="st-slab st-ui"><b/><b/><b/></i>
      </div>
      <ol aria-label="Camadas do sistema">{layers.map(([name,description])=><li key={name}><strong>{name}</strong><span>{description}</span></li>)}</ol>
    </div>
    <button type="button" className="st-inside-toggle" aria-controls="camadas-do-sistema" aria-expanded={inside} onClick={()=>setInside(!inside)}>
      {inside?'Voltar às tarefas':'Ver camadas do sistema'} <ArrowRightIcon size={15}/>
    </button>
  </div>;
}

const exhibits=[
  {name:'Sites', title:'Uma vitrine para a sua marca.', body:'Navegue pela apresentação de um estúdio de arquitetura e abra o projeto em destaque.', action:'Quero um site', Demo:SiteDemo},
  {name:'Sistemas', title:'O trabalho da equipe, à vista.', body:'Filtre as pendências, conclua uma tarefa ou abra as camadas para ver como o sistema se organiza.', action:'Quero um sistema', Demo:SistemaAberto},
  {name:'Aplicativos', title:'A rotina cabe no bolso.', body:'Mude o dia na agenda e veja como uma equipe em campo pode organizar as visitas pelo celular.', action:'Quero um aplicativo', Demo:AppDemo},
  {name:'IA e automações', title:'Um pedido encontra o seu destino.', body:'Escolha uma mensagem e acompanhe a classificação e o encaminhamento nesta simulação local.', action:'Quero automatizar', Demo:AutomationDemo},
];
function moveIndex(event,i,count){
  if(event.key==='Home') return 0;
  if(event.key==='End') return count-1;
  if(['ArrowRight','ArrowDown'].includes(event.key)) return (i+1)%count;
  if(['ArrowLeft','ArrowUp'].includes(event.key)) return (i+count-1)%count;
  return null;
}
export function Solucoes({onBrief}){
  const [active,setActive]=useState(0);
  const keys=useRef([]);
  const exhibit=exhibits[active];
  const Demo=exhibit.Demo;
  function keyboard(event,i){
    const next=moveIndex(event,i,exhibits.length);
    if(next===null)return;
    event.preventDefault(); setActive(next); keys.current[next]?.focus();
  }
  return <section className="st-sol" id="o-que-fazemos" tabIndex={-1} aria-labelledby="st-sol-title">
    <div className="st-width">
      <header className="st-intro"><div><p className="st-label">O que fazemos</p><h2 id="st-sol-title">Feito para <em>funcionar.</em></h2></div>
        <p>Quatro formas de transformar uma necessidade em uma ferramenta. Escolha uma para experimentar.</p></header>
      <div className="st-showcase" data-active={SERVICES[active].id}>
        <div className="st-sol-menu" role="tablist" aria-label="Selecione uma solução">
          {exhibits.map((item,i)=><button key={item.name} id={'st-tab-'+i} role="tab" type="button" tabIndex={active===i?0:-1} aria-selected={active===i} aria-controls={'st-panel-'+i}
            ref={el=>{keys.current[i]=el;}} onKeyDown={e=>keyboard(e,i)} onClick={()=>setActive(i)}>{item.name}<ArrowRightIcon size={19}/></button>)}
        </div>
        {exhibits.map((item,i)=><div key={item.name} className="st-product-panel" role="tabpanel" aria-labelledby={'st-tab-'+i} id={'st-panel-'+i} hidden={active!==i}>
          {active===i && <><div className={'st-product-stage st-product-'+SERVICES[i].id}><div className="st-demo-frame"><Demo/></div></div>
          <div className="st-product-copy"><span className="st-caption">Demonstração interativa</span><h3>{exhibit.title}</h3><p>{exhibit.body}</p>
            <button type="button" className="st-line-link" aria-haspopup="dialog" onClick={e=>onBrief(e,SERVICES[i])}>{exhibit.action}<ArrowUpRightIcon size={17}/></button></div></>}
        </div>)}
      </div>
    </div>
  </section>;
}

export function Clientes(){
  const [active,setActive]=useState(0);
  const count=CLIENTS.length;
  const start=useRef(null);
  const dragged=useRef(false);
  function turn(delta){setActive(current=>(current+count+delta)%count);}
  function dragEnd(event){
    if(start.current===null)return;
    const distance=event.clientX-start.current; start.current=null;
    if(Math.abs(distance)>38){dragged.current=true;turn(distance<0?1:-1);}
  }
  return <section id="clientes" className="st-clients" data-surface="ink" aria-labelledby="st-clients-title" tabIndex={-1}>
    <div className="st-width st-clients-inner"><div className="st-client-copy"><p className="st-label">Clientes</p><h2 id="st-clients-title">Quem já <em>confiou</em><br/>na WinfraBR.</h2>
      <div className="st-client-controls"><button type="button" aria-label="Cliente anterior" onClick={()=>turn(-1)}><ArrowLeftIcon size={19}/></button><button type="button" aria-label="Próximo cliente" onClick={()=>turn(1)}><ArrowRightIcon size={19}/></button>
      <span aria-live="polite" aria-atomic="true">{CLIENTS[active].name}</span></div></div>
      <div className="st-arc" role="group" aria-label="Marcas de clientes" onPointerDown={e=>{start.current=e.clientX; dragged.current=false;}} onPointerUp={dragEnd} onPointerCancel={()=>{start.current=null;}}>
        {CLIENTS.map((client,i)=>{
          const angle=((i-active+count+1)%count)-1;
          return <button key={client.id} className="st-arc-card" data-offset={angle} type="button" aria-pressed={active===i}
            aria-label={client.name} tabIndex={active===i?0:-1} onClick={e=>{if(e.detail===0||!dragged.current)setActive(i); dragged.current=false;}}
            onKeyDown={e=>{const next=moveIndex(e,i,count);if(next!==null){e.preventDefault();setActive(next);e.currentTarget.parentElement.children[next].focus({preventScroll:true});}}}>
            <img src={client.logo} alt="" width={client.width} height={client.height} loading="lazy" draggable="false" className={'st-logo-'+client.id}/></button>;
        })}
      </div></div>
  </section>;
}

export function Processo({motion}){
  const [stage,setStage]=useState(0);
  const item=PROCESS[stage];
  const keys=useRef([]);
  return <section id="como-trabalhamos" className="st-process" tabIndex={-1} aria-labelledby="st-process-title">
    <div className="st-width"><header className="st-intro"><div><p className="st-label">Como trabalhamos</p>
      <h2 id="st-process-title">Clareza em <em>cada etapa.</em></h2></div></header>
      <div className="st-process-scene">
        <div className="st-stage-text" aria-live="polite" aria-atomic="true"><div key={item.id}><div className="st-big-index" aria-hidden="true">0{stage+1}</div>
          <h3>{item.title}</h3><p>{item.detail}</p><small>O que você recebe</small><strong>{item.outcome}</strong></div></div>
        <div className="st-ramp"><div className="st-blue-route" style={{'--pivot':[17,37,58,78][stage]+'%'}}>
          <img src="/assets/process-stairs.webp" alt="Quatro degraus conectados do planejamento à evolução." width="1774" height="887" loading="lazy"/>
          <ConstructionMarker stage={stage} onStage={setStage} motion={motion}/></div></div>
      </div>
      <div className="st-stage-nav" role="group" aria-label="Etapas do projeto">{PROCESS.map((step,i)=><button key={step.id} type="button" ref={el=>{keys.current[i]=el;}} onClick={()=>setStage(i)} aria-pressed={i===stage}
        onKeyDown={e=>{const n=moveIndex(e,i,PROCESS.length);if(n!==null){e.preventDefault();setStage(n);keys.current[n].focus();}}}><small>0{i+1}</small>{step.title}</button>)}</div>
    </div>
  </section>;
}

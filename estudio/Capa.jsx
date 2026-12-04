import { useEffect, useRef, useState } from 'react';
import { ArrowDownIcon, ArrowUpRightIcon } from '../src/components/Icons';
import objeto from './assets/objeto.webp';
import objetoMobile from './assets/objeto-mobile.webp';
import traco from './assets/traco.webp';
import tracoMobile from './assets/traco-mobile.webp';

function HeroImage({ drawing }) {
  return <picture className={drawing ? 'st-drawing' : 'st-finish'}>
    <source media="(max-width:670px), (max-width:1000px) and (max-aspect-ratio:1/1)" srcSet={drawing ? tracoMobile : objetoMobile} />
    <img src={drawing ? traco : objeto} fetchPriority={drawing ? 'auto' : 'high'} width="1632" height="918" alt="" draggable="false"/>
  </picture>;
}

export function Capa({ motion,onBrief }) {
  const section=useRef(null);
  const [manual,setManual]=useState(null);
  const [view,setView]=useState('product');
  useEffect(()=>{
    const el=section.current;
    let frame=0;
    const lastScroll=window.scrollY;
    let visible=true;
    let pointerX=0, pointerY=0;
    function paint(){
      frame=0;
      if (!visible || document.hidden) return;
      const box=el.getBoundingClientRect();
      const height=el.firstElementChild.getBoundingClientRect().height;
      const progress=Math.max(0,Math.min(1,-box.top/Math.max(1,box.height-height)));
      const start=.12, end=.85;
      const phase=Math.max(0,Math.min(1,(progress-start)/(end-start)));
      const eased=phase*phase*(3-2*phase);
      const amount=manual===null ? (motion ? 1-eased : 1) : manual;
      el.style.setProperty('--reveal',(amount*100).toFixed(2)+'%');
      el.style.setProperty('--phase',progress.toFixed(3));
      el.style.setProperty('--pan-x',pointerX.toFixed(1)+'px');
      el.style.setProperty('--pan-y',pointerY.toFixed(1)+'px');
      setView(amount > .52 ? 'product':'sketch');
    }
    function queue(){ if (!frame) frame=requestAnimationFrame(paint); }
    function scroll(){
      if (manual!==null && motion && Math.abs(window.scrollY-lastScroll)>12) setManual(null);
      if (visible) queue();
    }
    function pointer(event){
      if (!motion || event.pointerType!=='mouse' || event.target.closest('a,button')) return;
      const box=el.firstElementChild.getBoundingClientRect();
      pointerX=((event.clientX-box.left)/box.width-.5)*10;
      pointerY=((event.clientY-box.top)/box.height-.5)*6;
      queue();
    }
    function reset(){pointerX=pointerY=0;queue();}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; if(visible)queue();});
    observer.observe(el);
    paint();
    window.addEventListener('scroll',scroll,{passive:true});
    window.addEventListener('resize',queue);
    document.addEventListener('visibilitychange',queue);
    el.addEventListener('pointermove',pointer,{passive:true});
    el.addEventListener('pointerleave',reset);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',queue);document.removeEventListener('visibilitychange',queue);el.removeEventListener('pointermove',pointer);el.removeEventListener('pointerleave',reset);};
  },[motion,manual]);
  return <section className="st-cover" ref={section} id="abertura" data-surface="cover" tabIndex={-1} aria-labelledby="st-title" data-view={view} data-manual={manual!==null}>
    <div className="st-cover-pin">
      <div className="st-cover-art" aria-hidden="true"><HeroImage drawing/><HeroImage drawing={false}/></div>
      <div className="st-cover-frame st-width">
        <div className="st-cover-heading"><p className="st-cover-label">Design e desenvolvimento</p>
          <h1 id="st-title"><span>Sua ideia,</span> <em>em uso.</em></h1>
          <p className="st-pitch">Sites, sistemas e aplicativos sob medida para quem faz o seu negócio funcionar.</p>
          <button type="button" className="st-light-action" onClick={onBrief} aria-haspopup="dialog">Conte seu projeto <ArrowUpRightIcon size={17}/></button>
        </div>
        <div className="st-cover-foot"><a href="#o-que-fazemos"><ArrowDownIcon size={18}/> Explorar soluções</a>
          <div className="st-lenses" role="group" aria-label="Visual da interface">{[['sketch','Desenho',0],['product','Produto',1]].map(([key,label,amount])=><button type="button" key={key} aria-pressed={view===key} onClick={()=>setManual(amount)}>{label}</button>)}</div>
        </div>
      </div>
    </div>
  </section>;
}

import { useRef, useState } from 'react';
import { ArrowUpRightIcon as ArrowUpRight } from './Icons';
import { PROCESS } from '../content';
import { ConstructionMarker } from './ConstructionMarker';
import './ProcessSection.css';

const stages = PROCESS.map(step => ({ name: step.title, result: step.outcome, detail: step.detail }));
const nextStage = index => (index + 1) % stages.length;
function stageFromKey(key, index) {
  if (key === 'ArrowRight' || key === 'ArrowDown') return nextStage(index);
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (index + stages.length - 1) % stages.length;
  if (key === 'Home') return 0;
  if (key === 'End') return stages.length - 1;
  return null;
}

export function ProcessSection({ motion = true }) {
  const [stage, onStage] = useState(0);
  const buttons = useRef([]);
  function navigate(event,index) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = stageFromKey(event.key,index);
    if (target === null) return;
    event.preventDefault();
    onStage(target);
    buttons.current[target]?.focus();
  }
  return <section className="process-section section-pad" id="como-trabalhamos" aria-labelledby="process-title" tabIndex={-1}>
    <div className="wrap">
      <header className="process-heading"><p className="eyebrow">Como trabalhamos</p>
        <h2 className="section-title" id="process-title">Clareza em cada etapa.</h2></header>
      <div className="process-spread">
        <div className="construction-image">
          <img src="/assets/process-stairs.webp" width="1774" height="887" alt="Quatro degraus ligam a conversa inicial à evolução do produto." loading="lazy" decoding="async" />
          <ConstructionMarker stage={stage} onStage={onStage} motion={motion} />
        </div>
        <div className="process-result" id="process-construction-detail" aria-live="polite" aria-atomic="true">
          <div key={stage}><span className="stage-label">Etapa 0{stage + 1} de 04</span>
            <h3>{stages[stage].name}</h3><p>{stages[stage].detail}</p>
            <div className="process-delivery"><small>O que você recebe</small><strong>{stages[stage].result}</strong></div>
          </div>
        </div>
      </div>
      <div className="construction-stages" role="group" aria-label="Etapas do projeto">
        {stages.map((step,index) => <button key={step.name} type="button" className="construction-stage" aria-pressed={index === stage} aria-controls="process-construction-detail"
          ref={el => { buttons.current[index] = el; }} onClick={() => onStage(index)} onKeyDown={event => navigate(event,index)}>
          <small>0{index + 1}</small><span>{step.name}</span><ArrowUpRight size={18} />
        </button>)}
      </div>
    </div>
  </section>;
}

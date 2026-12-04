import { useState } from 'react';
import { ArrowUpRightIcon, ArrowRightIcon, ArrowLeftIcon, CheckIcon } from './Icons';
import './ServiceExamples.css';

export function SiteDemo() {
  const [detail, setDetail] = useState(false);
  return <div className="patio-demo" data-detail={detail}>
    <img alt="Pátio de concreto com luz natural, uma árvore e uma cadeira azul." width="1040" height="693" loading="lazy" decoding="async"
      src="/assets/patio-1040.webp" srcSet="/assets/patio-540.webp 540w, /assets/patio-1040.webp 1040w" sizes="(max-width: 820px) 91vw, 62vw" />
    <div className="patio-mast"><b>Pátio<span>.</span></b><span>Estúdio de arquitetura</span></div>
    {detail ? <div className="patio-detail" id="patio-project"><span>Projeto residencial</span><h4>Casa Pátio</h4><p>Uma casa desenhada em torno da árvore. O concreto enquadra o jardim e deixa a luz atravessar os espaços.</p>
      <button type="button" onClick={() => setDetail(false)}><ArrowLeftIcon size={16} /> Voltar à capa</button></div> :
      <div className="patio-cover" id="patio-project"><div><span>Projeto em destaque</span><h4>Casa Pátio</h4></div>
        <button type="button" onClick={() => setDetail(true)}>Ver projeto <ArrowUpRightIcon size={17} /></button></div>}
  </div>;
}

const tasks = ['Revisar proposta', 'Conferir materiais', 'Preparar entrega'];
export function SystemDemo() {
  const [done, setDone] = useState([false, true, false]);
  const [filter, setFilter] = useState('Todas');
  const visible = tasks.map((name,index) => ({name,index})).filter(({index}) => filter === 'Todas' || !done[index]);
  return <div className="work-demo"><div className="work-mast"><b>Mesa<span>.</span></b><small>Operações</small></div>
    <div className="work-body"><header><h4>Tarefas da equipe</h4><span aria-live="polite">{done.filter(Boolean).length} de {tasks.length} concluídas</span></header>
      <div className="demo-segments" aria-label="Filtrar tarefas" role="group">{['Todas','Pendentes'].map(label => <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}</div>
      <ul className="work-tasks">{visible.length ? visible.map(({name,index}) => <li key={name}><label><input type="checkbox" checked={done[index]} onChange={() => setDone(state => state.map((value,i) => i === index ? !value : value))} />
        <span className="task-box"><CheckIcon size={15} /></span><span>{name}</span></label></li>) : <li className="demo-empty">Todas as tarefas foram concluídas.</li>}</ul>
    </div></div>;
}

const schedule = [
  {day:'Seg',date:15, visits:['09h00 · Visita técnica','14h30 · Revisão do projeto']},
  {day:'Ter',date:16, visits:['10h00 · Medição do espaço']},
  {day:'Qua',date:17, visits:['08h30 · Vistoria','15h00 · Entrega técnica']},
];
export function AppDemo() {
  const [day,setDay] = useState(0);
  return <div className="app-demo"><div className="app-paper" aria-hidden="true" />
    <div className="app-device"><div className="phone-ear" aria-hidden="true" /><header><b>Rota<span>.</span></b><small>Agenda de campo</small></header><h4>Minha semana</h4>
      <div className="app-days" role="group" aria-label="Escolha o dia">{schedule.map((item,i) => <button type="button" key={item.date} aria-pressed={day === i} onClick={() => setDay(i)}>
        <small>{item.day}</small><strong>{item.date}</strong></button>)}</div>
      <ul className="app-visits" aria-live="polite">{schedule[day].visits.map(visit => <li key={visit}>{visit}</li>)}</ul>
    </div></div>;
}

const cases = [
  {label:'Segunda via', message:'Preciso da segunda via da minha fatura.', topic:'Cobrança', team:'Financeiro'},
  {label:'Acesso', message:'Troquei de celular e perdi o acesso à conta.', topic:'Acesso à conta', team:'Suporte'},
];
export function AutomationDemo() {
  const [example,setExample] = useState(0);
  const [step,setStep] = useState(0);
  const item = cases[example];
  return <div className="flow-demo"><div className="work-mast"><b>Fluxo<span>.</span></b><small>Triagem simulada</small></div>
    <div className="flow-body"><div className="demo-segments" role="group" aria-label="Mensagem de exemplo">{cases.map((choice,i) => <button type="button" key={choice.label} aria-pressed={example === i}
      onClick={() => { setExample(i); setStep(0); }}>{choice.label}</button>)}</div>
      <blockquote>“{item.message}”</blockquote>
      <ol className="flow-steps" aria-live="polite">{['Recebida', step >= 1 ? item.topic : 'Classificar', step >= 2 ? item.team : 'Encaminhar'].map((label,i) => <li key={i} data-done={i <= step}>
        <i aria-hidden="true">{i <= step ? <CheckIcon size={12} /> : i + 1}</i>{label}</li>)}</ol>
      <button className="demo-next" type="button" onClick={() => setStep((step + 1) % 3)}>{['Classificar mensagem','Encaminhar à equipe','Reiniciar simulação'][step]} <ArrowRightIcon size={15} /></button>
    </div></div>;
}

import { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, ArrowLeftIcon, CheckIcon, XIcon, CopyIcon, PauseIcon, PlayIcon, CodeBlockIcon, DeviceMobileIcon, CpuIcon, StackIcon, CompassIcon, PencilSimpleIcon } from './Icons';
import { BRIEFING_NEEDS, BRIEFING_STEPS, validateBriefingStep } from '../briefing';
import { CONTACT } from '../content';
import { Brand } from './Brand';
import './BriefingDialog.css';

const needIcons = { systems: CodeBlockIcon, apps: DeviceMobileIcon, ai: CpuIcon, improve: StackIcon, unsure: CompassIcon };
const needLines = { systems: ['Sistema', 'sob medida'], ai: ['IA, integração', 'ou automação'], improve: ['Melhorar uma', 'solução', 'existente'], unsure: ['Ainda', 'não sei'] };

export function BriefingDialog({ open, service, onClose, siteMotion, motionPreview = false, explicitSiteMotion = false }) {
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const startedRef = useRef(false);
  const pagePosition = useRef(null);
  const backdropPress = useRef(false);
  const [draft, setDraft] = useState({ need: '', context: '', name: '', email: '' });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [interacted, setInteracted] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');
  const [furthest, setFurthest] = useState(0);
  const [localMotion, setLocalMotion] = useState(null);
  const [systemMotion, setSystemMotion] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [direction, setDirection] = useState(1);
  const previewMotion = !explicitSiteMotion && new URLSearchParams(window.location.search).get('movimento') === 'on';
  const motion = localMotion ?? (previewMotion || motionPreview || (siteMotion ?? systemMotion));
  const reviewList = useRef(null);
  const current = BRIEFING_STEPS[step];
  const needLabel = BRIEFING_NEEDS.find(need => need.id === draft.need)?.label;
  const review = step === 3;
  const reviewFields = [['Necessidade', needLabel], ['Contexto', draft.context.trim()], ['Nome', draft.name.trim()], ['E-mail', draft.email.trim()]];

  useEffect(() => {
    if (siteMotion !== undefined) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setSystemMotion(!preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, [siteMotion]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open) {
      if (dialog.open) {
        dialog.close();
        if (pagePosition.current) window.scrollTo(pagePosition.current);
      }
      return;
    }
    // Seed only the first visit; reopening must never overwrite a draft.
    if (!startedRef.current) {
      if (BRIEFING_NEEDS.some(need => need.id === service?.id)) {
        setDraft(value => ({ ...value, need: service.id }));
      }
      startedRef.current = true;
    }
    pagePosition.current = { top: window.scrollY, left: window.scrollX, behavior: 'instant' };
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo(pagePosition.current);
    return () => {
      document.body.style.overflow = previous;
      if (pagePosition.current) window.scrollTo(pagePosition.current);
    };
  }, [open, service]);

  useEffect(() => {
    if (!open) return;
    dialogRef.current.scrollTop = 0;
    titleRef.current?.focus({ preventScroll: true });
  }, [open, step]);

  function update(field, value) {
    setDraft(previous => ({ ...previous, [field]: value }));
    setErrors(previous => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  function goToStep(next) {
    setDirection(next < step ? -1 : 1);
    if (next > step) {
      for (let index = 0; index < next; index++) {
        const nextErrors = validateBriefingStep(index, draft);
        const firstError = Object.keys(nextErrors)[0];
        if (firstError) {
          setStep(index);
          setErrors(nextErrors);
          focusError(firstError);
          return;
        }
      }
    }
    setErrors({});
    setCopyMessage('');
    setInteracted(false);
    setStep(next);
    setFurthest(value => Math.max(value, next));
  }

  function focusError(field) {
    requestAnimationFrame(() => {
      const target = dialogRef.current.querySelector(field === 'need' ? 'input[type="radio"]' : `#briefing-${field}`);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
  }

  async function copyReview() {
    const summary = reviewFields.map(([label, value]) => label + '\n' + value).join('\n\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopyMessage('Resumo copiado.');
    } catch {
      if (!reviewList.current) return;
      const range = document.createRange();
      range.selectNodeContents(reviewList.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setCopyMessage('Resumo selecionado. Use o comando de copiar do seu dispositivo.');
    }
  }

  function nextStep(event) {
    // This preview has no submission destination, storage or network operation.
    event.preventDefault();
    if (review) return;
    const nextErrors = validateBriefingStep(step, draft);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      setInteracted(true);
      focusError(firstError);
      return;
    }
    goToStep(step + 1);
  }

  function containFocus(event) {
    if (event.key !== 'Tab') return;
    const candidates = [...event.currentTarget.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]')]
      .filter(element => element.getClientRects().length > 0 && element.tabIndex >= 0);
    const controls = candidates.filter(element => {
      if (element.type !== 'radio') return true;
      const group = candidates.filter(input => input.type === 'radio' && input.name === element.name);
      return element === (group.find(input => input.checked) ?? group[0]);
    });
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first?.focus();
    }
  }

  function outside(event) {
    if (event.target !== event.currentTarget) return false;
    const rect = event.currentTarget.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  }

  return <dialog className="briefing-dialog" ref={dialogRef} aria-labelledby="briefing-title" data-motion={motion ? 'on' : 'off'}
    aria-describedby="briefing-preview-note" onKeyDown={containFocus}
    onCancel={event => { event.preventDefault(); onClose(); }}
    onPointerDown={event => { backdropPress.current = outside(event); }}
    onClick={event => { if (backdropPress.current && outside(event)) onClose(); backdropPress.current = false; }}>
    {open && <div className="briefing-canvas" data-step={step} style={{ '--page-direction': direction }}>
      <header className="briefing-header">
        <div className="briefing-brand"><Brand /><span>Briefing</span></div>
        <nav aria-label="Etapas do briefing"><ol className="briefing-steps">
          {BRIEFING_STEPS.slice(0, furthest === 3 ? 4 : 3).map((item, index) => <li key={item.label}>
            <button type="button" aria-current={step === index ? 'step' : undefined} disabled={index > furthest}
              onClick={() => goToStep(index)}>{index === 3 ? 'Prévia' : item.label}</button>
          </li>)}
        </ol></nav>
        <div className="briefing-header-actions">
          <button type="button" className="briefing-motion" aria-pressed={motion} aria-label={motion ? 'Pausar animações' : 'Ativar animações'}
            onClick={() => setLocalMotion(!motion)}>
            {motion ? <PauseIcon size={15} aria-hidden="true" /> : <PlayIcon size={15} aria-hidden="true" />}<span>{motion ? 'Animações' : 'Ativar animações'}</span>
          </button>
          <button className="briefing-close" type="button" onClick={onClose} aria-label="Fechar briefing">Fechar <XIcon size={22} aria-hidden="true" /></button>
        </div>
      </header>
    <div className="briefing-shell">
      <form className="briefing-form" onSubmit={nextStep} noValidate autoComplete="off">
        <div className="briefing-stage" key={step} data-step={step} data-interacted={interacted}
          onPointerDown={() => setInteracted(true)}
          onFocusCapture={event => { if (event.target.matches('input, textarea, button')) setInteracted(true); }}>
          <div className="briefing-introduction">
            {step > 0 && <p className="briefing-kicker">{review ? 'Seu projeto, em resumo' : `Etapa ${step + 1} de 3`}</p>}
            <h2 id="briefing-title" ref={titleRef} tabIndex={-1}>{current.title}</h2>
            <p className="briefing-description">{current.description}</p>
            {(step === 1 || step === 2) && <div className="briefing-recap">
              <p className="briefing-recap-label">Necessidade</p><p>{needLabel}</p>
              {step === 2 && <p className="briefing-recap-context">{draft.context.trim()}</p>}
            </div>}
          </div>
          <div className="briefing-fields">
            {step === 0 && <fieldset className="briefing-needs" aria-describedby={errors.need ? 'briefing-need-error' : undefined}>
              <legend className="briefing-sr-only">Necessidade do projeto</legend>
              <img className="briefing-tray briefing-tray-back" src="/assets/briefing/tray.webp" alt="" draggable="false" />
              {BRIEFING_NEEDS.map((need, index) => {
                const Icon = needIcons[need.id];
                const selected = draft.need === need.id;
                return <label key={need.id} className="briefing-choice" data-selected={selected} data-need={need.id} style={{ '--choice-order': index }}>
                <input type="radio" name="briefing-need" value={need.id} required checked={draft.need === need.id}
                  aria-invalid={!!errors.need} aria-describedby={errors.need ? 'briefing-need-error' : undefined}
                  onChange={() => update('need', need.id)} />
                <img className="briefing-card-art" src={'/assets/briefing/' + (selected ? 'file-card-selected.webp' : 'file-card.webp')} alt="" draggable="false" />
                <span className="briefing-choice-body">
                  <span className="briefing-choice-label">{(needLines[need.id] || [need.label]).map((line, lineIndex) => <span key={line}>{lineIndex > 0 ? ' ' : ''}{line}</span>)}</span>
                  <span className="briefing-choice-state" aria-hidden="true">{selected && <CheckIcon weight="bold" />}</span>
                  {Icon ? <Icon className="briefing-choice-icon" weight="thin" aria-hidden="true" /> : <img className="briefing-choice-icon briefing-site-thumbnail" src="/assets/briefing/site-thumbnail.webp" alt="" draggable="false" />}
                </span>
              </label>; })}
              <img className="briefing-tray briefing-tray-front" src="/assets/briefing/tray.webp" alt="" draggable="false" />
              {errors.need && <p className="briefing-error" id="briefing-need-error" role="alert">{errors.need}</p>}
            </fieldset>}
            {step === 1 && <div className="briefing-field">
              <label htmlFor="briefing-context">Contexto do projeto</label>
              <div className="briefing-input-frame">
                <textarea id="briefing-context" name="context" rows={7} maxLength={2000} required
                  value={draft.context} onChange={event => update('context', event.target.value)}
                  aria-invalid={!!errors.context} aria-describedby={`briefing-context-hint${errors.context ? ' briefing-context-error' : ''}`}
                  placeholder="O que você quer criar ou melhorar? Quem vai usar?" />
              </div>
              <div className="briefing-field-help"><p id="briefing-context-hint">Pode começar com poucas frases.</p><span>{draft.context.length} / 2.000</span></div>
              {errors.context && <p className="briefing-error" id="briefing-context-error" role="alert">{errors.context}</p>}
            </div>}
            {step === 2 && <div className="briefing-contact-fields">
              <div className="briefing-field">
                <label htmlFor="briefing-name">Seu nome</label>
                <div className="briefing-input-frame">
                  <input id="briefing-name" name="name" type="text" autoComplete="off" maxLength={120} required
                    value={draft.name} onChange={event => update('name', event.target.value)}
                    aria-invalid={!!errors.name} aria-describedby={errors.name ? 'briefing-name-error' : undefined} />
                </div>
                {errors.name && <p className="briefing-error" id="briefing-name-error" role="alert">{errors.name}</p>}
              </div>
              <div className="briefing-field">
                <label htmlFor="briefing-email">E-mail</label>
                <div className="briefing-input-frame">
                  <input id="briefing-email" name="email" type="email" inputMode="email" autoComplete="off" autoCapitalize="none" spellCheck={false}
                    maxLength={254} required value={draft.email} onChange={event => update('email', event.target.value)}
                    aria-invalid={!!errors.email} aria-describedby={errors.email ? 'briefing-email-error' : undefined} />
                </div>
                {errors.email && <p className="briefing-error" id="briefing-email-error" role="alert">{errors.email}</p>}
              </div>
            </div>}
            {review && <div className="briefing-review">
              <dl ref={reviewList}>
                {reviewFields.map(([label, value]) =>
                  <div className="briefing-review-row" key={label}><dt>{label}<button type="button" aria-label={'Editar ' + label.toLowerCase()}
                    onClick={() => goToStep(label === 'Necessidade' ? 0 : label === 'Contexto' ? 1 : 2)}><PencilSimpleIcon size={15} aria-hidden="true" />Editar</button></dt><dd>{value}</dd></div>)}
              </dl>
              <div className="review-tools">
                <button type="button" onClick={copyReview}><CopyIcon size={17} aria-hidden="true" />Copiar resumo</button>
                <a href={CONTACT.href}>Ligar para a WinfraBR</a>
              </div>
              <p className="review-status" role="status">{copyMessage}</p>
            </div>}
          </div>
        </div>
        <footer className="briefing-actions">
          <button className="briefing-back" type="button" onClick={() => step === 0 ? onClose() : goToStep(review ? 0 : step - 1)}>
            <ArrowLeftIcon size={20} aria-hidden="true" />{step === 0 ? 'Voltar ao site' : review ? 'Editar briefing' : 'Voltar'}
          </button>
          <p id="briefing-preview-note">Prévia local. Nenhum dado será enviado.</p>
          {review ? <button id="briefing-finish" className="briefing-next" type="button" onClick={onClose}>Fechar prévia <XIcon size={20} aria-hidden="true" /></button>
            : <button id="briefing-next" className="briefing-next" type="submit">{step === 2 ? 'Revisar briefing' : 'Continuar'}<ArrowRightIcon size={21} aria-hidden="true" /></button>}
        </footer>
      </form>
    </div>
    </div>}
  </dialog>;
}

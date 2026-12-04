import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, ArrowRightIcon, XIcon, CopyIcon, CheckIcon, PhoneIcon } from './Icons';
import { Brand } from './Brand';
import { CONTACT, NAVIGATION } from '../content';

function ContactContent({ service }) {
  const [copyState, setCopyState] = useState('idle');
  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(CONTACT.display);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
  }
  return <>
    <p className="dialog-intro">{service ? `Vamos conversar sobre ${service.contactLabel}. Conte o que você precisa.` : 'Conte sua ideia. A gente ajuda a entender o próximo passo.'}</p>
    <p className="contact-caption">Fale com a WinfraBR</p>
    <a className="phone-number" href={CONTACT.href}>{CONTACT.display}</a>
    <div className="contact-actions">
      <a className="solid-action" href={CONTACT.href}><PhoneIcon size={22} aria-hidden="true" /> Ligar agora</a>
      <button className="outline-action" onClick={copyNumber}>
        {copyState === 'copied' ? <CheckIcon size={22} aria-hidden="true" /> : <CopyIcon size={22} aria-hidden="true" />}
        {copyState === 'copied' ? 'Número copiado' : 'Copiar número'}
      </button>
    </div>
    <p className="copy-status" role="status">{copyState === 'copied' ? 'Pronto. O telefone está na sua área de transferência.' : copyState === 'error' ? 'Não foi possível copiar. Você pode selecionar o número acima.' : ''}</p>
    <p className="contact-note">Sites, sistemas, aplicativos e IA.<br />Da primeira conversa à evolução do produto.</p>
  </>;
}

export function InfoDialog({ panel, service, onNavigate, onSection, onClose }) {
  const dialogRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!panel) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    // A menu can be scrolled to its last action before switching to contact.
    // Each panel starts at its heading instead of inheriting that scroll offset.
    dialog.scrollTop = 0;
    headingRef.current?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [panel]);

  const titles = { menu: 'Explore a WinfraBR', contact: 'Vamos conversar.' };

  return <dialog className={`info-dialog ${panel === 'menu' ? 'menu-dialog' : ''}`} ref={dialogRef}
    aria-labelledby="dialog-title"
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    onKeyDown={(event) => {
      if (event.key !== 'Tab') return;
      const controls = [...event.currentTarget.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]')]
        .filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      const active = document.activeElement;
      if (active === headingRef.current || (event.shiftKey && active === first) || (!event.shiftKey && active === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }}
    onClick={(event) => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
    }}>
    <div className="dialog-header"><Brand /><button className="close-button" onClick={onClose} aria-label="Fechar painel">Fechar <XIcon size={23} aria-hidden="true" /></button></div>
    {panel && <div className="dialog-content" key={panel}>
      <p className="eyebrow">{panel === 'contact' ? 'Contato' : 'Menu'}</p>
      <h2 className="dialog-title" id="dialog-title" tabIndex={-1} ref={headingRef}>{titles[panel]}</h2>
      {panel === 'menu' ? <nav aria-label="Navegação mobile" className="mobile-links">
        {NAVIGATION.map(item => <a key={item.id} href={`#${item.id}`} onClick={onSection}><span>{item.label}</span><ArrowRightIcon size={20} aria-hidden="true" /></a>)}
        <button className="text-link menu-contact" onClick={() => onNavigate('contact')}>Vamos conversar <ArrowUpRightIcon size={25} aria-hidden="true" /></button>
      </nav> : <ContactContent service={service} />}
    </div>}
  </dialog>;
}

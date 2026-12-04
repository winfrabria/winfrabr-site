import { NotePencilIcon } from '@phosphor-icons/react/dist/csr/NotePencil';
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check';
import { BRIEFING_NEEDS, BRIEFING_STEPS } from '../src/briefing.js';
function Dado({ label, value }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {value || (
          <>
            <span className="sr">Ainda em branco</span>
            <i className="linha-vazia" aria-hidden="true" />
          </>
        )}
      </dd>
    </div>
  );
}
function Papel({ draft, need }) {
  return (
    <div className="folha-brief">
      <div className="cab-folha">
        <strong>WinfraBR</strong>
        <span>Briefing</span>
      </div>
      <dl>
        <Dado label="Necessidade" value={need} />
        <Dado label="Contexto" value={draft.context.trim()} />
        <Dado
          label="Contato"
          value={[draft.name.trim(), draft.email.trim()]
            .filter(Boolean)
            .join(' · ')}
        />
      </dl>
    </div>
  );
}
export function FolhaBriefing({ draft, step }) {
  const need = BRIEFING_NEEDS.find((n) => n.id === draft.need)?.label;
  return (
    <aside className="brief-capa" aria-label="Rascunho do projeto">
      <div className="rascunho-titulo">
        <NotePencilIcon size={22} />
        <strong>Seu rascunho</strong>
      </div>
      <Papel draft={draft} need={need} />
      <details className="rascunho-mobile">
        <summary>
          <NotePencilIcon size={18} /> Seu rascunho
        </summary>
        <Papel draft={draft} need={need} />
      </details>
      <div className="brief-passos">
        <span>
          {step === 3 ? (
            <>
              <CheckIcon size={16} /> Prévia pronta
            </>
          ) : (
            'Etapa ' + (step + 1) + ' de 3'
          )}
        </span>
        <b>{step === 3 ? 'Revisão' : BRIEFING_STEPS[step].label}</b>
        <div className="trilho-brief" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <i key={i} data-on={i <= step} />
          ))}
        </div>
      </div>
    </aside>
  );
}

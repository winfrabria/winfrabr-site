import { useEffect, useRef, useState } from "react";
import {
  BRIEFING_NEEDS,
  BRIEFING_STEPS,
  validateBriefingStep,
} from "../src/briefing.js";
import { Modal, Icon } from "./interface.jsx";
import { FolhaBriefing } from "./FolhaBriefing.jsx";
export const emptyDraft = { need: "", context: "", name: "", email: "" };
const labelOf = (id) =>
  BRIEFING_NEEDS.find((item) => item.id === id)?.label || "";
const sugestoes = {
  sites:
    "Ex.: queremos apresentar nosso catálogo e receber pedidos de orçamento.",
  systems:
    "Ex.: os horários da equipe ficam em duas agendas e às vezes se sobrepõem.",
  apps: "Ex.: a equipe precisa registrar as vistorias pelo celular.",
  ai: "Ex.: recebemos mensagens de várias áreas e fazemos a triagem à mão.",
  improve:
    "Ex.: o sistema atual exige preencher os mesmos dados em duas telas.",
};
export function Briefing({
  onClose,
  draft,
  setDraft,
  step,
  setStep,
  editandoResumo,
  setEditandoResumo,
}) {
  const [errors, setErrors] = useState({}),
    [copied, setCopied] = useState(""),
    [manual, setManual] = useState(false);
  const focus = useRef(null),
    form = useRef(null),
    copyText = useRef(null);
  useEffect(() => {
    focus.current?.closest("dialog")?.scrollTo({ top: 0, behavior: "instant" });
    focus.current?.focus({ preventScroll: true });
  }, [step]);
  const summary = [
    "Briefing WinfraBR",
    "Necessidade: " + labelOf(draft.need),
    "Contexto: " + draft.context.trim(),
    "Contato: " + draft.name.trim() + " · " + draft.email.trim(),
  ].join("\n\n");
  function field(key, value) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setCopied("");
  }
  function go(i) {
    setErrors({});
    setCopied("");
    setManual(false);
    setStep(i);
  }
  function next(e) {
    e.preventDefault();
    const result = validateBriefingStep(step, draft);
    setErrors(result);
    const invalid = Object.keys(result)[0];
    if (invalid) {
      form.current.querySelector('[name="' + invalid + '"]')?.focus();
      return;
    }
    if (editandoResumo) {
      const pendente = [0, 1, 2].find(
        (i) => Object.keys(validateBriefingStep(i, draft)).length > 0,
      );
      setEditandoResumo(false);
      go(pendente ?? 3);
    } else go(Math.min(step + 1, 3));
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied("Resumo copiado.");
    } catch {
      setManual(true);
      setCopied("Selecione e copie o resumo.");
      requestAnimationFrame(() => copyText.current?.select());
    }
  }
  function error(key) {
    return (
      errors[key] && (
        <p className="erro" id={"err-" + key} role="alert">
          {errors[key]}
        </p>
      )
    );
  }
  function attr(key) {
    return {
      name: key,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? "err-" + key : undefined,
    };
  }
  return (
    <Modal onClose={onClose} titleId="brief-titulo" className="brief">
      <div className="brief-close">
        <button
          type="button"
          className="x"
          aria-label="Fechar briefing"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      </div>
      <FolhaBriefing draft={draft} step={step} />
      <div className="brief-painel">
        <div className="brief-head">
          <span className="small-label">Prévia local</span>
          <h2 ref={focus} id="brief-titulo" tabIndex="-1">
            {step === 3
              ? "Seu projeto, em resumo."
              : step === 0
                ? "Qual é a sua ideia?"
                : BRIEFING_STEPS[step].title}
          </h2>
          <p>
            {
              [
                "Qual destas opções mais se aproxima da sua ideia?",
                "Descreva a situação atual e o que você quer melhorar.",
                "Seu nome e e-mail ficam apenas neste rascunho. Você pode usar dados de exemplo.",
                "Confira as informações. Você pode editar cada parte ou copiar o texto.",
              ][step]
            }
          </p>
        </div>
        {step < 3 ? (
          <form noValidate ref={form} onSubmit={next} key={step}>
            {step === 0 && (
              <fieldset className="escolhas">
                <legend className="sr">Escolha a necessidade</legend>
                {BRIEFING_NEEDS.map((n) => (
                  <label className="escolha" key={n.id}>
                    <input
                      type="radio"
                      {...attr("need")}
                      value={n.id}
                      checked={draft.need === n.id}
                      onChange={() => field("need", n.id)}
                    />
                    <span>{n.label}</span>
                    <i aria-hidden="true" />
                  </label>
                ))}
                {error("need")}
              </fieldset>
            )}
            {step === 1 && (
              <div className="campo">
                <label htmlFor="contexto">Contexto do projeto</label>
                <textarea
                  {...attr("context")}
                  id="contexto"
                  maxLength={2000}
                  rows={5}
                  value={draft.context}
                  placeholder={
                    sugestoes[draft.need] ||
                    "Como funciona hoje? O que você quer mudar?"
                  }
                  onChange={(e) => field("context", e.target.value)}
                />
                <small>{draft.context.length} / 2.000</small>
                {error("context")}
              </div>
            )}
            {step === 2 && (
              <div className="campos">
                <div className="campo">
                  <label htmlFor="nome">Seu nome</label>
                  <input
                    id="nome"
                    {...attr("name")}
                    maxLength={120}
                    autoComplete="name"
                    value={draft.name}
                    onChange={(e) => field("name", e.target.value)}
                  />
                  {error("name")}
                </div>
                <div className="campo">
                  <label htmlFor="email">Seu e-mail</label>
                  <input
                    id="email"
                    {...attr("email")}
                    type="email"
                    maxLength={254}
                    autoComplete="email"
                    value={draft.email}
                    onChange={(e) => field("email", e.target.value)}
                  />
                  {error("email")}
                </div>
              </div>
            )}
            <div className="brief-actions">
              {step > 0 && !editandoResumo && (
                <button
                  className="texto-botao"
                  type="button"
                  onClick={() => go(step - 1)}
                >
                  <Icon name="back" size={16} /> Voltar
                </button>
              )}
              <button type="submit" className="botao escuro">
                {editandoResumo
                  ? "Atualizar prévia"
                  : step === 2
                    ? "Ver minha prévia"
                    : "Continuar"}
                <Icon name="arrow" size={17} />
              </button>
            </div>
          </form>
        ) : (
          <div className="revisao">
            <dl>
              {[
                ["Necessidade", labelOf(draft.need)],
                ["Contexto", draft.context],
                ["Contato", draft.name + " · " + draft.email],
              ].map(([k, v], i) => (
                <div key={k}>
                  <dt>
                    {k}
                    <button
                      className="editar"
                      onClick={() => {
                        setEditandoResumo(true);
                        go(i);
                      }}
                      aria-label={"Editar " + k.toLowerCase()}
                    >
                      Editar
                    </button>
                  </dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="brief-actions">
              <button className="texto-botao" onClick={onClose}>
                Voltar ao site
              </button>
              <button className="botao escuro" onClick={copy}>
                Copiar resumo <Icon name="copy" size={16} />
              </button>
            </div>
            {manual && (
              <textarea
                aria-label="Resumo para copiar"
                ref={copyText}
                readOnly
                value={summary}
              />
            )}
            <p role="status" className="copiado">
              {copied}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}

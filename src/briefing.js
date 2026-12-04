export const BRIEFING_NEEDS = [
  { id: 'sites', label: 'Site' },
  { id: 'systems', label: 'Sistema sob medida' },
  { id: 'apps', label: 'Aplicativo' },
  { id: 'ai', label: 'IA, integração ou automação' },
  { id: 'improve', label: 'Melhorar uma solução existente' },
  { id: 'unsure', label: 'Ainda não sei' },
];

export const BRIEFING_STEPS = [
  { label: 'Necessidade', title: 'O que você quer construir?', description: 'Escolha o ponto de partida do seu projeto.' },
  { label: 'Contexto', title: 'O que precisa funcionar melhor?', description: 'Conte como acontece hoje e o que você quer mudar.' },
  { label: 'Contato', title: 'Como podemos falar com você?', description: 'Inclua seus dados para montar a prévia do briefing. Pode usar dados de exemplo.' },
  { label: 'Revisão', title: 'Seu briefing.', description: 'Confira os detalhes e copie o resumo para usar na conversa com a WinfraBR.' },
];

export function validateBriefingStep(step, draft) {
  const errors = {};
  if (step === 0 && !BRIEFING_NEEDS.some(need => need.id === draft.need)) {
    errors.need = 'Escolha uma opção. Se preferir, selecione “Ainda não sei”.';
  }
  if (step === 1) {
    if (!draft.context.trim()) errors.context = 'Conte um pouco sobre o que você precisa.';
    else if (draft.context.length > 2000) errors.context = 'Use até 2.000 caracteres para descrever o projeto.';
  }
  if (step === 2) {
    if (!draft.name.trim()) errors.name = 'Informe como podemos chamar você.';
    else if (draft.name.length > 120) errors.name = 'Use até 120 caracteres no nome.';
    if (!draft.email.trim()) errors.email = 'Informe seu e-mail para compor a prévia.';
    else if (draft.email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      errors.email = 'Confira o e-mail. Exemplo: nome@empresa.com';
    }
  }
  return errors;
}

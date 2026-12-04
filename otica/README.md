# WinfraBR — protótipo final

Atualização de 30/11/2026: retirado o ícone de pausa do cabeçalho, com controle por texto no rodapé. Pacote para futura publicação preparado na pasta principal: `npm run build:vercel` e `npm run preview:vercel` (porta 4397, site em `/`). Instruções em [PUBLICAR-VERCEL.md](../docs/PUBLICAR-VERCEL.md). Não houve publicação ou envio do briefing.

A composição aprovada em 28/11/2026 é a entrada principal deste projeto.

- Prévia final: http://127.0.0.1:4396/otica/
- Prévia com movimento ativado: http://127.0.0.1:4396/otica/?motion=full
- Comparação anterior: http://127.0.0.1:4396/otica/?refino=editorial&motion=full
- Entrada anterior preservada: http://127.0.0.1:4396/otica/?versao=anterior

A página final combina a abertura editorial, clientes Em construção, soluções claras aprovadas na revisão v3 e o método refinado. Mantém apresentação, FAQ, contato, rodapé e briefing. Não exibe a barra de comparação. Os parâmetros de estudos, galerias e capas continuam disponíveis.

Implementação compartilhada em `selecionada/`, sem duplicar as seções. O argumento `revisao` controla somente a barra de comparação; `main.jsx` entrega a composição aprovada por padrão.

Continua sendo uma prévia local, sem publicação, backend ou envio de dados. O briefing guarda o rascunho em memória.

Build: `npm.cmd run build`. Servidor: `npm.cmd run preview`, porta 4396. Reutilize o processo existente quando estiver ativo.

Validação da promoção: `qa/integracao-final/REVISAO.md`. Validação detalhada dos exemplos: `qa/selecionada/v3/REVISAO.md`.

Revisão geral no Brave em 28/11/2026: [resultados, correções e capturas](qa/revisao-geral-final/REVISAO.md). Inclui navegação, demonstrações, briefing, movimento reduzido e simulações de 320 a 2560 px. Corrigidos encaixe do roteiro, fechamento do briefing longo e foco nas demonstrações. A prévia continua sem enviar dados.

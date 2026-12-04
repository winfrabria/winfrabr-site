# Projeto Site — WinfraBR

Em 16/11/2026, o usuário escolheu **03 — Construir juntos** na versão refinada e autorizou sua integração à seção A WinfraBR do site principal, com cards e animações. A revisão 21 substitui a apresentação tipográfica antiga por essa direção. Referência: `../referencias/a-winfra-prototipos/src/TogetherRefined.jsx`; implementação: `src/components/AboutSection.jsx` e CSS. Manter os três cards expansíveis, mãos, texto aprovado, preferência de movimento reduzido, CTA ligado ao contato existente e link para Como trabalhamos. Preservar as demais seções e o briefing sem envio. Evidências em `docs/qa/about-together-v21/`.

Em 16/11/2026, o usuário aprovou o protótipo Construção em perspectiva e autorizou integrá-lo à seção Como trabalhamos do site principal. Manter a composição e as animações leves, retirando Ver sequência/play e a reprodução automática. A navegação por etapas e o marcador são manuais. Usar o briefing real de prévia já existente, preservar os demais componentes e validar no Brave conectado. Esta decisão substitui a antiga lista estática do processo descrita nas revisões históricas abaixo.

Leia PRD.md, docs/ESPECIFICACOES.md e design-qa.md antes de continuar. A implementação é sequencial; em 14/11/2026 o usuário autorizou substituir a segunda seção por “Empresas que já confiaram na WinfraBR”, com logos oficiais e animações leves. Preserve a abertura aprovada, a mão surgindo da faixa, o menu e o contato. Não antecipe as próximas seções sem nova orientação.

A seção de clientes foi aprovada. O usuário autorizou uma sequência única de contornos percorrendo os logos e ampliação discreta, mantendo o layout e a grade 2×2 no celular. Evidência dessa revisão em docs/qa/clients-motion-v13/.

Em 14/11/2026, aprovou o movimento e autorizou a próxima seção, “Como trabalhamos”, com a mesma identidade, animações leves e testes no próprio navegador. Essa é a terceira seção, após Clientes. O acesso pelo cabeçalho, pela abertura e pelo menu móvel passa a navegar até ela; o painel provisório de processo foi substituído. Próximas seções continuam dependendo de orientação.

Preserve a direção Gesto humano, a logo oficial e os tokens. Não invente cases, depoimentos, resultados ou integrantes da empresa. Os projetos de clientes são confidenciais; citar nomes e logos não autoriza divulgar entregas.

Em 14/11/2026, o usuário aprovou Como trabalhamos e autorizou a próxima seção apresentando a WinfraBR. “A WinfraBR” é a quarta seção, após o processo; usa a referência de empresa existente, adaptada à oferta atual, e está em avaliação visual. Preserve as três seções aprovadas. A seção opcional Nossa parceria não deve interromper essa ordem nem repetir o processo.

Use o runtime web existente do Product Design. Sem publicação automática, backend, dependência de animação pesada ou fontes remotas. Imagens originais em docs/assets, derivados web em public/assets. Execute build e verificação de orçamento após alterações que afetem o frontend. Faça QA no navegador disponível, incluindo mobile, teclado e movimento reduzido, sem confundir build com teste visual.

Em 14/11/2026, o usuário aprovou A WinfraBR e autorizou Perguntas frequentes como quinta seção. Manter as quatro anteriores. A seção usa cinco respostas expansíveis independentes, com a primeira aberta inicialmente, e o contato existente. Não inventar preços, prazos, garantias ou condições comerciais. Próximas seções aguardam orientação.

Após o feedback de 13/11, a validação principal precisa ocorrer na aba real do usuário no navegador conectado, atualmente Brave/Pessoal. Registre viewport CSS e DPR; não confunda pixels da captura com largura CSS. Use overrides apenas para testes adicionais e restaure-os ao final. Capturas somente do navegador integrado não bastam. Leia também docs/AUDITORIA-BRAVE.md antes de continuar ajustes visuais.

Em 14/11/2026, o usuário aprovou Perguntas frequentes e autorizou a próxima seção de Contato. Sexta seção e rodapé seguem a referência disponível, com título “Vamos dar forma à sua ideia.”, convite em moldura azul e telefone já confirmado. Contato no cabeçalho/menu navega à seção; o convite abre o painel existente. Preserve as cinco seções aprovadas. O briefing completo permanece futuro; não inventar e-mail, WhatsApp, endereço, redes sociais ou envio real.

Em 14/11/2026, o usuário aprovou Contato e autorizou o briefing em etapas, somente como prévia, sem enviar dados. Revisão 18: três etapas (necessidade, contexto, nome/e-mail) e revisão, em dialog. Conte seu projeto/Conte sua ideia passam a abrir o briefing; Vamos conversar/Converse com a WinfraBR e o telefone continuam disponíveis. Preservar as seis seções aprovadas. Rascunho apenas em memória da página, sem storage, URL com dados, backend ou envio. Referências em docs/reference/briefing e QA em docs/qa/briefing-v18.

O briefing foi aprovado. Na revisão 19, o usuário autorizou auditoria geral e correções, preservando identidade e prévia sem envio. Menu/telefone agora reiniciam a rolagem ao trocar o painel e mantêm Fechar acessível no cabeçalho sticky. Evidência atual em docs/qa/general-v19 e relatório em docs/REVISAO-GERAL.md. Não confundir tamanhos simulados com dispositivos físicos ou zoom real validado.

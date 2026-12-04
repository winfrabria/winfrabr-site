# Movimento — site WinfraBR

## Intenção

Revisão 19: movimentos existentes preservados e auditados no Brave. Briefing com entrada curta do painel e troca leve de etapas. Foco ou toque nos campos encerra a entrada do passo, sem reiniciar ao digitar. As seis seções anteriores mantêm seus movimentos aprovados.

| Elemento | Comportamento | Duração |
|---|---|---|
| Cabeçalho e apoio | Somente opacidade | 500 ms; atrasos de 0 a 420 ms |
| Título | Três linhas juntas, opacidade e 5 px | 650 ms; atraso de 80 ms |
| Cards de serviço | Opacidade e 5 px; entrada uma vez, sem reiniciar ao selecionar | 450 ms; atrasos de 180, 240, 300 e 360 ms |
| Mão + quadro | Subida de 28 px com opacidade, sem rotação inicial; base encoberta pela faixa | 950 ms; atraso de 80 ms |
| Contorno da interface | Revelação por clip-path na borda, sem pulso expansivo | 650 ms; atraso de 360 ms |
| Cartão, título e botão | Opacidade e 5 px; posição final reservada | 450 ms; atrasos de 430, 520 e 620 ms |
| Marcadores e anotação | Opacidade | 400 e 500 ms; atrasos de 520 e 780 ms |
| Resposta ao mouse | Conjunto inteiro: até 4 px horizontal, 3 px vertical e 0,18 grau | Transição de 650 ms; retorna após 700 ms sem entrada |
| Logo e CTA | Seta oficial sobe 2 px somente em hover/foco; seta do CTA avança 3 px | 260 ms |
| Painel | Opacidade e 6 px | 220 ms |
| Segunda seção | Opacidade e 5 px; uma única entrada ao aparecer | 550 ms; título sem atraso, logos 100/170/240/310 ms, CTA 380 ms |
| Sequência dos clientes | Base → direita → topo → esquerda; marcadores e escala máxima de 1,018; uma marca por vez | 1100 ms por marca; atraso inicial de 400 ms; total 4800 ms |
| Hover dos clientes | Contorno, marcadores e escala de até 1,018; sem recolorir as marcas | 260 ms; sem escala nem transição em movimento reduzido |
| Título, etapas e rodapé do processo | Opacidade e 5 px; uma vez por parte visível | 550 ms; etapas com atrasos de 0/100/200/300 ms |
| Linha do processo | ScaleX no desktop; ScaleY abaixo de 1000 px | 750 ms; atraso da etapa correspondente |
| Marcadores e destaque de Desenhar | Opacidade dos pontos; revelação do contorno | 450 ms nos pontos; 650 ms no contorno, atraso de 180 ms |
| Apresentação da empresa | Título, texto e ações com opacidade e até 5 px | 550 ms, uma vez por parte |
| Negócio / Experiência / Software | Opacidade e até 5 px, com contorno de seleção em Experiência | 650 ms; atrasos 0/100/200 ms; contorno 650 ms com atraso de 160 ms |
| Legenda e princípios da empresa | Legenda com opacidade; princípios com entrada discreta | 500 ms na legenda; 550 ms nos princípios, atrasos 0/80/160 ms |
| Perguntas e introdução | Opacidade e até 5 px, uma vez por bloco | 500 ms; interação encerra a entrada |
| Respostas, contorno e indicadores | Resposta com opacidade; indicadores alternam mais/menos; sem animação de altura | 240 ms na resposta; 260 ms no contorno e ícones |
| Texto e convite de contato | Opacidade e até 5 px, uma vez por bloco | 550 ms |
| Contorno e anotação do convite | Desenho do contorno e opacidade da anotação | 650/500 ms, atraso de 120 ms |
| Botão de contato e setas do rodapé | Preenchimento azul e deslocamento de até 3 px da seta | 260 ms; 0 ms em movimento reduzido |
| Painel de briefing | Opacidade e 6 px, usando o movimento de painel existente | 220 ms |
| Etapas do briefing | Opacidade e até 5 px; uma vez por mudança de etapa | 300 ms; termina ao interagir |

Os ícones dos cards sobem 3 px no hover/foco; na revisão 9, seleção preenche de azul com textos/símbolos brancos e check. Hover sem seleção continua bege. Contato também preenche de azul durante interação, com transição de cor de 260 ms, zerada em movimento reduzido. Descrição e título da interface mudam sem deslocar os cards. A logo não salta na abertura. A navegação entre abertura e Clientes usa rolagem nativa suave quando movimento é permitido, sem interceptar roda do mouse ou gestos.

## Implementação e desempenho

.gesture-motion controla a entrada; .gesture-response controla a resposta ao mouse. Foto, cartão, marcadores e anotação compartilham os mesmos ancestrais. Não há parallax entre eles nem deformação da fotografia. Os dedos não são animados individualmente.

A resposta só é habilitada com mouse/hover, viewport de pelo menos 1200 px e movimento permitido. Um listener passivo agenda no máximo um requestAnimationFrame por entrada pendente; CSS interpola a transformação. Não há setState por frame nem loop ocioso. A resposta é zerada ao sair do hero, perder foco da janela, mudar visibilidade, usar controles ou focar pelo teclado. Listeners e timers são removidos ao desativar ou desmontar.

Nenhuma dependência nova, vídeo, canvas, WebGL, blur ou filtro animado. Imagens e fonte continuam locais. A revelação usa clip-path apenas no pequeno contorno; os demais movimentos usam transform/opacity. Não há alteração de dimensões ou fluxo a cada frame.

A marca continua sendo o raster oficial em três janelas CSS; nenhuma parte foi redesenhada. Sua composição em repouso é idêntica à anterior.

Clientes mantém o IntersectionObserver da entrada, com limiar 0,08 e desconexão após revelar o conteúdo. Um segundo observa a grade: inicia a sequência com pelo menos 55% visível e pausa abaixo de 30%. A aba oculta também pausa as animações CSS. O término da última marca desconecta o observer e o listener de visibilidade. Retornar à seção não reinicia o efeito. Ausência de IntersectionObserver mantém o conteúdo legível e sem sequência automática. Nenhum listener de scroll, timer ou loop de requestAnimationFrame foi acrescentado.

A sequência usa bordas decorativas de 1,5 px, com transform e opacity. Cada célula começa após a anterior: atrasos de 400, 1500, 2600 e 3700 ms. A base se desenha nos primeiros 20% da etapa; direita até 36%, topo até 56%, esquerda até 72%; o contorno permanece até 84% e desaparece no fim. O logo amplia suavemente entre 0 e 1,8% e termina em repouso. A grade 2×2 usa a mesma ordem: esquerda/direita da primeira linha, depois esquerda/direita da segunda.

Mover deliberadamente o mouse sobre os logos, tocar a grade ou focar o CTA encerra a sequência e prioriza a interação. Mouse parado enquanto a página rola não encerra o movimento. No hover posterior, só a marca sob o ponteiro recebe contorno e ampliação. Nenhum logo vira controle ou cria nova parada de teclado.

## Acessibilidade

Briefing não usa observer, timer ou render por frame. Uma nova etapa monta sua entrada CSS, sem animação de altura. onFocusCapture só encerra a entrada ao focar controles, deixando o título receber foco sem interromper a apresentação. Digitar ou mudar uma opção não reinicia a transição. Movimento reduzido usa animation none e hover em 0 s. Foco no título a cada etapa e no primeiro campo inválido; diálogo pode rolar naturalmente e mantém Fechar acessível.

Contato usa um observer para duas partes, removidas após a primeira entrada. Foco ou pointerdown fixa data-interacted no convite e encerra suas animações, sem recomeçar ao sair. Botão e telefone são operáveis independentemente do movimento; o rodapé não recebe entrada animada. Preferência reduce mantém tudo visível, contorno completo e transições em 0 s. Nenhum timer, listener de scroll ou loop de renderização foi acrescentado.

As perguntas usam details/summary nativos. Foco ou pointerdown registra o item como interagido e cancela sua entrada sem reativá-la ao sair. Isso evita o reinício provocado por alternar animation none apenas com focus-within. Enter/Espaço e Tab continuam nativos; respostas fechadas ficam ocultas. Movimento reduzido mantém as perguntas funcionais, com animation none e transições de 0 s. Evidência em `qa/faq-v16/motion.json` e `interaction.json`.

A apresentação usa um IntersectionObserver para cinco partes; cada alvo é removido após aparecer. O texto permanece legível sem observer. Não acrescenta timer, vídeo ou dependência de animação. Foco nas ações revela imediatamente o contato/link; movimento reduzido remove animações, incluindo o contorno. Evidências atuais em `qa/about-v15/motion.json`.

O processo usa um único IntersectionObserver para seis partes, com threshold 0,15 e margem inferior -4%. Remove cada alvo após sua primeira entrada. Isso evita antecipar as etapas inferiores no celular. Sem dependência nova, timer ou loop por frame. O rodapé aparece imediatamente ao receber foco; retornar à seção não reinicia a animação. Sem IntersectionObserver, todo o conteúdo continua disponível.

Com prefers-reduced-motion: reduce, as entradas têm animation-name none, transições em 0 s, conteúdo com opacidade 1 e resposta ao mouse desabilitada. Ao receber foco, o cartão revela imediatamente seus elementos e mantém o botão estável. Toque e teclado não dependem do movimento.

Conteúdo e CTA principal não esperam a imagem. Aspect-ratio reserva o espaço; onLoad/complete liberam a entrada. Em erro de imagem, a interface continua disponível. Foto e conector são decorativos; “Conte sua ideia” é um botão real de contato.

## Evidências

O Brave real expõe movimento reduzido. A URL padrão respeita essa preferência. ?motion=full permite inspecionar movimento exclusivamente no desenvolvimento e não modifica configurações do navegador ou sistema.

Evidência histórica do gesto em qa/motion-v7/: intro.json, pointer-in-motion.json e pointer-at-rest.json, observadas com ponteiro real. A revisão atual preserva esse movimento e muda seu limite responsivo para 1200 px. Em qa/hero-v8/, motion-full.json registra entradas de um ciclo e motion-reduced.json confirma nenhuma animação, transição de 0 s e seleção funcional sob movimento reduzido. layout-final.json registra repouso e a habilitação correta nos dois lados do novo breakpoint; mobile-stability-final.json confirma posição dos cards inalterada em 320 px.

Em `qa/services-v10/`, `motion-entry.json` registra a segunda seção antes da entrada e durante opacidade/deslocamento intermediários; `motion-settled.json` registra opacidade 1 e transform none. `motion-reentry.json` confere retorno sem reiniciar. `motion-reduced.json` confirma animation none, transição 0 s, scroll auto e seleção funcional na preferência real do Brave.

Em `qa/seam-v11/`, `motion-entry.json` registra a subida com translateY de 25,39 px e opacidade 0,093, avançando para repouso. `motion-reduced.json` confirma animation none e opacidade 1. A correção usa somente camadas e transform CSS; nenhuma imagem, biblioteca ou rotina de scroll foi adicionada.

Em `qa/clients-v12/motion.json`, os estados finais e de retorno mostram um ciclo, opacidade 1 e transform none. A coleta inicial da última navegação ocorreu antes do disparo do observer; não é uma amostra intermediária da animação. Na rodada anterior da mesma sessão, a entrada foi observada com opacidade 0 e translateY 5 px. A URL sem override confirmou animation none, hover em 0 s e scroll auto. `interaction.json` registra o contorno visível no hover sem cursor de botão. Os ajustes de acesso direto não alteram os tempos ou os keyframes.

Em `qa/clients-motion-v13/`, `desktop-sequence.json` registra 91 amostras da sequência no Brave real, com as quatro marcas na ordem correta e máximo de escala 1,018. Os quatro frames `desktop-etapa-1.jpg` a `desktop-etapa-4.jpg` mostram cada contorno. `pause-resume.json` confirma pausa fora da tela, transformações inalteradas durante a pausa e conclusão após retornar. `interactions.json` registra ausência de repetição e encerramento ao focar o contato. `reduced-motion.json` confirma nenhuma animação nem ampliação na preferência real reduce. O monitoramento de aba oculta está implementado; não foi testada uma troca real de aba nesta rodada.

Em `qa/process-v14/motion.json`, 14 amostras desktop registram desenho da linha e repouso; a coleta mobile confirma que as etapas 3 e 4 só são reveladas após rolar. O retorno mantém transform none e opacidade 1. A URL sem override confirma animation none nos corpos e conectores sob a preferência real reduce. `08-linha-em-movimento.jpg` mostra um estado intermediário; `09-processo-brave-final.jpg`, o resultado em repouso na janela real.

Em `qa/contact-v17/motion.json`, entrada em celular e na janela real registra opacidade aproximadamente 0,847 e deslocamento de 0,77 px, avançando para repouso. Retornar à seção não reinicia o efeito. Foco e pointerdown fixam data-interacted; após Tab para o telefone, o convite mantém animation none. Na preferência real reduce, título, convite e contorno ficam estáticos e as transições passam a 0 s. O rodapé não tem animação de entrada; somente as setas respondem à interação.

Em `qa/briefing-v18/motion.json`, a etapa do briefing passa de opacidade 0,717682/deslocamento 1,41159 px ao repouso; interação encerra o efeito. Na preferência real reduce, painel e etapa têm animation none, com transições de botão em 0 s. A posição e largura da página permaneceram iguais ao abrir/fechar com teclas nativas no Brave. Não há animação contínua durante preenchimento ou revisão.

Revisão geral 19: `qa/general-v19/motion.json` registra entrada/repouso da mão, resposta conjunta ao ponteiro, sequência dos clientes em execução/pausa/conclusão, entradas do processo/apresentação/contato e cancelamento da entrada do briefing por interação. A preferência real reduce foi conferida na URL normal: nenhum elemento visível com animation-name diferente de none; ponteiro e sequência de clientes desativados. O parâmetro de desenvolvimento não modifica preferências do usuário.

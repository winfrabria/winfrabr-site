# Especificações — site WinfraBR

Estado vigente: revisão 20. Construção em perspectiva substitui a antiga lista estática do processo, com navegação manual, sem play. As seis seções, o rodapé e o briefing foram aprovados. Revisão geral com correção de rolagem/foco no menu e telefone. Preservados os seletores, o movimento dos clientes, o processo, a apresentação, as perguntas e a junção entre mão e faixa bege. Sem identificação acima do h1 “Sites e software feitos para o seu negócio.”. No desktop, `.hero-heading` começa em `clamp(56px, 5.3cqw, 88px)` e o h1 não tem margem superior.

## Base técnica

Modelo web `prototype` do Product Design, criado com seu bootstrap oficial. React 19 + Vite 6; JavaScript/JSX e CSS nativo. Ícones Phosphor importados individualmente. Sharp é ferramenta de desenvolvimento para gerar formatos e tamanhos dos assets; não entra no navegador. Preservar o empacotamento Sites do modelo, sem publicar.

## Arquitetura

- `src/App.jsx`: seis seções, rodapé, seleção de serviço, navegação e estado dos painéis.
- `src/components/Brand.jsx`: três janelas sobre o mesmo arquivo oficial para animar apenas a seta azul. Nenhuma letra ou símbolo foi redesenhado; o asset é baixado uma vez.
- `src/components/HeroScene.jsx`: mão responsiva, interface e anotação; entrada única após a imagem ficar pronta e reação conjunta ao ponteiro, com limites e cancelamento no repouso.
- `src/components/InfoDialog.jsx`: menu e contato usando dialog nativo; o resumo provisório de processo foi removido.
- `src/components/ServicePicker.jsx`: quatro botões com ícones Phosphor e seleção opcional/exclusiva. O mesmo mapa de símbolos alimenta a interface da mão.
- `src/components/ClientsSection.jsx` e `.css`: segunda seção, quatro marcas, CTA e entrada única por IntersectionObserver.
- `src/components/ProcessSection.jsx` e `.css`: terceira seção, lista ordenada de quatro etapas, resultados, CTA e revelação por parte.
- `src/components/AboutSection.jsx` e `.css`: quarta seção, apresentação, composição tipográfica, princípios, contato e link para o processo.
- `src/components/FaqSection.jsx` e `.css`: quinta seção, cinco disclosures nativos independentes, entrada por bloco e contato.
- `src/components/ContactSection.jsx` e `.css`: sexta seção e rodapé; convite em moldura, telefone e navegação de encerramento.
- `src/components/BriefingDialog.jsx` e `.css`: dialog com formulário de três etapas, revisão, foco e estado local persistente apenas durante a visita.
- `src/briefing.js`: seis necessidades, textos das etapas e validação local por etapa.
- `src/content.js`: oferta, clientes, processo e número comercial, separados do layout.
- `src/styles.css`: tokens, composição, responsive, foco e movimento.
- `scripts/optimize-assets.mjs`: gera WebP e variantes responsivas a partir do PNG original.
- `scripts/check-budgets.mjs`: mede gzip dos arquivos de produção e peso das imagens e fonte.

## Composição e medidas

Referência: prancha 1672×941 px; desktop interno aproximadamente 1220×836 e mobile interno 361×836, sem considerar molduras de apresentação. Não renderizar os rótulos DESKTOP/CELULAR nem a borda externa da prancha.

Desktop: página com 100% da largura disponível, sem max-width ligado à altura da janela. `container-type: inline-size` mantém tipografia e margens responsivas à largura. Margem lateral `clamp(28px, 3.5cqw, 96px)`. Cabeçalho entre 80 e 88 px. A altura mínima da abertura é `max(620px, 100svh - altura do cabeçalho)`: janelas baixas podem rolar; na janela real do Brave a primeira tela cabe na área disponível.

Logo à esquerda, navegação com ícones à direita e linha horizontal. Logo entre 174 e 208 px; navegação de 16 px, peso 400, contato contornado em azul. Título e CTA principal à esquerda, mão central, descrição e cards à direita. Título em Manrope 400, `clamp(50px, 4.35cqw, 96px)`, entrelinha 1,12 e tracking -0,035em, coluna de 38,5% limitada a 740 px. Descrição entre 19 e 22 px, entrelinha 1,42 e largura entre 264 e 348 px. Altura mínima de 5,68em reserva espaço para todas as descrições. Cards em grade 2×2, gap de 10 px, padding de 14 px e altura mínima de 100 px. Informações de apoio em 15 px, entrelinha 1,5. Identificação em peso 500. Entre 1200 e 1399 px, a ação secundária sob o título fica oculta e a anotação recua para deixar espaço à coluna direita; o acesso ao processo permanece no cabeçalho.

A cena usa centro em 50,5% da largura. Seu início considera a altura: `clamp(100px, min(8.6cqw, 14svh), 146px)`. Sua largura é o menor entre 47,5cqw e a altura restante mais 64 px multiplicada pela proporção 1199/1312. Assim, o enquadramento não corta centenas de pixels da mão em janelas largas e baixas. Mão, quadro e anotação são posicionados no mesmo ancestral. Cada linha do título reserva seu espaço antes de revelar o texto; a animação não altera as dimensões do layout. A faixa bege ocupa toda a largura.

Mobile e tablet abaixo de 1200 px: cabeçalho compacto. Entre 700 e 1199 px, título/ações e mão ficam à esquerda; oferta e cards à direita. Título `clamp(38px, 5.05cqw, 60px)`, descrição de 20 px. Abaixo de 700 px, coluna única: título, CTA, descrição, cards compactos e mão; título `clamp(34px, 10.8cqw, 64px)`, 34 px abaixo de 359 px; descrição de 18 px e entrelinha 1,4. Altura mínima de 5,6em estabiliza a posição dos cards entre todas as seleções, inclusive em 320 px. Cards móveis com ícone/título, sem subtítulo, mínimo de 60 px. Cena no fluxo, com espaço acima para a anotação, permitindo rolagem natural. Títulos podem quebrar se o espaço ou tamanho de texto exigir; não impor nowrap. Contato e painéis respeitam a altura disponível e rolam internamente quando necessário.

O ancestral `.gesture-response` recebe a resposta suave ao mouse; `.gesture-motion` recebe a entrada. As transformações não sobrescrevem uma à outra. Foto, quadro e anotação mantêm a mesma transformação, preservando o encaixe entre os dedos. O ponteiro só agenda um frame quando há entrada nova; retorna ao repouso após 700 ms sem movimento, com transição CSS de 650 ms. Nenhum listener de rolagem, render React por frame ou loop ocioso.

Na revisão 11, a cena está no nível 0 e a faixa bege no nível 1, dentro do isolamento do hero. A faixa é um primeiro plano opaco, com pointer-events none, cobrindo a base da fotografia. Títulos e controles laterais continuam nos níveis 2/3. O token `--hero-lip` controla a altura da faixa: 30–48 px no desktop e 30 px nos formatos menores. Em desktop alto, o topo da cena avança somente o necessário para manter pelo menos 12 px da base atrás da faixa; nas proporções já atendidas, a posição aprovada é mantida. No celular, a cena continua no fluxo. Entrada de 28 px para cima, sem rotação inicial, mantendo duração de 950 ms e movimento reduzido.

## Identidade

Tokens: fundo branco, faixa bege #F6F3EC, texto #0A0A0A, destaque #315DF4, hover azul escuro derivado. Manrope variável, subset latino de 24.532 bytes, servido localmente de `public/fonts/manrope-latin-variable.woff2`, com preload e font-display swap. Fallback Helvetica/Arial. Sem conexão com provedores de fonte em tempo de execução. Licença em `public/fonts/OFL-Manrope.txt`; origem documentada em `docs/TIPOGRAFIA.md`. UI real tem bordas, cantos e seleção conforme a referência; fotografias, logo e conector decorativo são arquivos próprios, não desenhos substitutos em CSS.

O título e os textos são HTML selecionável. O contorno azul da pequena interface é UI HTML com borda e marcadores de seleção; seu botão tem nome acessível próprio. Ícones de ação vêm de biblioteca, sem SVG desenhado manualmente.

Ícones Phosphor em duotone: Code, UsersThree e Handshake na navegação; Handshake também na ação secundária. GlobeSimple, Stack, DeviceMobileCamera e Brain na oferta e no cartão da mão. Navegação em 20 px; cards em 24 px no desktop e 22 px no celular. São importações individuais da dependência já instalada. A identificação em peso 500 aplica-se aos painéis, não ao hero.

## Interações

Cards usam `aria-pressed`, nome explícito, grupo rotulado e `aria-controls` para descrição/interface. A seleção é opcional: clicar novamente no serviço escolhido retorna ao texto geral. Descrição com aria-live polite; interface recebe título e símbolo correspondentes. O contato usa o serviço para contextualizar o convite, sem inferir necessidades ou enviar dados. A troca atualiza texto e seleção sem desmontar a cena ou reiniciar sua entrada.

Seleção preenche o card de azul #315DF4; título, subtítulo, símbolo e check ficam brancos. O hover sem seleção mantém bege. Contato preenche de azul em hover, focus-visible e active; texto e seta herdam branco. Na revisão 17, o item do cabeçalho passa a ser link para a seção e não anuncia expansão de painel. Transições de cor seguem `--hover-time`, zerado em movimento reduzido. Contraste branco/azul calculado em 5,25:1.

Um único dialog ativo por vez; a abertura registra o elemento acionador e o fechamento devolve o foco. Ao trocar Menu por Contato, o diálogo continua aberto e o foco vai para o título/conteúdo correto. Escape, botão Fechar e clique fora da superfície encerram o painel. O corpo não rola ao fundo. Título desktop do painel limitado a 44 px; padding, entrelinha e espaçamento das linhas acomodam Manrope na janela real de 759 px, com CTA visível. Em telas baixas, a superfície rola internamente. Telefone clicável com altura mínima de 44 px.

“O que fazemos” é um link nativo para `#o-que-fazemos`, na abertura. “Clientes” aponta para `#clientes`. “Como trabalhamos”, no cabeçalho, na abertura e no menu móvel, aponta para `#como-trabalhamos`. No menu móvel, o fechamento precede o foco e a rolagem até o destino. Links diretos são posicionados após o carregamento da página. Não existe mais painel de processo.

## Segunda seção

Direção autorizada: “Empresas que já confiaram na WinfraBR”. A prancha anterior `../referencias/gesto-humano-telas-completas/revisao-oferta-clientes/03-clientes.png` serve como referência da disposição das quatro marcas; a implementação usa o bege e a tipografia leve atuais. Não é reprodução pixel a pixel dessa prancha histórica.

Seção bege com altura mínima da janela menos o cabeçalho em todas as larguras; padding de 48/44 px, reduzido a 32/40 px abaixo de 700 px. Conteúdo com largura máxima de 1600 px. Grade branca de quatro colunas, passando a 2×2 abaixo de 900 px, com divisórias finas. A altura mínima permite alinhar o começo da seção ao cabeçalho ao navegar; conteúdo maior mantém rolagem vertical natural.

H2 Manrope 400, 42–64 px no desktop e 32–44 px no celular. Apoio de 18–22 px, 17 px no celular. Área reservada aos logos com 132 px de altura, 108 px no celular. Imagens com dimensões intrínsecas declaradas, altura automática e largura máxima de 100%, preservando a proporção original. Onze e Lies até 244 px; HWN 112 px (84 no celular); MRA 124 px (100 no celular). Legendas em 16/14 px, 13 px abaixo de 360 px. CTA com alvo mínimo de 44 px.

Logos em lista de figures, com alt identificando cada cliente. Legendas visuais evitam duplicação na leitura assistiva. Não são botões, não recebem Tab e não abrem projetos. A linha percorre base → lateral direita → topo → lateral esquerda de uma célula por vez, com marcadores e escala máxima de 1,018. Quatro spans decorativos desenham cada borda usando transform e opacity, sem alterar dimensões do layout. O único controle da seção é “Conte seu projeto”, que abre o briefing em etapas e devolve o foco ao fechar.

Cabeçalho sticky, mantendo a identidade branca aprovada. `scroll-margin-top` evita ocultar o destino. Rolagem nativa suave somente quando movimento é permitido; chegada por URL direta é imediata. O observer da entrada de 550 ms continua desconectando após revelar a seção. Outro observa a grade: a sequência começa com pelo menos 55% visível e pausa abaixo de 30%. Pausa também quando document.hidden. São quatro etapas de 1100 ms, com atraso inicial de 400 ms, total de 4800 ms. O animationend do último logo encerra o efeito e remove observer/listener de visibilidade. Não existe timer ou loop JS por frame.

Movimento real de mouse dentro da grade, pointerdown ou foco no CTA encerram a passagem automática, dando prioridade à interação. O hover posterior mostra o contorno e a escala 1,018 em 260 ms. O simples deslocamento da grade sob um mouse parado durante scroll não cancela a sequência. Preferência reduce desativa a sequência e a ampliação; contorno de hover continua instantâneo. O parâmetro de desenvolvimento motion=full segue o mesmo comportamento do hero. Sem bibliotecas ou dependências novas.

Assets de clientes em `public/assets/clientes`, com loading lazy. Originais preservados em `docs/assets/clientes`; origem e processamento em `docs/assets-clientes.md`. Três arquivos WebP são cópias byte a byte; MRA foi convertido de PNG para WebP qualidade 94, sem recorte, redimensionamento ou recoloração. Peso total 50.858 bytes, orçamento conjunto de 64 KiB.

Não há chamadas de API. A única operação do painel é copiar o telefone pelo Clipboard API; a ação de ligar é um link tel. Estado de cópia é temporário. Não armazenar dados no localStorage.

## Terceira seção — Como trabalhamos

Revisão 20 (16/11/2026): integração do protótipo aprovado de Construção em perspectiva. Referência de implementação: `../referencias/como-trabalhamos-prototipos/src/ConstructionProcess.jsx`, com captura selecionada em `docs/qa/process-perspective-v20/prototipo-aprovado.png`. A solicitação exclui o botão Ver sequência e a reprodução automática. As outras seções não foram redesenhadas.

`ProcessSection.jsx` mantém o id `como-trabalhamos`, o título h2 `process-title`, a navegação pelas âncoras existentes e o CTA `process-contact`, conectado ao briefing real de prévia. O resultado selecionado usa h3. As quatro opções são botões com aria-pressed e foco visível, operáveis por clique, toque, setas, Home/End; atalhos modificados ficam com o navegador. A faixa da entrega usa aria-live polite.

A arte WebP `public/assets/process-stairs.webp` tem 1774 × 887px e 41.448 bytes, dimensões declaradas e loading lazy. Reutilizada sem alteração do protótipo. O indicador interpola pontos medidos na linha existente, usando requestAnimationFrame somente durante uma transição de 600–1100ms. Não há loop ocioso, autoplay, timer de sequência ou biblioteca de animação.

IntersectionObserver aciona a entrada uma vez e informa quando a seção está visível. Visibilidade da página e prefers-reduced-motion controlam o movimento. O parâmetro local de desenvolvimento `motion=full`, já usado pelo site, permite inspecionar as animações sem alterar o sistema; não é ativado no build de produção. Preferência reduzida remove animações/transições e posiciona o indicador diretamente na seleção.

Estilos contidos em ProcessSection.css, com classes construction-* e tokens locais da seção. Conteúdo máximo de 1264px, arte limitada por largura/altura da janela; abaixo de 800px, seleção sob a arte; abaixo de 480px, duas colunas. Alvo do indicador de 44px, desenho menor no celular. Título e texto preservam a hierarquia leve do protótipo, sem importar seu menu, controles de avaliação ou formulário isolado.

O orçamento adiciona a ilustração do processo, limitada a 80KiB. Verificação final e capturas em `docs/qa/process-perspective-v20/`.

## Quarta seção — A WinfraBR

Revisão 21: **Construir juntos refinado**, integrado a partir do protótipo aprovado. `AboutSection.jsx` mantém `a-winfra`, `about-title` e `about-contact`. O título é h2, a introdução dos princípios é h3 e cada título de card é h4. O componente recebe `onContact`, `onSection` e o `motionPreview` já usado pelo site.

CSS específico da seção em `AboutSection.css`, mantendo a composição do protótipo. Branco, bege #F6F3EC nos cards, azul #315DF4 e Manrope 400. Conteúdo central em até 1466 px; arte com largura total e proporção 1536/540. Título de 38–64 px; cards em três colunas, passando a uma abaixo de 601 px. Botões de detalhe com pelo menos 44 px; CTA com 54 px no desktop e 56 px no celular. A âncora respeita a altura do cabeçalho sticky.

Imagem em `public/assets/about-together.webp`, 1536×540, 36.054 bytes; original em `docs/assets/about-together/source.png`. Loading lazy, decoding async, dimensões declaradas. Orçamento próprio de 48 KiB, sem alterar os limites de JS/CSS. Ícones Phosphor já disponíveis no projeto, sem dependência nova.

Cards usam estado único de expansão e detalhes hidden quando fechados. Todos os acionadores são botões nativos com aria-controls e aria-expanded. O CTA reutiliza o contato existente e recebe o evento para restaurar o foco; o link do processo é uma âncora nativa. Nenhum diálogo do protótipo foi duplicado.

IntersectionObserver de threshold 0,12 revela cada parte uma vez e remove o alvo da observação. Opacity/translate de 700/800 ms, deslocamento de 16 px; atraso progressivo de 75 ms nos cards. A arte responde ao cursor com até cerca de 4 px horizontalmente e 2,5 px verticalmente; requestAnimationFrame somente durante eventos de movimento, transição de 850 ms, reset ao sair/ocultar a aba. Não há loop contínuo. Foco torna o bloco imediatamente visível. Preferência reduce desativa transições/animações e deslocamentos de ícones, mantendo interações. A preferência é observada dinamicamente.

Evidência: `docs/qa/about-together-v21/`. Verificação local no Brave, larguras simuladas de 320 a 1920 px, teclado, menu móvel, contato, navegação para o processo e abertura do briefing existente.

## Quinta seção — Perguntas frequentes

Referência: `docs/reference/05-perguntas.png`. Fundo branco, contorno azul nas respostas abertas, linhas cinza entre perguntas e tipografia Manrope 400. Introdução à esquerda e lista à direita em colunas 0,65fr/1,35fr, com gap de 44–104 px, largura máxima 1600 px e padding vertical 44/48 px. A partir de 900 px, grid com primeira linha automática e segunda flexível: abrir respostas não redistribui a posição da introdução e do contato. Abaixo de 900 px, uma coluna; abaixo de 700 px, padding 36/40 px.

H2 42–64 px, 32–44 px no celular. Perguntas 20–27 px, 19 px no celular. Respostas 18–20 px, 17 px no celular. Summary ocupa toda a linha, com mínimo de 76 px, 68 px no celular. Respostas podem crescer naturalmente; não existe altura máxima ou rolagem interna na seção.

Cada item é details/summary nativo, com h3 no summary. A primeira resposta recebe open inicialmente; as demais começam fechadas. Não há grupo exclusivo: o visitante pode abrir todas ou fechar todas. O navegador gerencia expansão, sem duplicar aria-expanded. Conteúdo fechado fica oculto na árvore acessível. Ícones Plus/Minus e Question são importações individuais da família Phosphor existente. Cinco perguntas e respostas vivem em `FAQ`, no arquivo de conteúdo.

Um IntersectionObserver observa título, cinco itens e contato; threshold 0,15, margem inferior -4%, remoção de cada alvo após a entrada. Opacidade e deslocamento máximo de 5 px durante 500 ms; respostas abrem com opacidade em 240 ms. Contorno e indicadores usam o tempo global de 260 ms. Foco ou pointerdown registra data-interacted permanentemente durante a visita e encerra a entrada do item, impedindo reinício ao perder foco. A altura muda apenas ao abrir/fechar, sem interpolação por frame. Preferência reduce elimina animações e transições. Nenhuma nova dependência, fonte ou imagem.

Cabeçalho usa o rótulo curto Dúvidas; menu móvel usa Perguntas frequentes como quinta entrada, antes de Contato. A âncora `#perguntas` funciona também no carregamento direto. O botão Converse com a WinfraBR abre o contato existente e recupera o foco ao fechar.

## Sexta seção — Contato e rodapé

Referência `docs/reference/06-contato.png`. Bege, título Manrope 400 em 46–72 px, apoio 18–22 px, duas colunas iguais com intervalo 48–104 px e largura máxima 1600 px. Padding vertical 44/48 px. A altura mínima considera a janela menos o cabeçalho e os 220 px mínimos do rodapé. O conteúdo cresce naturalmente em janelas baixas. Abaixo de 900 px, coluna única; abaixo de 700 px, padding 36 px, título 36–48 px, apoio 17 px e altura natural.

Botão `#contact-start` com contorno de 1,5 px, quatro marcadores, texto 28–48 px e altura mínima 124 px. No celular, texto 22–32 px, altura mínima 84 px e espaçamento suficiente para a seta. Hover/foco preenchem com azul; texto/seta brancos. Reaproveita ArrowUpRight e Phone existentes e `/assets/annotation.webp`; nenhuma imagem ou dependência nova. Telefone vem de CONTACT, com link tel e nome acessível explícito. Nenhuma chamada é feita automaticamente.

Um IntersectionObserver acompanha apenas título e convite, threshold 0,15 e margem inferior -4%. Remove alvos após a primeira entrada e desconecta ao desmontar. Entrada 550 ms/5 px, contorno 650 ms com atraso de 120 ms, anotação 500 ms. Estado persistente data-interacted encerra animações do convite no foco/toque, evitando repetição ao sair do controle. Movimento reduzido herda animation none e transições em 0 s.

O item Contato no cabeçalho e no menu passa a ser âncora para `#contato`; o carregamento direto é suportado. O convite Conte seu projeto abre o briefing; os CTAs de projeto da abertura, mão, clientes e processo também. Apresentação, perguntas e menu conservam o painel telefônico. Fechar devolve foco ao acionador. Rodapé fora do main, com landmark nativo footer, três colunas a partir de 1000 px, duas abaixo e uma abaixo de 600 px. Links do rodapé em grade de duas colunas, com alvos de pelo menos 44 px. Voltar ao topo e a marca apontam a `#inicio`, agora focável programaticamente, sem incluir nova parada de Tab. Ano obtido da data local, sem chamadas externas.

## Briefing — prévia local

Dialog nativo separado do menu/telefone. App mantém um único panel ativo; InfoDialog recebe null quando o briefing está aberto. Os cinco CTAs da abertura, mão, clientes, processo e seção de contato abrem briefing; apresentação, perguntas e menu conservam contato telefônico. Cada fechamento restaura o foco no acionador.

Desktop: largura até 1240 px, margens mínimas de 24 px, altura máxima da janela dinâmica menos 48 px, rolagem interna e cabeçalho sticky. Duas colunas 0,94fr/1,06fr com gap 48 px; título 36–50 px, descrição 19 px, opções 20 px, campos 18 px. Abaixo de 900 px, uma coluna, margem 16 px e título 32–40 px. Abaixo de 600 px, largura 100vw e altura 100dvh, título 32 px (30 em 320 px), campos 17 px e padding 20 px (16 em 320 px). Nenhum input tem fonte menor que 16 px. Opções e ações têm pelo menos 44 px.

Progresso em ol de três itens, aria-current step e indicação textual de etapas concluídas. Não são botões de navegação. Etapa 1 usa fieldset/legend e seis radios nativos. Etapa 2 usa textarea required/maxLength 2000, contador discreto e descrição. Etapa 3 usa input text required/maxLength 120 e email required/maxLength 254, inputMode email. Revisão usa dl, texto React escapado e white-space pre-wrap/overflow-wrap anywhere para preservar quebras e suportar palavras longas. O resumo da etapa 3 é limitado visualmente a três linhas; a revisão mostra todo o contexto.

Form com noValidate e onSubmit preventDefault; validação local define aria-invalid, mensagens role alert e aria-describedby por campo. O primeiro erro recebe foco e é posicionado na área visível. O e-mail é validado somente por formato simples, sem consulta externa. Labels permanecem visíveis e os dados de teste não são valores iniciais.

Draft e step ficam no componente mantido montado; fechar não apaga nem troca o passo. O serviço inicial é aplicado apenas na primeira abertura. Avançar/Voltar monta o conteúdo do passo com key e move o foco para h2, sem mover o foco a cada digitação. Editar briefing retorna à primeira etapa com os campos preenchidos. Recarregar reinicia o estado. Sem storage, cookies, envio ou respostas na URL. O nome e o e-mail são apresentados sem espaços nas extremidades na revisão.

Dialog modal deixa o fundo inerte. Escape, Fechar, Voltar ao site e Fechar prévia encerram. Clique no backdrop só fecha se o pointerdown também ocorreu fora, evitando fechar ao arrastar texto desde um campo. Ciclo explícito de Tab/Shift+Tab considera um único radio ativo por grupo. Scrollbar-gutter stable no documento/painel evita mudanças de largura; a posição da página é preservada ao abrir/fechar. A rolagem interna é natural, com cabeçalho fixo dentro do painel e ações alcançáveis até em contexto longo.

Entrada do painel 220 ms, mudança de etapa 300 ms com opacidade e até 5 px. Interação cancela permanentemente a entrada daquela etapa até a próxima navegação. Tempos de hover 260 ms; preferência reduce elimina animações/transições. Sem timer, loop ou biblioteca nova. ArrowLeft é uma importação individual da família Phosphor já instalada; todos os outros assets são reutilizados.

Evidência atual do briefing em `docs/qa/briefing-v18/`; fontes de composição em `docs/reference/briefing/`; backup em `docs/revisions/antes-briefing-v18.zip`. Registros das seis seções continuam preservados nas pastas das revisões anteriores.

## Entrega e validação

Revisão geral atual em `docs/qa/general-v19/` e `docs/REVISAO-GERAL.md`. InfoDialog aplica scrollTop 0 antes de focar o título a cada abertura/troca de painel. O padding original foi distribuído entre cabeçalho e conteúdo, usando --dialog-top, --dialog-inline e --dialog-bottom. Cabeçalho sticky com fundo opaco e linha interna preserva marca/Fechar durante a rolagem; scroll-padding-top reserva sua altura na navegação por teclado. Nenhuma dependência, fonte ou asset novo. O briefing continua retomando seu passo ao reabrir; sua regra de rascunho não mudou.

Servidor local somente em loopback, com porta explícita. Build em `dist/client`; infraestrutura de publicação preservada e inativa. Evidência atual em `docs/qa/briefing-v18/`, no Brave/Pessoal do usuário. Contato em `docs/qa/contact-v17/`. Perguntas em `docs/qa/faq-v16/`, apresentação em `docs/qa/about-v15/`, processo em `docs/qa/process-v14/`, movimento dos clientes em `docs/qa/clients-motion-v13/`, layout em `docs/qa/clients-v12/`. Auditoria funcional anterior em `docs/AUDITORIA-BRAVE.md`. `design-qa.md` registra comparação, correções e limites dos testes. Separar a janela real com DPR 1,5 dos testes com override de viewport e DPR próximo de 1.

Verificação da regressão: `scripts/verify-layout-captures.mjs` usa medidas DOM exportadas pelo navegador e o canal alpha da imagem. Exige margem de 8 px entre fotografia visível e caixas dos textos, ausência de colisão com o quadro e ausência de overflow horizontal. Quando há medidas de layout, exige página e faixa bege na largura do viewport, com margem lateral limitada. Entrada sem amostras falha. Não usar o retângulo transparente da foto como evidência de colisão. As medidas precisam ser atualizadas após alterações no layout; conferir os valores reais de innerWidth, innerHeight e DPR, não apenas o tamanho solicitado à ferramenta.

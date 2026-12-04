# Especificações — site WinfraBR

## Protótipo final aprovado — 28/11/2026

A versão aprovada foi integrada à entrada principal de `otica/`: http://127.0.0.1:4396/otica/?motion=full. Inclui capa editorial, clientes Em construção, soluções claras e método da revisão v3, com as outras seções e o briefing preservados. A barra de comparação foi retirada da página final. Prévia local, sem envio ou publicação. Implementação e validação atuais em `otica/README.md` e `otica/qa/integracao-final/REVISAO.md`; os registros abaixo descrevem as revisões anteriores.

## Movimento e cenas 3D de 20/11/2026

As cenas da estação e das quatro soluções usam geometria local, texturas compartilhadas e renderização WebGL com alternativa em Canvas. A cena Gesto humano usa uma imagem inicial e um giro modelado para o site, carregado quando a cena está visível e o movimento está ativo. A abertura, as seções e o briefing respeitam a preferência de movimento do sistema. O cabeçalho permite mudar essa escolha. Durante a revisão local, `?motion=full` abre com animações e `&cena=gesto` seleciona a mão.

As imagens de revisão e a gravação da estação estão em `docs/qa/movimento-20261120/`. O roteiro do briefing cobre validação, edição, foco, rascunho e ausência de envio ou gravação em armazenamento do navegador.

## Reformulação geral de 17/11/2026

A navegação compartilhada usa NAVIGATION em src/content.js. O destino #o-que-fazemos agora identifica a seleção das quatro soluções. O estado da escolha alimenta a cena da abertura, a explicação de serviço e a primeira abertura do briefing. Medidas e capturas atuais estão em docs/qa/reformulacao-geral-20261117/.

Estado vigente: revisão 23. IDEIA em movimento substitui o convite anterior na seção Contato. Preservados Teclas de clareza, Construir juntos, Construção em perspectiva sem play, clientes, abertura, rodapé e briefing de prévia. Validação visual da integração no Brave e no celular pendente; evidência técnica em docs/qa/contact-idea-v23/.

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
- `src/components/FaqSection.jsx` e `.css`: quinta seção, cinco teclas em tablist, resposta exclusiva, navegação por teclado, animações leves e contato existente.
- `src/components/ContactSection.jsx` e `.css`: sexta seção IDEIA em movimento, CTA para briefing e telefone; rodapé preservado.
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

Revisão 22: Teclas de clareza. Origem em `../referencias/antes-de-comecar-prototipo`. Seção mantém `#perguntas`, `#faq-title` e `#faq-contact`. Estilos isolados pelo prefixo `fk-`. Shell de até 1180px, padding 44/40/28px; h2 de 36–54px, perguntas 26–39px e respostas 18–24px. Abaixo de 700px: padding 28/20/24px, conteúdo em coluna, teclas em duas colunas e base decorativa oculta.

Cinco painéis ocupam a mesma célula de grid; a altura do maior preserva a posição do seletor. Os inativos recebem visibility hidden, inert e aria-hidden. Cada botão de assunto é uma tab com aria-controls, aria-selected e nome acessível; a resposta usa tabpanel e aria-labelledby. Somente a tecla selecionada participa de Tab. Setas navegam circularmente e movem foco; Home/End selecionam os extremos. Perguntas continuam h3 e não mudam o texto aprovado.

Pressão visual de 4px no desktop e 2px no celular; hover discreto somente em ponteiro preciso. Entrada das respostas de 200ms reutiliza content-arrive; transições usam --hover-time. Movimento reduzido herda os tokens estáticos globais. Não há timer, autoplay, nova dependência ou motor 3D. Três WebP decorativos totalizam 142938 bytes, carregados de public/assets/faq, com originais em docs/assets/faq.

O botão de contato reutiliza onContact e o painel existente; o fechamento conserva o retorno de foco do App. O conteúdo de FAQ só ganhou os rótulos topic. Nenhuma alteração em briefing, persistência ou envio. Testes DOM e build concluídos; layout, movimento observado e celular no Brave permanecem sem validação nesta revisão.

## Sexta seção — Contato e rodapé

Revisão 23. ContactSection recebe onContact e motionPreview, preservando #contato, #contact-title, #contact-start e #contact-phone. Título h2: “Tem uma ideia? Vamos construir.”. Prefixo de estilo ci- limita as mudanças à nova composição. Shell máximo 1536px; grade 1,38fr/1fr com gap 4,5%. Título 48–100px, apoio 20–33px e CTA 19–30px, adaptados à largura do container. Até 800px, uma coluna, padding lateral 24px, título 38–64px, apoio/CTA de 18px e ilustração em largura responsiva.

CTA reutiliza primary-cta e aponta para o briefing já montado no App. Telefone vem de CONTACT, sem novo destino. A imagem /assets/contact-idea.webp é a mesma do protótipo escolhido, 2172×724, alpha e 154222 bytes, com loading lazy, decoding async e proporção reservada. Original em docs/assets/contact/idea-source.png. Orçamento da imagem: 160KiB.

IntersectionObserver com threshold 0,12 marca entrada única e desconecta. Acomodação das letras: 950ms, 14px e 0,35 grau; começa somente após entrada e carregamento. Pointermove em mouse preciso agenda um único requestAnimationFrame; posição limitada a 2,5px/2px e rotação de 0,25 grau. Saída do ponteiro, desmontagem ou mudança para movimento reduzido cancelam o frame e restauram a transformação. Sem loop ou biblioteca 3D. Texto do título reutiliza a entrada global de 5px. Os controles não recebem animação de entrada.

SiteFooter e todas as suas regras de estilo foram preservados, incluindo navegação de seis seções, logo, ano e Voltar ao topo. Não há alteração do briefing ou de suas regras de dados. Testes DOM confirmam callback, telefone, redução de movimento, imagem e preservação de fontes; capturas do Brave e QA visual móvel permanecem pendentes.

## Briefing — prévia local

Revisão 24: Fichas de possibilidades integrada em BriefingDialog, preservando sua API open/service/onClose. App passa também motionPreview. O dialog nativo continua separado do menu/telefone. Os cinco CTAs existentes abrem o briefing; fechar restaura foco e posição da página. A superfície ocupa a janela e rola internamente; Fechar permanece no cabeçalho.

Primeira etapa desktop: canvas de largura min(100%,150svh,1536px), proporção 3:2. Seis fichas sobre bandeja raster, título à esquerda e apoio à direita. Artes WebP totalizam 19.926 bytes e só montam ao abrir o diálogo. Abaixo de 901 px, layout em fluxo; três colunas no tablet e duas até 520 px. Cards de 208–218 px, textos de 14–16 px e seleção toda azul para evitar perda de contraste. Campos têm fonte mínima de 16 px. Etapas posteriores: grade 44%/49%, gap 7%; leitura em uma coluna abaixo de 901 px.

Progresso em nav/ol com botões, aria-current step e etapas futuras desabilitadas. A prévia aparece no progresso após alcançada. Retornar é livre; avançar valida todas as etapas anteriores e foca o primeiro erro. Necessidade usa radios nativos em fieldset/legend; contexto usa textarea de até 2000 caracteres; contato contém nome/e-mail com limites de 120/254. Form previne submit e valida localmente. Revisão usa dl, texto escapado e quebra de palavras. Cada campo tem uma ação Editar.

Draft/step ficam em memória no componente montado. O serviço inicial só preenche a primeira abertura. Fechar não apaga nem altera respostas. Recarregar reinicia. Sem storage, cookies, envio ou respostas na URL. Copiar resumo usa clipboard apenas por clique; o telefone só aciona ligação se o visitante escolher.

CSS: entrada das fichas em 950 ms com atraso de 80 ms por ficha; mudança de etapa em 600 ms; hover/seleção em até 600 ms; confirmação da seleção em 350 ms. Sem loop ou biblioteca de animação. Preferência do sistema define o estado inicial, salvo motionPreview de desenvolvimento ou movimento=on na URL. Ativar/pausar no cabeçalho é uma escolha explícita em memória, restrita ao briefing; o CSS global de movimento reduzido mantém as demais seções protegidas. Tab/Shift+Tab ficam no dialog; Escape fecha; o primeiro erro recebe foco.

Fonte visual, comparação e testes: docs/qa/briefing-fichas-v24. Backup: docs/revisions/briefing-fichas-v24-before. Registros v18 e v19 são históricos. Navegador interno autorizado após falha do Brave; sem comprovação em aparelho físico.

## Entrega e validação

Revisão geral atual em `docs/qa/general-v19/` e `docs/REVISAO-GERAL.md`. InfoDialog aplica scrollTop 0 antes de focar o título a cada abertura/troca de painel. O padding original foi distribuído entre cabeçalho e conteúdo, usando --dialog-top, --dialog-inline e --dialog-bottom. Cabeçalho sticky com fundo opaco e linha interna preserva marca/Fechar durante a rolagem; scroll-padding-top reserva sua altura na navegação por teclado. Nenhuma dependência, fonte ou asset novo. O briefing continua retomando seu passo ao reabrir; sua regra de rascunho não mudou.

Servidor local somente em loopback, com porta explícita. Build em `dist/client`; infraestrutura de publicação preservada e inativa. Evidência atual em `docs/qa/briefing-v18/`, no Brave/Pessoal do usuário. Contato em `docs/qa/contact-v17/`. Perguntas em `docs/qa/faq-v16/`, apresentação em `docs/qa/about-v15/`, processo em `docs/qa/process-v14/`, movimento dos clientes em `docs/qa/clients-motion-v13/`, layout em `docs/qa/clients-v12/`. Auditoria funcional anterior em `docs/AUDITORIA-BRAVE.md`. `design-qa.md` registra comparação, correções e limites dos testes. Separar a janela real com DPR 1,5 dos testes com override de viewport e DPR próximo de 1.

Verificação da regressão: `scripts/verify-layout-captures.mjs` usa medidas DOM exportadas pelo navegador e o canal alpha da imagem. Exige margem de 8 px entre fotografia visível e caixas dos textos, ausência de colisão com o quadro e ausência de overflow horizontal. Quando há medidas de layout, exige página e faixa bege na largura do viewport, com margem lateral limitada. Entrada sem amostras falha. Não usar o retângulo transparente da foto como evidência de colisão. As medidas precisam ser atualizadas após alterações no layout; conferir os valores reais de innerWidth, innerHeight e DPR, não apenas o tamanho solicitado à ferramenta.

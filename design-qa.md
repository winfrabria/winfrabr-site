# QA visual — site WinfraBR

## Reformulação geral de 17/11/2026

A prévia integrada na porta 4173 foi revisada no Brave/Pessoal. O cabeçalho, a página e o quadro da abertura passaram nas 11 larguras de 320 a 2560 px, após ajustar o menu no menor formato. O percurso incluiu seleção de solução, navegação por teclado, etapas do processo, princípios, FAQ, validação de campos, edição e retomada do briefing. Os tamanhos móveis foram simulados. Build, quatro testes de empacotamento e os limites de recursos passaram. Capturas e verificações em docs/qa/reformulacao-geral-20261117/.

## Resultado atual — revisão 23, IDEIA em movimento integrada

**final result: blocked**

Integração concluída após o usuário escolher “pode ser esse aqui IDEIA em movimento”. Fonte exata: ../referencias/contato-prototipos/?proposta=ideia; mock selecionado em docs/qa/contact-idea-v23/referencia-selecionada.png (1536×1024). Prévia integrada: http://127.0.0.1:4173/#contato.

Build, quatro testes de empacotamento e todos os limites passaram. JavaScript: 91710 bytes gzip; CSS: 12280 bytes gzip, dentro dos limites existentes. Asset IDEIA: 154222 bytes, carregamento lazy. Nenhuma dependência nova. Medição em docs/performance-build.json.

docs/qa/contact-idea-v23/integration-results.json registra teste em DOM simulado: âncora/h2, callback do CTA, destino do telefone, resposta ao ponteiro e remoção ao reduzir movimento, imagem exata preservada, HTTP 200, rodapé JSX/CSS idêntico e alterações de src restritas a ContactSection.jsx, ContactSection.css e à passagem de motionPreview no App. Briefing e demais seções não mudaram.

Não houve nova tentativa de captura nesta revisão: a captura da prévia no Brave já havia falhado, incluindo a recuperação, com “FrameArrived timed out: timed out waiting on channel”. Não há screenshot integrado, viewport CSS/DPR confirmado ou comparação conjunta. Preferência do usuário por avaliar a prévia local no Brave foi preservada, sem navegador substituto.

Fidelidade pendente: conferir tipografia e quebra de linhas, espaçamento, junção do piso bege ao rodapé, contraste, alpha dos assets e conteúdo no desktop/mobile. Texto e paleta estão codificados conforme a escolha, mas isso não é prova visual. Animações renderizadas, teclado/modal nativo, celular e FPS permanecem sem nova validação. Não declarar passed visual nem publicação.

## Histórico — revisão 22, Teclas de clareza integradas

**final result: blocked (validação visual); integração de código concluída por autorização explícita do usuário.**

O usuário autorizou “pode coloca entao e vamos para proxima tela” após a redução do protótipo. A direção compacta foi integrada em FaqSection, mantendo os textos e o contato do site. Fonte: `../referencias/antes-de-comecar-prototipo`. Prévia: http://127.0.0.1:4173/#perguntas.

Build e quatro testes de empacotamento passaram. Todos os orçamentos passaram: JS 91635 bytes gzip; CSS 12288 bytes gzip (no limite existente); três WebP do FAQ 142938 bytes. Nenhuma dependência nova. Evidência de tamanho em `docs/performance-build.json`.

`docs/qa/faq-keys-v22/smoke-result.json` registra teste DOM das cinco seleções, seis movimentos por teclado com foco, estados ARIA/inert, callback do contato, arquivos de imagem e HTTP 200 da prévia. Comparação SHA256 confirma que apenas FaqSection.jsx, FaqSection.css e content.js mudaram entre os arquivos src registrados; briefing e demais seções preservados.

Não houve captura ou interação visual nesta revisão. O Brave apresentou timeouts de captura e o usuário interrompeu o Computer Use na revisão anterior. Comparação lado a lado, layout móvel e movimento observado continuam pendentes. Teste DOM não mede layout nem FPS; não declarar aprovação visual, aparelho físico ou leitor de tela. A integração não foi publicada e não envia dados.

## Histórico — revisão 21, Construir juntos integrado

**final result: passed**

O usuário autorizou integrar a versão refinada à seção A WinfraBR. Referência: `../referencias/a-winfra-prototipos/src/TogetherRefined.jsx` e `TogetherRefined.css`, na rota local `http://127.0.0.1:4178/?proposta=juntos&limpo=1&motion=off`. Captura de aprovação preservada em `docs/qa/about-together-v21/prototipo-refinado.png`. Implementação: `http://127.0.0.1:4173/?motion=full#a-winfra`.

### Comparação visual

Fonte e implementação foram abertas juntas no Brave/Pessoal do usuário, no comparador `docs/qa/about-together-v21/compare.html`. Ambas com conteúdo CSS de 1536 px de largura e cards fechados. Captura conjunta: `comparison-desktop.png`, 1707×759 pixels. Escala uniforme aproximada de 0,448; DPR real informado 1,5. O cabeçalho sticky do site foi excluído do enquadramento da comparação por deslocamento do iframe, sem modificar o layout da aplicação. A visão integrada com cabeçalho está em `integrated-overview.png`.

Altura medida da seção: 1343,53 px no protótipo e 1344,25 px na integração. A diferença inferior a 1 px é esperada pela borda de separação adicionada ao site e arredondamento. Não houve diferença P0/P1/P2 na comparação. A renderização natural dos cards e dos controles foi inspecionada em `desktop-cards.png`, capturada na aba principal sem redução, para avaliar tipografia/foco legíveis além da visão geral.

As cinco superfícies foram conferidas: **tipografia** Manrope 400 e hierarquia visual preservadas, com h2/h3/h4 semânticos; **espaçamento** e dimensões equivalentes ao refinamento, respeitando o cabeçalho; **cores** mantidas nos tokens da marca; **imagens** idênticas ao asset aprovado, sem recorte adicional das mãos ou nova compressão; **conteúdo** dos cards e da apresentação preservado. A mudança de botão secundário para âncora real é deliberada: leva à seção já existente, em vez do painel demonstrativo do protótipo.

### Validação no navegador

- Brave do usuário: 1707×815 CSS, DPR 1,5. A seção começa em aproximadamente 87,8 px, alinhada abaixo do cabeçalho de 88 px.
- Cards: abertura por clique e Enter, fechamento por Espaço e exclusão mútua. Conteúdo oculto não fica disponível na árvore de leitura até expandir.
- CTA abre o contato existente. Escape fecha e devolve o foco a `about-contact`. Nenhuma ligação ou mensagem realizada.
- Link do processo atualiza `#como-trabalhamos` e move o foco ao destino. O CTA dessa seção continua abrindo o briefing de prévia; somente sua abertura foi repetida nesta rodada, sem preencher ou enviar dados.
- Menu móvel em 390 px abre e fecha normalmente. Ao escolher A WinfraBR, foco retorna ao destino e a seção fica em 70,3 px, abaixo do cabeçalho de 70 px. Cards e contato também operaram nessa largura. Captura: `mobile-contact.png`.
- 320, 390, 768, 1024, 1536 e 1920 px efetivos: sem overflow horizontal da página, sem texto transbordando na seção e sem imagem quebrada. Alvos de pelo menos 44 px. Registro: `responsive.json`.
- Movimento normal: transições de entrada de 700/800 ms e imagem de 850 ms. Interação real com a arte atualizou os deslocamentos para cerca de +2,15/−1,10 px; sair restaurou 0/0. Sem loop em repouso.
- Movimento reduzido real do sistema respeitado na URL padrão: `data-motion=off`, transição da imagem em 0 s e controles funcionais. `motion=full` é um modo de inspeção exclusivo de desenvolvimento.
- Nenhum erro/aviso com origem no site na consulta final. O log também continha um erro de script de uma extensão `chrome-extension://`; foi separado dos erros da aplicação e não motivou alteração em extensão do usuário.

### Build, preservação e limites

Build e quatro testes do runtime passaram. Orçamentos passaram: JS gzip 91.498 bytes de 92.160; CSS gzip 12.103 de 12.288; nova arte 36.054 de 49.152. Esses números são tamanhos de artefatos, não um benchmark de desempenho.

Hashes dos arquivos de fonte fora de AboutSection e da chamada em App foram comparados: `preserved-source-before.json` e `preserved-source-result.json`. A alteração em App apenas passa a preferência de movimento ao componente. Backup dos arquivos alterados em `docs/revisions/about-together-v21-before/`.

Não houve publicação, mudança de backend ou envio de dados. Os formatos móveis foram simulados no Brave; não são testes em celular físico. Não foi repetida uma auditoria completa das demais seções. Nenhuma pendência P0/P1/P2 identificada no escopo integrado.

### Checklist

- [x] Integrar a direção escolhida à quarta seção.
- [x] Preservar âncoras, hierarquia, contato e processo reais.
- [x] Comparar com o protótipo no mesmo enquadramento.
- [x] Testar cards, teclado, menu móvel e movimentos.
- [x] Executar build, testes e orçamento; manter prévia no Brave.

## Histórico anterior

Resultado atual: décima nona iteração, revisão geral após a aprovação do briefing. Evidência em `docs/qa/general-v19/`; relatório por área em `docs/REVISAO-GERAL.md`. Corrigida a rolagem herdada entre menu/telefone e mantido Fechar visível ao rolar. Seções, briefing, teclado, animações e larguras de 320 a 2560 px verificados no Brave do usuário. Tamanhos de celular/tablet são simulados; não houve validação em dispositivos físicos. Os registros das revisões anteriores são históricos.

## Fontes e normalização

Fonte: docs/reference/01-abertura-aprovada.png, prancha 1672×941. Recortes de conteúdo para comparação: docs/reference/desktop.png (1218×833) e mobile.png (360×833). Implementação em http://127.0.0.1:4173/, navegador integrado, viewports CSS correspondentes, captura em 1×.

## Primeira comparação

Evidências: docs/qa/comparison-desktop-v1.jpg e docs/qa/comparison-mobile-v1.jpg. Referência à esquerda, implementação à direita. Nenhuma moldura de dispositivo ou borda da prancha foi implementada.

- P1 — Enquadramento da logo cortava parte do R final. Correção: medir o alpha do arquivo oficial (bbox x118–1482 em 1600 px) e usar escala 117,2% e offset -8,64% no enquadramento CSS, sem alterar o arquivo.
- P2 — Título ficava mais fino que a referência e texto mobile quebrava em duas linhas. Correção: peso 600, ajustes de tamanho e espaçamento; descrição mobile ~22 px em 360 px.
- P2 — Margens e posição da cena mobile diferiam do recorte aprovado. Correção: cabeçalho de 70 px, margens de 20 px e cena deslocada para corresponder à composição.
- Cor: o azul oficial #315DF4 é intencional; os PNGs gerados têm pequenas variações cromáticas que não devem substituir o token.
- Imagem: mão gerada separadamente preserva pose, enquadramento e tratamento em preto e branco; não é extração pixel a pixel do raster inteiro. O controle na mão usa HTML e alvo de toque maior que o desenho.

As correções foram recapturadas e conferidas nas comparações finais abaixo.

## Segunda iteração

- Logo corrigida no desktop e celular; tipografia e hierarquia mobile mais próximas da referência.
- P2 — O Tab no último controle podia sair do painel para o chrome do navegador. Foi adicionado ciclo explícito de Tab/Shift+Tab; Escape e restauração do foco já funcionavam e serão retestados.
- A cópia foi validada por colagem em textarea local de QA: `(34) 99936-7010`. A leitura do clipboard pelo wrapper do navegador retornava vazio, então não foi usada como prova de falha da aplicação.
- Ajustes finais: rodapé desktop em duas linhas, espaçamento do CTA e largura tipográfica da descrição mobile.

## Primeira entrega — 13/11/2026 — substituída pela correção abaixo

Evidências finais: `docs/qa/comparison-desktop-final.jpg` (1218×833 por lado) e `docs/qa/comparison-mobile-final.jpg` (360×833 por lado), sempre referência à esquerda. Capturas sem referência: `desktop-final.jpg`, `mobile-final.jpg` e `primeira-tela-desktop-mobile.jpg`. Menu: `menu-mobile-final.jpg`.

A primeira avaliação não identificou problemas P0, P1 ou P2 nas capturas selecionadas, mas o feedback seguinte e a reprodução em 1366×768 e 1920×900 comprovaram uma colisão da mão com o título. Essa avaliação foi reaberta. Diferenças intencionais que permanecem: mão gerada separadamente, tipografia local Arial/Helvetica, alvo de toque mínimo de 44 px e token oficial #315DF4. Não há alegação de equivalência pixel a pixel.

### Verificações concluídas

- Desktop 1218×833 e 1440×960, janela baixa de aproximadamente 1280×720; celular 320×740, 360×833, 390×844; tablet 768×1024. Layout sem rolagem horizontal nas medidas verificadas. Abaixo de 1024 px usa composição empilhada. Em telas baixas, a página rola naturalmente.
- Menu desktop e mobile, resumos de serviços/processo, CTA principal e botão entre os dedos abrem os painéis corretos. Menu mobile ocupa a largura disponível, sem a restrição padrão do dialog nativo.
- Escape fecha, foco volta ao acionador, Tab e Shift+Tab permanecem no dialog; bloqueio de rolagem do fundo, fechamento pelo botão e clique externo conferidos.
- Copiar número confirmado por colagem em textarea local: (34) 99936-7010. Link de chamada contém tel:+5534999367010; nenhuma ligação foi efetuada.
- Preferência real do navegador de teste: movimento reduzido. Na URL padrão, animação da mão = none, transição da cena = 0s e deslocamentos = 0.
- Movimento completo conferido com override exclusivamente de desenvolvimento `?motion=full`: entrada da mão de 680 ms em um ciclo, entrada do quadro e anotação; deslocamento responde ao ponteiro, limitado a 4×3 px. Sem loop de animação permanente. O override não é habilitável no build de produção.
- Console local sem erros ou avisos nas consultas realizadas.
- Build de produção, quatro testes do modelo de empacotamento e orçamento de assets passaram. JavaScript gzip: 68.203 bytes; CSS gzip: 3.585 bytes; mão 800 px: 69.594 bytes; mão maior: 132.934 bytes. Medições em `docs/performance-build.json`.

### Limites desta validação

Não foram medidos Core Web Vitals de campo, rede móvel real ou desempenho em celular físico. O peso dos arquivos não substitui essas medições. Não há backend, envio de formulário ou publicação. As demais seções permanecem para as próximas etapas.

## Terceira iteração — correção de layout e movimento

### Problemas reproduzidos e causas

- P1: mão sobre o título em janelas largas/baixas. Evidências: `docs/qa/bug-before-1366.jpg` e `bug-before-1920.jpg`. O título crescia com a largura da janela enquanto a mão era reduzida pela altura; o mínimo independente de 520 px e o deslocamento negativo em telas baixas agravavam a colisão.
- P2: mão, quadro e anotação entravam com transforms e atrasos separados. O movimento ao ponteiro mantinha a cena em uma transformação fracionária, inclusive os textos da interface.

### Correções implementadas

Contêiner centralizado com limite proporcional, tipografia e cena dimensionadas pela mesma largura em cqw. Removidos os limites de altura da mão e o ajuste negativo para notebook baixo. Cena em 28% da largura, com espaço de segurança para o título. Composição empilhada abaixo de 1120 px; rolagem vertical natural quando a altura não comporta a composição.

Uma única entrada de 600 ms/12 px no ancestral da mão, quadro e anotação. Carregamento da imagem sincroniza a entrada; o título e o CTA principal ficam estáticos. Sem parallax, pointermove, animações individuais dos elementos da cena ou transform persistente depois da entrada.

### Evidências e verificações da versão corrigida

- Comparações com a referência: `docs/qa/comparison-desktop-corrected.jpg` e `comparison-mobile-corrected.jpg`, inspecionadas lado a lado. Foram preservadas a hierarquia, identidade, conteúdo e direção fotográfica. Há ajuste intencional do enquadramento para garantir separação entre foto e texto.
- Normalização: viewports CSS 1218×833 e 360×833. A captura desktop veio em 1218×833. Com scrollbar clássico, o navegador retornou a captura mobile uniformemente reduzida para 345×799; a comparação foi normalizada para 360×833. Originais preservados. Não confundir essa escala do raster com a escala do CSS.
- 14 combinações verificadas: 320×740, 360×833, 390×844, 638×684, 768×1024, 1024×768, 1119×768, 1120×768, 1218×833, 1280×600, 1366×768, 1440×900, 1920×900 e 2560×1080.
- `docs/qa/layout-checks.json`: medidas DOM reais. `layout-results.json`: todos passaram na ausência de overflow horizontal, colisão com o quadro e presença de pixels opacos da mão dentro da margem de 8 px em torno dos textos. O script usa o alpha da foto, não seu retângulo transparente. Capturas-chave também foram inspecionadas visualmente.
- A primeira rodada dessa correção ainda encontrou proximidade excessiva em 1366 e 1101 px; foi corrigida antes da rodada final, com deslocamento da cena e revisão do breakpoint. Não foi tratada como aprovada.
- Entrada observada no navegador em estado intermediário: mão, quadro e anotação com a mesma opacidade e deslocamento; título estático. Estilos computados: uma animação de 0,6 s/um ciclo no conjunto; nenhuma animação individual na mão, quadro, anotação ou h1. Ao final, transform = none.
- URL padrão respeitou a preferência real de movimento reduzido: cena e título com animation = none e transform = none. Registro: `motion-reduced.json`. O modo de inspeção completo continua exclusivamente de desenvolvimento.
- Menu mobile → contato, botão da cena → contato, Escape, retorno ao acionador e ciclo Tab/Shift+Tab retestados. Painel de contato em 320 px legível e utilizável; captura `corrected-contact-320.jpg`. Nenhuma chamada foi efetuada.
- Console sem erros/avisos nas consultas realizadas. Build e orçamento atual passaram: JS 67.895 bytes gzip, CSS 3.370 bytes gzip. Imagens mantidas em 69.594 e 132.934 bytes.

Não foram encontrados problemas P0/P1/P2 nos cenários corrigidos verificados. Sem validação em celular físico ou medições de campo. A avaliação visual pelo usuário continua pendente.

## Quarta iteração — espaço excessivo em monitor largo

O usuário enviou uma captura de 2555×1226, com conteúdo estreito no centro e margens laterais excessivas. A terceira iteração tinha eliminado as colisões, mas `max-width: clamp(1120px, 145svh, 1800px)` restringia o uso da largura. Ausência de colisão não bastava para aprovar a distribuição visual.

### Correção

Página fluida, sem o limite vinculado à altura. Margem desktop de 3,5%, entre 28 e 96 px; cabeçalho e faixa bege acompanham a largura disponível. Título e descrição podem crescer em monitores grandes. A mão fica centralizada em 52%, com tamanho uniforme limitado a 1070 px; a borda inferior recorta a foto conforme a proporção. A pequena interface também amplia seus textos e botão. Animação conjunta preservada.

### Evidências atuais

- Reprodução inicial da proporção enviada: viewport efetivo de 2323×1114 com DPR 1,1, margem de 398,7 px CSS antes e 81,3 px depois. Na rodada final normalizada em 2555×1226/DPR 1, margem de 89,4 px; cerca de 3,5% da largura. Não foi inferido o zoom do monitor do usuário pela aparência.
- Inspeção do resultado na captura `docs/qa/wide-monitor-fullpage.jpg`, 2555×1226, contra a imagem enviada pelo usuário. Comparação adicional de `wide-1218x833-fullpage.jpg` com `docs/reference/desktop.png` na mesma dimensão. Identidade e hierarquia mantidas; enquadramento da fotografia adaptado em monitores largos.
- A captura parcial do navegador apresentou escala inconsistente com DPR diferente de 1. Evidências finais usam captura completa e registram dimensões reais. Tentativas intermediárias com medidas diferentes das solicitadas não foram usadas para afirmar cobertura daquela resolução.
- Rodada final: 12 amostras DOM em `layout-wide-measurements.jsonl` e `layout-wide-checks.json`: 2555×1226, 3440×1440, 1920×900, 1366×768, 1280×600, 1218×833, 1120×768, 1119×768, 768×1024, 390×844, 360×833 e 320×740. DPR observado ~1. Os valores de clientWidth registram o espaço ocupado pelo scrollbar.
- Todos passaram: nenhuma colisão entre fotografia visível e texto dentro da margem de 8 px, nenhuma colisão com o quadro, nenhuma rolagem horizontal, página/faixa bege ocupando a largura disponível e margem lateral desktop dentro do limite. Resultado em `layout-wide-results.json`. Validação exige ao menos uma amostra; entrada vazia não é considerada aprovada.
- Menu mobile → contato → Escape e retorno de foco retestados. Movimento reduzido manteve animation = none e título sem transform. Console sem erros/avisos na consulta. Build e orçamento passaram: JS 67.881 bytes gzip; CSS 3.437 bytes gzip.

Não foram identificados P0/P1/P2 nos cenários atuais verificados. Essa verificação não equivale a teste em todos os dispositivos físicos; avaliação do usuário permanece pendente.

## Quinta iteração — escala e hierarquia no Brave real

O feedback do usuário reabriu a avaliação. Foi acessada sua aba existente no Brave/Pessoal, inicialmente em 1707×815 CSS e DPR 1,5. Evidência inicial: `docs/qa/brave/01-antes.jpg`. O título pesado, os textos de apoio ampliados e o recorte excessivo da mão estavam visíveis nessa condição real; a auditoria anterior no navegador integrado não bastava.

### Correções e resultado

Título regular, redução da logo e da tipografia secundária, altura do cabeçalho mais contida e mão dimensionada pela largura/altura disponíveis, com recorte inferior controlado. O título permanece estático; a cena entra em 950 ms com um realce curto, sem repetição. O painel de serviços também foi ajustado após reproduzir o CTA parcialmente cortado. Telefone clicável com alvo de 44 px no cenário de 320 px.

Navegação desktop, serviços → contato, processo → contato, CTA principal, botão da mão, menu móvel → contato, Escape, Fechar, retorno do foco, Tab/Shift+Tab e atalho Pular para o conteúdo foram verificados no Brave. A cópia exibiu sucesso após a Clipboard API resolver; leitura e colagem independentes ficaram limitadas pelo clipboard virtual da automação. Nenhuma ligação realizada.

Dez amostras finais passaram no verificador de colisão, margem e overflow, incluindo a janela real final de 1707×759/DPR 1,5, a altura original em override, notebooks, ponto de quebra, tablet e celulares de 390/320 px. Medidas: `docs/qa/brave/layout-checks.json`; resultado: `layout-results.json`. Captura principal: `15-abertura-final.jpg`. As mudanças na altura real após reset foram registradas, sem simular que todas as capturas tinham as mesmas condições.

Movimento reduzido conferido na URL padrão; entrada observada em andamento com `?motion=full`, exclusivo de desenvolvimento. Ao final, transform da cena = none, título = none e realce = 0. Overrides de viewport removidos. Console sem erros/avisos na consulta final. Build e orçamento passaram: JS 67.881 bytes gzip; CSS 3.502 bytes gzip. Relatório com capturas, notas por etapa e limites em `docs/AUDITORIA-BRAVE.md`.

Sem problemas bloqueantes identificados nos cenários descritos. A aprovação visual da equipe, os aparelhos físicos, leitores de tela e a confirmação independente da área de transferência não estão cobertos por esse resultado.

## Sexta iteração — tipografia e movimento sobre a composição aprovada

### Fonte visual e condições da comparação

O usuário aprovou a composição anterior e autorizou trocar a fonte e animar textos/logo. Fonte visual principal: `docs/qa/motion-v6/01-aprovada-antes.jpg`, capturada no início desta rodada na aba real do Brave. Implementação final: `docs/qa/motion-v6/11-desktop-final.jpg`. Ambas em viewport CSS 1707×759, DPR 1,5; arquivos de 1707×759 px. Estado inicial da página, painéis fechados e animações concluídas. Não houve redimensionamento dos arquivos na comparação.

Comparações conjuntas inspecionadas: `comparacao-desktop.jpg`, `comparacao-logo.png` e `comparacao-tipografia.png`, todas em `docs/qa/motion-v6/`. Fonte à esquerda, versão nova à direita. Os recortes permitem avaliar letras e marca sem depender da miniatura da tela inteira.

Comparação móvel: `docs/qa/brave/07-celular.jpg` e `docs/qa/motion-v6/07-celular.jpg`, montadas em `comparacao-mobile.jpg`. Ambas correspondem a 390×844 CSS, com scrollbar clássico e DPR próximo de 1; os rasters retornados têm 375×812 px. As duas imagens foram comparadas sem ampliação. A fonte anterior é referência de composição, não prova de funcionamento do código novo.

### Superfícies avaliadas

| Superfície | Resultado |
|---|---|
| Fonte e tipografia | Alteração intencional para Manrope local, título 500 e ajustes de tamanho/tracking. Três linhas preservadas em dez cenários; nenhuma quebra inesperada, truncamento ou transformação residual. Nome acessível do h1 permanece completo. |
| Espaçamento e composição | Posições, margens e enquadramento aprovados preservados. Pequenas diferenças de largura/altura vêm da fonte autorizada. O painel de serviços precisou de correção, descrita abaixo. |
| Cores e tokens | Branco, bege, preto e azul #315DF4 preservados. Hover/foco usam o azul existente; sem mudança de paleta. |
| Imagens e marca | Fotografia e conector mantidos. Logo oficial intacta, exibida em três janelas do mesmo raster; comparação focada não mostrou letras faltando, costuras visíveis ou deformação no repouso. |
| Texto e conteúdo | Oferta, título, CTA e informações de contato mantidos. Nenhuma nova promessa, seção ou projeto de cliente. |

### Iterações de correção

P2 — A fonte nova aumentou a altura do painel de serviços na janela real de 759 px. A primeira inspeção mostrou a ação final parcialmente fora da superfície (`04-servicos.jpg`, conteúdo 747 px versus área interna de 694 px). Foram ajustados padding, espaçamento das linhas e entrelinha dos títulos dos itens. A recaptura `06-servicos-corrigido.jpg` mostra a ação inteira; altura interna e conteúdo iguais a 706 px, ação terminando antes da borda inferior. A mudança foi reavaliada antes da aprovação técnica.

Na inspeção de movimento reduzido, o shorthand de animation interpretava backwards como nome de animação quando o valor opcional era none. Não havia keyframes com esse nome nem deslocamento visível, mas a declaração foi tornada explícita. A verificação final retornou animation-name none, opacidade 1 e transform none em todos os textos, logo e cena.

### Verificações atuais

- Entradas da logo, três linhas, descrição e cena observadas no Brave. Imagem intermediária em `03-entrada-em-andamento.jpg`; início e atrasos em `intro-during.json`. Ao final, textos e cena voltam a transform none. A logo mantém somente a transformação estática de enquadramento do raster.
- Logo em hover deslocou a seta 3 px; seta do CTA respondeu ao foco com 6 px na diagonal. Foco no botão da mão destacou marcadores e borda em #315DF4. Evidências: `hover-focus.json` e `10-foco-interface.jpg`.
- Dez combinações verificadas: 1707×759 (janela real), 1920×900, 1366×768, 1280×600, 1120×768, 1119×768, 768×1024, 390×844, 360×833 e 320×740. Fonte carregada em todas; sem overflow horizontal ou colisões dentro da margem de 8 px. Medidas em `layout-checks.json` e resultado em `layout-results.json`.
- Serviços → contato, menu móvel → contato, Escape, retorno ao acionador, Tab/Shift+Tab e estados de foco conferidos. Cópia e ligação não foram executadas nesta rodada; o limite anterior de verificação independente do clipboard permanece documentado na auditoria funcional.
- Movimento reduzido na URL padrão desativou todas as entradas e os deslocamentos de hover. `?motion=full` continua exclusivo do desenvolvimento. Overrides de viewport foram removidos; a aba real permaneceu aberta.
- Console sem erros/avisos na consulta final (`final-state.json`). Build e orçamento passaram: JS 68.043 bytes gzip, CSS 4.081 bytes gzip, fonte local 24.532 bytes. Nenhuma dependência de animação foi adicionada.

Não há P0/P1/P2 pendente nos cenários verificados. A fonte e o ritmo são escolhas de design para avaliação do usuário, não uma alegação de preferência comprovada por pesquisa. Sem teste em celular físico, leitor de tela, Safari/Firefox ou métricas de campo. As alterações de documentação após o build não modificaram o frontend.

## Sétima iteração — fonte leve e gesto natural

### Comparação visual

Fonte visual: `docs/qa/motion-v7/01-antes.png`, capturada antes das alterações, com a composição mantida pelo usuário. Implementação: `03-desktop.png` e confirmação final `11-desktop-final.png`, na mesma pasta. Viewport real 1707×759 CSS, DPR 1,5; rasters retornados de 1707×759 px. Mesmo estado: hero no topo, painéis fechados, movimento em repouso. Nenhuma normalização de escala necessária.

A comparação conjunta `comparacao-desktop.jpg` foi aberta e inspecionada, com versão anterior à esquerda e nova à direita. Os recortes `comparacao-tipografia.png` e `comparacao-logo.png` permitiram verificar letras, espaçamento e preservação da marca. Comparação móvel em `comparacao-mobile.jpg`: fonte `02-celular-antes.png`, implementação `08-celular.png`, ambas 390×844 CSS, clientWidth 375, DPR próximo de 1; rasters de 375×812 px, sem redimensionamento. Scrollbar e escala de captura são os mesmos nos dois lados.

### Superfícies obrigatórias e decisões

| Superfície | Evidência e resultado |
|---|---|
| Fonte e tipografia | Manrope local preservada; título 500 → 400, tracking -0,065 → -0,035em, entrelinha 1,08 → 1,13. Navegação e identificação também mais leves. Comparação focada mostra letras menos comprimidas. Título mantém três linhas sem corte nos dez tamanhos medidos. |
| Espaçamento e composição | Cabeçalho, margens e enquadramento da mão preservados. Descrição e apoio com maior entrelinha. No celular, remoção de quebras forçadas e tamanho ajustado; CTA segue antes da foto. Sem colisão ou overflow horizontal nas medições novas. |
| Cores e tokens | Branco, bege #F6F3EC, preto #0A0A0A e azul #315DF4 mantidos. A suavização veio do peso e do espaçamento, sem baixar a opacidade final do texto. |
| Imagens e marca | Mesmos arquivos otimizados. Foto, quadro e anotação se movem juntos; o logo oficial permanece igual no repouso, confirmado pelo recorte comparativo. Nenhum asset substituto ou fonte adicional. |
| Conteúdo | Título e oferta mantidos. Botão central agora “Conte sua ideia”, com ação real de contato; CTA principal continua “Vamos conversar”. Nenhuma nova seção, formulário ou promessa. |

O feedback sobre peso e movimento foi tratado como alteração intencional do alvo visual. A primeira comparação após o refinamento não encontrou novo P0/P1/P2; não foi necessária outra correção de frontend. A preferência estética continua sujeita à avaliação do usuário.

### Movimento e interações

- `04-entrada.png` registra a entrada real. `intro.json` confirma título junto, acomodação de 10 px/0,35 grau, revelação do contorno e sequência dos elementos do cartão. Todas as entradas têm um ciclo; a logo não salta na abertura.
- Interação real com o ponteiro produziu alvo de 1,86 px / 1,11 px e rotação de 0,084 grau, dentro dos limites. A amostra de repouso retornou transform none e estilo transitório vazio. Evidências em `pointer-in-motion.json` e `pointer-at-rest.json`. O código só agenda frames quando recebe movimento; sem loop permanente.
- Dez tamanhos: 1707×759 real, 1920×900, 1366×768, 1280×600, 1120×768, 1119×768, 768×1024, 390×844, 360×833 e 320×740. `layout-checks.json` e `layout-results.json`: todos passaram, com margem de 8 px entre pixels visíveis da foto e textos. Título não quebrou dentro das linhas; botão central mantém 44 px. Reação ao ponteiro desabilitada abaixo de 1120 px.
- Serviços → Contato, Menu móvel → Contato, Escape, Tab/Shift+Tab e retorno ao acionador verificados. `09-servicos.png` mostra a ação inteira: conteúdo e área interna de 707 px, CTA terminando antes da borda inferior. Enter no novo botão “Conte sua ideia” abriu o contato e Escape devolveu o foco a ele. Foco visível e mão estável em `10-foco.png`/`keyboard-desktop.json`.
- Na URL padrão, a preferência real de movimento reduzido desabilitou todas as animações, transições e resposta ao ponteiro; opacidade final 1. `reduced-motion.json` registra o resultado. `?motion=full` continua exclusivo da prévia de desenvolvimento.
- Overrides removidos. Aba no Brave deixada aberta em 1707×759/DPR 1,5. `final-state.json`: sem overflow, transform none em cena/foto/quadro/resposta e consulta do console sem erros ou avisos.

### Desempenho e limites

Build e orçamento aprovados após a última alteração de frontend: JavaScript gzip 68.577 bytes, CSS gzip 4.031 bytes, fonte 24.532 bytes, mão 800 px 69.594 bytes e mão 1200 px 132.934 bytes. Nenhuma dependência adicionada. Em relação à revisão 6, JavaScript +534 bytes e CSS -50 bytes. Isso mede o pacote, não FPS de aparelhos físicos nem métricas de campo.

Não foram refeitos testes de clipboard, ligação, leitor de tela ou outros motores de navegador; nenhuma chamada foi iniciada. O limite anterior de leitura independente do clipboard permanece documentado na auditoria histórica. As mudanças posteriores ao build foram somente em documentação e no gerador de comparações.

Checklist concluído: fonte leve; leitura móvel; movimento limitado; repouso e redução de movimento; contato e foco; comparação conjunta; build e orçamentos; prévia no navegador real. Sem P0/P1/P2 pendente nos cenários verificados.

final result: passed

## Oitava iteração — cabeçalho, oferta e interação

O usuário pediu mudanças também no cabeçalho, em “Ideias humanas. Engenharia precisa.” e na explicação dos serviços, com ícones/cards e movimento. O alvo visual foi atualizado dentro da direção Gesto humano: novo título “Sites e software. Feitos para o seu negócio.”, CTA junto do título e seletor de quatro serviços à direita. Nenhuma próxima seção foi implementada.

### Comparação e condições de captura

Antes: `docs/qa/hero-v8/01-antes.jpg`. Depois: `12-desktop-final.jpg`, confirmado novamente em `13-brave-entrega.jpg`. Ambos na janela real Brave/Pessoal, 1707×759 CSS, DPR 1,5, topo da página, nenhum painel/serviço selecionado, cena em repouso. Rasters de 1707×759 px, comparados sem mudar a escala em `comparacao-desktop.jpg`. Os recortes de título e oferta também foram abertos e inspecionados. A marca ficou ligeiramente menor e o cabeçalho mais compacto; texto, CTA e cards foram alterados intencionalmente. A mão, seu enquadramento relativo, o raster oficial da marca e a paleta continuam reconhecíveis como a direção aprovada.

Mobile: fonte `docs/qa/motion-v7/08-celular.png` e implementação `docs/qa/hero-v8/10-mobile-390-final.jpg`. Viewport 390×844 CSS por override, clientWidth 375, DPR próximo de 1; rasters iguais de 375×812 px. A comparação conjunta `comparacao-mobile.jpg` foi inspecionada sem redimensionamento. O CTA passou a ficar imediatamente abaixo do título; cards vêm antes da mão. A maior altura do conteúdo é uma mudança intencional, com rolagem natural, não compressão da fotografia.

### Superfícies e decisões

| Superfície | Resultado |
|---|---|
| Fonte e hierarquia | Manrope local, título 400 e tracking -0,035em mantidos; novo título em três linhas, navegação de 16 px e descrição de 19–22 px. CTA azul junto da mensagem principal. Nenhuma linha extra ou corte nas 14 amostras finais. |
| Espaçamento e composição | Cabeçalho de 80–88 px, logo de 174–208 px, descrição/cards na coluna direita. Desktop compacto recebeu ajustes após a primeira captura. Tablet usa duas colunas; celular mantém leitura em uma coluna e cards de 60 px. |
| Paleta e tokens | Branco, bege #F6F3EC, preto #0A0A0A e azul #315DF4 preservados. Seleção usa borda azul, fundo bege e check; não depende apenas da cor. |
| Fotografia, marca e ícones | Mesmos assets locais da mão e logo. Símbolos Phosphor importados individualmente; seleção reaproveita o mesmo ícone no cartão da mão. Não houve troca, redesenho ou deformação dos assets aprovados. |
| Conteúdo e interação | Sites, Sistemas, Aplicativos e IA/automações têm utilidade resumida. Selecionar atualiza descrição e interface; o contato recebe o contexto. Nenhum cliente/projeto, métrica ou promessa comercial foi inventado. |

### Problemas encontrados e corrigidos

1. P2 — Em 2560×1080, o limite de 650 px quebrava “Sites e software.”. Coluna ampliada para no máximo 740 px; título final com três linhas de 107,51 px. Comparação `comparacao-amplo.jpg`; recaptura `08-largo-corrigido.jpg`.
2. P2 — Em 1200×768 e 1280×600, o botão secundário de processo se aproximava dos pixels visíveis da mão. A ação foi ocultada apenas entre 1200 e 1399 px, mantendo a entrada no cabeçalho. A anotação recuou e os subtítulos dos cards foram encurtados. `07-compacto-corrigido.jpg` mostra a correção; o verificador de separação passou novamente.
3. P2 — Em 320 px, a troca da descrição reduzia sua altura em 25,2 px e deslocava os cards. Altura mínima de 5,6em reserva quatro linhas. `mobile-stability-final.json` registra o topo absoluto da grade em 490,6354 px para o estado geral e todas as quatro seleções. A leitura usa posição no documento, descontando a rolagem de foco feita pelo navegador.

### Testes atuais

- `layout-final.json` e `layout-final-results.json`: 13 tamanhos por override — 2560×1080, 1920×900, 1707×759, 1366×768, 1280×600, 1200×768, 1199×768, 1024×768, 768×1024, 700×900, 390×844, 360×833 e 320×740 — mais a janela real 1707×759/DPR 1,5. Todos sem overflow horizontal, sem colisão do quadro com textos e com ao menos 8 px entre textos e pixels opacos da mão. Cards sem overflow; CTA da mão com pelo menos 44 px. Os tamanhos adicionais são simulações no Brave, não aparelhos físicos.
- Desktop e cards: todas as opções atualizaram corretamente descrição e título; seleção exclusiva e desmarcação conferidas. Enter seleciona Sites, Espaço desmarca. Abrir contato pelo botão central preserva o contexto; Escape devolve o foco ao botão e mantém a seleção. Evidências `selections.json` e `functional.json`.
- Cabeçalho: O que fazemos, Como trabalhamos e Contato abriram os painéis correspondentes com foco no título e sem overflow horizontal. CTA principal também abriu contato. Menu móvel → Contato, ciclo de Tab dentro do painel e retorno ao Menu por Escape conferidos.
- `motion-full.json`: entradas de título, cabeçalho, mão e quatro cards têm um ciclo. Cards de 450 ms com atrasos de 180/240/300/360 ms; sem nova dependência. Resposta ao ponteiro habilitada a partir de 1200 px e desabilitada abaixo, verificada esperando a atualização do atributo após cada resize. A amplitude do gesto preserva a implementação e a evidência da revisão 7.
- `motion-reduced.json`: preferência real do Brave é reduce; URL padrão retorna animation-name none, opacidade 1, transição de 0 s e ponteiro desabilitado. A seleção de Aplicativos continua atualizando “Seu app”. `?motion=full` permanece restrito à prévia de desenvolvimento.
- O console histórico inclui um erro de hooks em IconBase às 17:01:08 UTC durante a edição. Não foi reproduzido na versão recarregada; npm ls mostra React/React DOM 19.2.0 deduplicados. A verificação final, a partir do recarregamento de 17:16:16 UTC, retornou zero avisos/erros. Os registros históricos foram preservados em `console.json`; a janela temporal da conferência final está em `final-state.json`.
- Overrides removidos; aba entregue no Brave em 1707×759/DPR 1,5, prévia com movimento completo, sem seleção ou painel aberto. Captura `13-brave-entrega.jpg`.

### Build e limites

Build de produção e orçamentos passaram após a última alteração de frontend. JavaScript gzip 71.723 bytes; CSS gzip 4.759 bytes; fonte 24.532 bytes; mão 800 px 69.594 bytes; mão 1200 px 132.934 bytes. Incremento em relação à revisão 7: JS +3.146 bytes e CSS +728 bytes. Nenhuma dependência nova, vídeo ou biblioteca de animação. Medidas em `docs/performance-build.json`.

As comparações são reproduzíveis por `node scripts/compare-hero-v8.mjs`. Backup anterior em `docs/revisions/antes-cabecalho-oferta-v8.zip`. PRD, especificações, movimento, tipografia e README atualizados. Não foram executados telefonema, cópia de número, leitor de tela, Safari/Firefox, teste em celular físico ou medição de rede/CPU de campo nesta revisão. Nenhuma publicação realizada.

Sem P0/P1/P2 pendente nos cenários verificados. A avaliação estética do time continua sendo o próximo retorno, sem alegação de pesquisa de preferência com usuários.

final result: passed

## Nona iteração — ícones, preenchimento e título

Solicitação pontual após aprovação da tela: pesquisar e substituir ícones do cabeçalho, ação de processo e cards, preencher Contato durante interação e retirar “Software house / sob medida”. O título agora é “Sites e software feitos para o seu negócio.”, sem ponto intermediário e sem identificação acima. A família tipográfica, peso, paleta, fotografia e demais conteúdos foram preservados.

Pesquisa na documentação oficial Phosphor e conferência dos ícones instalados, registradas em `docs/REFERENCIAS.md`. Aplicados Code, Handshake, GlobeSimple, Stack, DeviceMobileCamera e Brain em duotone. Ícones de navegação com 20 px; cards com 24 px no desktop e 22 px no celular; o cartão entre os dedos reaproveita o símbolo selecionado. O primeiro ensaio de código simples foi trocado pela versão com barra para tornar o símbolo mais reconhecível na leitura do cabeçalho.

Contato tem fundo azul e texto/seta brancos em hover, foco por teclado, pressão e contato aberto. Cards selecionados preenchem de azul; título, subtítulo, ícone e check ficam brancos. Hover sem seleção continua bege. Contraste calculado entre #FFFFFF e #315DF4: 5,25:1. Não foram adicionados recursos de animação ou dependências.

### Evidências e verificação

- `05-desktop-final.jpg`: janela real Brave/Pessoal, 1707×759 CSS, DPR 1,5, sem override, seleção ou painel. A comparação com a tela aprovada `../hero-v8/13-brave-entrega.jpg` preserva logo, foto, distribuição e paleta; as diferenças são o título sem identificação, sua acomodação vertical e os símbolos solicitados.
- `02-contato-foco.jpg` e `interactions.json`: foco por teclado preenche Contato de rgb(49, 93, 244), com texto/seta brancos; Enter abre o contato e mantém aria-expanded=true; Escape fecha, devolve foco e retorna o atributo para false. As quatro seleções atualizam o texto e o cartão correto, com uma única seleção ativa.
- `03-mobile-320.jpg` e `04-mobile-390.jpg`: novos ícones e seleção azul conferidos visualmente. Alvos dos cards permanecem com 60 px. Em 320 px, “Seu sistema” usa duas linhas no cartão entre os dedos, sem truncamento; em 390 px, cabe em uma linha. O botão central mantém 44 px.
- `layout.json` e `layout-results.json`: nove amostras — janela real 1707×759 e overrides 2560×1080, 1366×768, 1280×600, 1200×768, 1199×768, 768×1024, 390×844 e 320×740. Sem overflow horizontal, título em três linhas, cards sem overflow, nenhuma colisão do quadro com texto e distância mínima de 8 px entre textos e pixels visíveis da mão.
- `colors.json`: card selecionado azul, texto/ícone/subtítulo brancos, identificação acima do título ausente. `reduced-motion.json`: transições de contato/cards em 0 s, animações none e seleção de Sites funcional com a preferência real de movimento reduzido.
- `final-state.json`: prévia restaurada em `?motion=full`, viewport real 1707×759/DPR 1,5, conteúdo novo confirmado e nenhum aviso/erro capturado desde a navegação final. Aba deixada aberta no Brave.

Build e orçamento passaram depois da última mudança: JavaScript gzip 75.529 bytes, CSS gzip 4.808 bytes, fonte local 24.532 bytes, mão 800 px 69.594 bytes e mão 1200 px 132.934 bytes. Backup da tela aprovada em `docs/revisions/antes-icones-v9.zip`. Documentação atualizada; sem publicação. Testes em tamanho móvel foram feitos no Brave, não em celular físico; clipboard, telefone, outros navegadores e leitor de tela não foram retestados nesta mudança.

Sem P0/P1/P2 pendente nos cenários verificados.

final result: passed

## Décima iteração — seção O que fazemos

Solicitação: implementar a segunda seção, com Sites, Sistemas, Aplicativos e IA, mantendo a identidade aprovada, movimento leve e validação no navegador do usuário. A abertura da revisão 9 foi preservada. O antigo painel de serviços deu lugar à seção real; processo e contato continuam nos painéis existentes.

### Referência, comparação e normalização

Fonte fornecida: `docs/reference/02-servicos-aprovada.png`, 1672×941. Recorte desktop x28/y60, 1216×810; recorte mobile x1267/y60, 380×810. As molduras e os rótulos da prancha foram excluídos. Todos os elementos de interface são HTML; a logo oficial permanece um asset, e os símbolos vêm da biblioteca já instalada.

Capturas no Brave/Pessoal, com Sites selecionado: `03-servicos-desktop-1216.jpg` e `04-servicos-mobile-380.jpg`. Viewports CSS 1216×810 e 380×810, DPR próximo de 1, com clientWidth 1201 e 365 por causa do scrollbar clássico. O capturador retornou rasters uniformemente reduzidos, 1201×800 e 365×778. Para comparar, foram ampliados uniformemente pela largura até 1216×810 e 380×810, sem esticar eixos separadamente. Originais preservados; parâmetros em `comparison-normalization.json`.

As imagens conjuntas `comparacao-desktop.jpg` e `comparacao-mobile.jpg` foram abertas e inspecionadas, assim como os recortes `comparacao-titulo.png` e `comparacao-primeiro-servico.png`. Fonte à esquerda, implementação à direita. Reproduzir com `node scripts/compare-services-v10.mjs`.

Diferenças intencionais: a fonte Manrope regular, a escala mais contida, os ícones duotone e o cabeçalho branco mantêm o refinamento que o usuário aprovou após as imagens originais. O h2 não retorna ao peso forte da prancha. O cabeçalho acompanha a rolagem; o contorno azul é um estado de seleção real. Em monitores muito largos, o conteúdo da seção tem limite de 1600 px, mantendo o fundo em toda a largura. Não há alegação de equivalência pixel a pixel.

| Aspecto | Verificação |
|---|---|
| Hierarquia e conteúdo | H2 em três linhas, introdução curta, quatro serviços com descrições aprovadas e CTA. Nenhum case, cliente, número ou resultado inventado. |
| Composição | Duas colunas a partir de 1000 px; abaixo, título, lista e CTA. Abaixo de 700 px, introdução secundária omitida conforme a referência. Sem sobreposição nos tamanhos medidos. |
| Identidade | Branco, bege #F6F3EC, preto e azul #315DF4; marca oficial e ícones da abertura preservados. Contorno e marcadores retomam a interface entre os dedos. |
| Seleção | Opcional, exclusiva e compartilhada com a abertura. Hover translúcido sem marcadores diferencia apontar de selecionar; foco e seleção exibem o contorno completo. |
| Movimento | Opacidade e 5 px durante 550 ms, em um ciclo; pequenos atrasos entre linhas. Sem dependências, imagens ou fontes adicionais. |

### Testes funcionais e responsivos

- Janela real final: 1707×759 CSS, DPR 1,5; clientWidth 1692 após a adição da rolagem vertical. Cabeçalho com 88 px e início da seção em y88 após o link. A captura `10-servicos-brave-final.jpg` mostra os quatro serviços e o CTA. O raster original é 1692×753; não foi confundido com resolução CSS. `09-hero-preservado.jpg` registra a abertura no mesmo navegador. O scrollbar agora ocupa 15 px; essa diferença em relação à tela única anterior não indica mudança de zoom.
- Dez medidas de Serviços: 320×740, 380×810, 768×1024, 999×768, 1000×768, 1200×800, 1216×810, 1920×900, 2560×1080 e a janela real 1707×759. `services-layout.json` e `services-layout-results.json`: sem overflow horizontal do documento, colisão entre introdução/lista/CTA ou conteúdo fora das linhas; alvos de pelo menos 44 px. As linhas crescem com a descrição em 320 px. Capturas adicionais: `06-servicos-320.jpg`, `07-servicos-2560.jpg` e `08-servicos-tablet.jpg`.
- O verificador inicial contou os marcadores decorativos como overflow da linha. Foi corrigido para admitir sua extensão conhecida de 5/6 px, continuando a exigir texto/ícones dentro da linha e nenhum overflow do documento. Não houve ocultação de conteúdo para fazer o teste passar.
- Oito medidas de regressão da abertura, incluindo os dois lados da mudança de grade de Serviços, passaram em `hero-layout-results.json`: ausência de colisão do quadro com texto e margem mínima de 8 px entre texto e pixels visíveis da mão. A foto foi analisada pelo canal alpha, não por seu retângulo transparente.
- Desktop: link O que fazemos posiciona a seção; Sites → Conte seu projeto abre o contato com o contexto de site. Escape devolve o foco ao CTA e mantém a escolha. Menu móvel → O que fazemos fecha o diálogo, leva o foco à seção e respeita o cabeçalho de 70 px. Em 380 px, destino observado em y69,77, dentro do arredondamento.
- Teclado: Tab chega ao primeiro serviço, Enter desmarca Sites, Tab e Espaço selecionam Sistemas, com foco visível. IA → CTA abre o contato correto; Tab/Shift+Tab permanecem no diálogo, Escape fecha e retorna ao CTA. Evidência em `interactions.json` e `05-teclado-mobile.jpg`. Nenhum telefone foi acionado.
- `motion-entry.json` registra o estado anterior sem revelação e a entrada real: opacidade intermediária 0,61 no título, deslocamento de aproximadamente 1,95 px e linhas ainda em seu atraso. `motion-settled.json` registra opacidade 1 e transform none; `motion-reentry.json` confirma que voltar à seção não reinicia o efeito.
- `motion-reduced.json`: preferência real do Brave em reduce, animation none, opacidade 1, transform none, transição 0 s e scroll auto. Selecionar Aplicativos continuou funcionando. O modo `?motion=full` é apenas a prévia de desenvolvimento; a configuração do usuário não foi alterada.
- `console.json`: nenhum aviso ou erro capturado nesta rodada. Overrides removidos. Aba deixada em `?motion=full#o-que-fazemos`, com Sites selecionado, sem painel aberto. Estado em `final-browser.json`.

### Build, documentação e limites

Build de produção e orçamento passaram após o ajuste final de hover: JavaScript gzip 76.151 bytes; CSS gzip 5.614 bytes; fonte 24.532 bytes; mão 800 px 69.594 bytes e mão 1200 px 132.934 bytes. Incremento sobre a revisão 9: 622 bytes de JS e 806 bytes de CSS gzip. Nenhuma dependência nova. Medidas atualizadas em `docs/performance-build.json`.

PRD, especificações, movimento, README e escopo local atualizados. Backup anterior: `docs/revisions/antes-secao-servicos-v10.zip`. Sem backend ou publicação. Tamanhos móveis foram simulados no Brave; não foram testados aparelho físico, Safari/Firefox, leitor de tela, conexão móvel real ou métricas de campo. Fluxos de copiar/ligar já existentes não foram reexecutados nesta mudança.

Sem P0/P1/P2 pendente nos cenários verificados. Avaliação visual final do usuário ainda pendente.

final result: passed

## Décima primeira iteração — mão surgindo da faixa

14/11/2026. O feedback reabriu a avaliação da junção entre as seções: a foto ultrapassava o começo do bege e terminava com um corte reto dentro dele. As medidas de ausência de colisão da revisão anterior não detectavam esse problema de composição. Reprodução em `docs/qa/seam-v11/01-antes.jpg` e `before-dom.json`.

P2 corrigido: a faixa era pintada atrás da cena (z-index -1). Agora a cena está no nível 0, a faixa opaca no nível 1 e títulos/controles laterais continuam nos níveis 2/3. A base fica encoberta pela faixa, sem alteração do raster, escala ou paleta. A entrada passa de 10 px com rotação inicial para subida vertical de 28 px em 950 ms, um ciclo, com opacidade. Não há biblioteca, arquivo de imagem novo ou efeito ligado à rolagem.

A primeira verificação adicional em 1280×1024 encontrou a base 137,46 px acima da faixa: a largura limitava a altura da fotografia. O topo da cena agora considera também sua base, avançando somente quando necessário para conservar ao menos 12 px atrás da faixa. Após a correção, a sobreposição encoberta foi 11,98 px por arredondamento. A composição nas proporções que já atingiam a faixa foi mantida. `03-desktop-alto.jpg` mostra essa condição corrigida.

### Evidências e verificações

- `01-antes.jpg` e `02-faixa-corrigida-desktop.jpg`: mesma janela real Brave/Pessoal, 1707×815 CSS, DPR 1,5, clientWidth 1692 e scrollY 327,33. Rasters 1692×808. `comparacao-faixa.jpg` recorta x450/y285, 780×280 de cada lado, sem redimensionamento: antes à esquerda, depois à direita. Comparação aberta e inspecionada; o recorte visível sobre o bege foi removido.
- `04-faixa-mobile.jpg`: celular simulado 390×844, com a base terminando na borda do bege e segunda seção abaixo. A navegação Menu → O que fazemos continuou funcional.
- `layout-final.json`: 320×740, 390×844, 768×1024, 1200×800, 1280×1024, 1920×900 e a janela real final 1707×759/DPR 1,5. Em todas, a base alcança a faixa e não há overflow horizontal. `hero-layout-results.json`: sete amostras aprovadas pelo verificador já existente, incluindo distância mínima de 8 px entre foto visível/textos e nenhuma colisão com a interface.
- `motion-entry.json`: deslocamento vertical positivo de 25,39 px e opacidade 0,093 durante a entrada; em `final-browser.json`, transform none e opacidade 1. `motion-reduced.json`: preferência real reduce, animation none e conteúdo visível. Nenhuma configuração do navegador foi alterada.
- `keyboard.json`: Enter no botão entre os dedos abriu o contato e focou o título; Escape devolveu foco ao botão. A faixa não captura eventos. Nenhum contato foi enviado ou telefone acionado.
- O servidor local estava desligado no início e a aba exibia a versão carregada anteriormente. Foi reiniciado em loopback; os testes corrigidos ocorreram após recarregar o aplicativo. `console-final.json` não contém avisos/erros desde a navegação final. Overrides removidos; a janela voltou a 1707×759/DPR 1,5. Captura final `05-brave-final.jpg`; essa altura diferente não foi usada na comparação antes/depois.

Build e orçamento passaram após a última mudança: JS gzip 76.151 bytes, CSS gzip 5.644 bytes (+30), fonte e fotografias sem alteração. Backup do CSS em `docs/revisions/antes-faixa-v11.css`. O conteúdo repetido de serviços não foi substituído nesta correção; o usuário pediu ideias para avaliá-las primeiro. Sem backend, publicação, aparelhos físicos ou medição de desempenho em rede real.

Sem P0/P1/P2 pendente no encaixe verificado. A proposta de conteúdo é uma decisão separada, ainda não implementada.

final result: passed

## Décima segunda iteração — empresas que confiaram na WinfraBR

14/11/2026. O usuário autorizou trocar a segunda seção por clientes, com logos oficiais e animações leves, preservando a identidade e testando no próprio navegador. A abertura e sua oferta foram mantidas; “Clientes” foi acrescentado à navegação, enquanto “O que fazemos” retorna à oferta na abertura.

### Conteúdo, identidade e fontes

Quatro marcas confirmadas pelo usuário: Onze News, HWN Engenharia, MRA Nelore e Lies Intimates. Arquivos do material fornecido pelo time, com origem documentada em `docs/assets-clientes.md` e hashes em `docs/qa/clients-v12/assets.json`. Nenhuma marca redesenhada, nenhum cliente presumido e nenhum projeto confidencial exposto. Os logos não recebem ação nem prometem abrir cases.

A prancha histórica `referencias/gesto-humano-telas-completas/revisao-oferta-clientes/03-clientes.png`, na pasta-mãe, foi inspecionada como referência de disposição das marcas: linha de quatro no desktop e 2×2 no celular. A entrega adapta intencionalmente essa ideia ao bege, à Manrope 400 e aos contornos da interface atual. O título usa a frase solicitada com “já”; mantém cores e proporções originais nos logos. Não é comparação de pixels entre a prancha antiga e a versão atual.

### Ajustes encontrados durante a verificação

1. Na primeira montagem mobile, a seção curta parava antes de alinhar seu topo ao cabeçalho, deixando um fragmento da mão acima do bege. Mantida a altura mínima da janela menos o cabeçalho também no celular. O conteúdo maior que a janela continua rolando naturalmente.
2. O acesso direto a `#clientes` podia carregar no topo porque a montagem React e a restauração de rolagem do navegador ocorriam em momentos diferentes. O posicionamento agora espera o carregamento da página antes do frame de foco/rolagem. Acesso direto e recarga conferidos em desktop e celular, sem listener permanente de rolagem.

### Evidências atuais

Pasta: `docs/qa/clients-v12/`. `layout.json` contém medidas DOM; `layout-checks.json` registra sete amostras aprovadas. Nenhum overflow horizontal; quatro imagens carregadas, proporções preservadas, logos dentro das células, um único controle na seção e topo alinhado ao cabeçalho com tolerância de 1 px.

| Cenário | Viewport CSS | DPR | Captura |
|---|---|---|---|
| Brave/Pessoal inicial, sem emulação | 1707×815 | 1,5 | 01-clientes-desktop.jpg |
| Celular simulado | 390×844 | ~1 | 02-clientes-mobile-390.jpg |
| Celular estreito simulado | 320×740 | ~1 | 04-clientes-mobile-320.jpg |
| Tablet simulado | 768×1024 | ~1 | 05-clientes-tablet.jpg |
| Limite do menu desktop | 1200×800 | ~1 | 06-clientes-desktop-1200.jpg |
| Desktop largo simulado | 1920×900 | ~1 | 09-clientes-desktop-1920.jpg |
| Brave/Pessoal final, override removido | 1707×759 | 1,5 | 10-clientes-brave-final.jpg |

As capturas do conector excluem a barra de rolagem e podem usar escala uniforme diferente do viewport CSS. A final tem raster 1692×753; a mobile de 390 px tem raster 375×812. Originais preservados, sem deformação para simular outro dispositivo. Os números de viewport vêm do DOM, não do tamanho do JPEG.

`03-menu-mobile-320.jpg` mostra as quatro entradas e o CTA acessíveis. `08-hero-1200.jpg` confirma a composição da abertura, a navegação adicional sem colisão e a mão atrás da faixa. Essa inspeção não foi apresentada como nova execução de todos os testes de alpha da revisão 11.

`interaction.json`: Enter abre o contato; Tab do último controle volta a Fechar; Shift+Tab volta a Copiar número; Escape fecha e devolve foco a `clients-contact`. Menu móvel → Clientes e → O que fazemos fecham o painel e focam o destino. Cabeçalho desktop de 1200 px mantém espaço entre logo e navegação. Hover revela borda e quatro marcadores sem mover a marca ou mudar cursor para botão; captura `07-detalhe-hover.jpg`. Nenhuma chamada telefônica foi realizada.

`direct-links.json`: acesso direto no desktop final e recarga em 390 px posicionados abaixo do cabeçalho, com diferença de no máximo 0,34 px. `motion.json`: CSS de um ciclo, opacidade 1 e transform none ao terminar e ao retornar à seção. A última amostra inicial precedeu o disparo do observer; o estado de entrada com opacidade 0 e deslocamento de 5 px foi observado anteriormente na mesma sessão. Sem override, a preferência real reduce produziu animation none, transição 0 s e scroll auto. Sem loop permanente ou biblioteca de animação.

`console.json` não contém erros ou avisos na consulta final. A aba foi deixada em `http://127.0.0.1:4173/?motion=full#clientes`, com o tamanho real restaurado. Esse parâmetro permite revisar os efeitos somente no desenvolvimento e não altera preferências do navegador.

Build e orçamento passaram após a última alteração de código: JS gzip 77.754 bytes; CSS gzip 5.463; fonte 24.532; quatro logos juntos 50.858. Novo orçamento conjunto de 64 KiB para logos. Sem novas dependências. Backup anterior em `docs/revisions/antes-clientes-v12.zip`.

Nenhum problema P0/P1/P2 pendente nos cenários verificados. Não foram testados aparelhos físicos, outros motores de navegador, métricas de campo ou rede móvel. Site local, sem publicação ou envio de dados. A aprovação estética da nova seção pertence ao usuário e ao time.

final result: passed

## Décima terceira iteração — contorno percorrendo os clientes

14/11/2026. O usuário aprovou a seção e autorizou a proposta de movimento: linha azul pela base de cada marca, desenho do contorno, ampliação discreta e conclusão sem repetição. Mantidos conteúdo, assets, cores e medidas da revisão 12; não foi criado carrossel ou duplicação de logos.

### Implementação

Quatro bordas decorativas por cliente, animadas apenas com transform e opacity. Escala máxima do logo de 1,018, sem alterar sua caixa de layout. Etapas de 1100 ms, com atrasos de 400/1500/2600/3700 ms: total de 4800 ms. A sequência começa quando 55% da grade está visível; pausa abaixo de 30% ou com documento oculto. Termina pelo animationend da última marca, removendo o observer e o listener temporário. Nenhum timer, loop JS por frame, vídeo ou dependência nova.

Interação deliberada de mouse/toque ou foco no CTA encerra o ciclo. Hover posterior destaca apenas a marca sob o ponteiro. Logos continuam sem função de botão, sem tabindex e sem links presumidos. Movimento reduzido elimina sequência e ampliação, preservando o contorno instantâneo no hover.

### Verificação no Brave/Pessoal

Evidências em `docs/qa/clients-motion-v13/`:

- `desktop-sequence.json`: 91 amostras no viewport real 1707×759 CSS, DPR 1,5. Ordem observada: Onze News → HWN Engenharia → MRA Nelore → Lies Intimates. Escala máxima 1,018; nenhuma rolagem horizontal ou logo fora da sua célula. Ao final, tracing false, finished true e animation none nas quatro marcas. `desktop-etapa-1.jpg` a `desktop-etapa-4.jpg` mostram os quatro destaques, sem modificar o raster.
- `mobile-sequence.json` e `mobile-etapa-3.jpg`: sequência e conclusão em 390×844 CSS/DPR próximo de 1, mantendo a grade 2×2. A captura detalhada registra a terceira marca; suas seis amostras não cobrem isoladamente cada etapa. A primeira observação no navegador passou pelas quatro marcas, mas as capturas automáticas saíram reduzidas dentro de uma superfície maior. Esses arquivos mobile com extensão `.png` não são evidência visual de proporção. A captura detalhada usa clip em coordenadas do documento; o conector pode ocultar a barra durante a captura, fazendo clientWidth variar de 375 para 390. Não foi usada para alegar equivalência pixel a pixel com a revisão anterior.
- `sequence-checks.json`: todos os registros atuais sem overflow horizontal, logos dentro das células e conclusão do movimento. O campo sequence da coleta mobile detalhada contém somente a etapa amostrada; não é um teste independente das quatro etapas.
- `pause-resume.json`: ao navegar para a abertura, os quatro efeitos ficaram paused. Comparação após a atualização da documentação encontrou as mesmas transformações e bordas. Ao voltar a Clientes, retomaram e terminaram. Um wait do controlador expirou antes do fim; a leitura seguinte confirmou finished true, sem tratar o timeout da ferramenta como falha da página.
- `interactions.json`: retornar após a conclusão não reinicia o ciclo; hover de MRA mostra contorno e escala 1,018 somente nessa marca. Enter em Conte seu projeto durante a sequência encerra o movimento e abre contato. Tab do último controle volta a Fechar; Escape devolve foco a clients-contact.
- `reduced-motion.json`: preferência real reduce, em 320×740 CSS, sem override. Nenhuma animação automática, logos estáticos e hover com escala 1. Nenhum overflow horizontal. Captura inspecionada em `mobile-320-reduced.jpg`.
- `final-browser.json` e `desktop-final.jpg`: tamanho real restaurado, 1707×759/DPR 1,5, seção em repouso e aba mantida em `http://127.0.0.1:4173/?motion=full#clientes`. `console.json` sem erros ou avisos.

A reação a document.hidden foi implementada, mas não houve troca real de aba nesta rodada. Celulares foram simulados no navegador; não foram testados dispositivos físicos, rede móvel, outros motores ou desempenho de campo. O layout-base não mudou e não foram repetidos todos os testes históricos de geometria da mão.

### Peso e estado da entrega

Build e orçamento passaram: JavaScript 78.197 bytes gzip e CSS 5.943 bytes gzip, aumento conjunto de 923 bytes sobre a revisão 12. Fonte, mão e os quatro logos não mudaram. `performance-build.json` guarda a medição. Backup em `docs/revisions/antes-movimento-clientes-v13.zip`.

Sem P0/P1/P2 pendente nos cenários verificados. O movimento precisa da avaliação estética do usuário; não foi marcado como aprovado por ele. Site permanece local, sem publicação, envio de dados ou ligação telefônica.

final result: passed

## Décima quarta iteração — Como trabalhamos

14/11/2026. Após aprovar abertura e clientes, o usuário autorizou a próxima seção com a mesma identidade, animações leves e testes no seu navegador. Implementadas quatro etapas: Entender, Desenhar, Desenvolver e Evoluir. O resumo provisório foi removido; cabeçalho, ação secundária do hero e menu móvel agora navegam até `#como-trabalhamos`. O contato existente foi reutilizado.

### Referência e decisões visuais

A prancha `docs/reference/03-como-trabalhamos.png` foi inspecionada. Mantidos título “Clareza em cada etapa.”, linha azul, quatro fases e moldura de seleção em Desenhar. A implementação usa Manrope 400, branco e azul oficiais, com medidas coerentes com a página aprovada. O resultado por etapa substitui o pequeno desenho ilustrativo da prancha; não simula andamento de um projeto real. O rodapé preserva “Escopo, prazo e valor combinados por escrito.” do resumo anterior. A comparação é de composição e identidade, sem alegação de igualdade pixel a pixel.

A primeira inspeção perto de 1000 px encontrou desalinhamento das divisórias quando o resultado da terceira etapa ocupava duas linhas. A altura mínima compartilhada dos resultados corrigiu o problema nas quatro colunas; no celular, os blocos continuam com altura natural. Abaixo de 1000 px, o percurso fica vertical. A mão, os logos, a oferta e a sequência dos clientes não foram alterados.

### Verificação e evidências

Pasta `docs/qa/process-v14/`. `layout.json` e `layout-checks.json` registram dez amostras: 320×740, 390×844 (topo e continuação), 768×1024, 999×800, 1000×800, 1200×800, 1920×900 e janela real de 1707×815/1707×759 CSS. Todas sem overflow horizontal, com quatro etapas, texto contido, um único controle na seção e alvo de contato de pelo menos 44 px. Os resultados das colunas estão alinhados. Os testes simulados usam DPR próximo de 1; a janela real usa DPR 1,5.

- `09-processo-brave-final.jpg`: estado final no Brave/Pessoal, 1707×759 CSS, clientWidth 1692, DPR 1,5. Seção começa em y88, abaixo do cabeçalho; CTA termina em y725. Captura inspecionada, sem deformação ou montagem.
- `02-mobile-top.jpg` e `03-mobile-continuacao.jpg`: versão final em 390×844, com percurso vertical, moldura íntegra, leitura e contato após rolagem. `04-mobile-320.jpg` registra a largura estreita.
- `06-desktop-1000.jpg`: composição horizontal no limite de mudança, depois da correção dos resultados. Captura por clip do documento, pois alguns overrides geram uma miniatura dentro da superfície nativa do conector. `05-tablet.jpg` e `07-desktop-1200.jpg` têm essa limitação e não são prova de escala visual; suas medidas DOM continuam válidas. `01-processo-desktop.jpg` é a versão inicial, anterior ao ajuste final do rodapé e dos resultados.
- `interaction.json`: contato aberto com Enter; Tab do último controle volta a Fechar, Shift+Tab volta a Copiar número; Escape devolve foco a `process-contact`. Menu móvel fecha antes de focar o destino. Cabeçalho e ação secundária do hero levam à seção, sem abrir o painel antigo. Quatro logos carregados e quatro seletores do hero preservados.
- `motion.json`: 14 amostras desktop com desenho da linha e repouso; mobile começa revelando as etapas visíveis, e as etapas 3/4 só recebem o estado de entrada após rolar. Retorno não reinicia. Preferência real reduce sem override mantém corpos e conectores com animation none, opacity 1 e transform none. `08-linha-em-movimento.jpg` registra um estado intermediário.
- `direct-link-final.json`: recarga do link direto na janela real posiciona a seção abaixo do cabeçalho e mantém o CTA visível. Também verificados acesso direto em 390 px e URL sem override em 1920 px. Após remover o override, uma leitura inicialmente encontrou scrollY 0; foi preservada em `viewport-reset-observation.json`. Navegação pelo menu e nova recarga confirmaram o posicionamento correto, sem mudança de código baseada apenas no estado transitório do controlador.
- `console.json`: nenhum erro ou aviso na consulta. Override de tamanho removido; aba final mantida em `http://127.0.0.1:4173/?motion=full#como-trabalhamos`. O parâmetro permite revisar animações no desenvolvimento sem alterar preferências do sistema.

### Peso e limites

Build e orçamento passaram após a última alteração de código: JS gzip 78.726 bytes; CSS gzip 6.609 bytes, aumento conjunto de 1.195 bytes sobre a revisão 13. Fonte, mão e logos inalterados. Nenhuma dependência nova. Medição em `docs/qa/process-v14/performance-build.json`; backup em `docs/revisions/antes-como-trabalhamos-v14.zip`.

Sem problema bloqueante encontrado nos cenários observados. Não foram testados aparelhos físicos, outros motores ou desempenho em rede real; não foram repetidos todos os testes históricos da geometria da mão. Sem backend, publicação, envio de contato ou ligação. A avaliação estética da nova seção continua com o usuário e o time.

final result: passed

## Décima quinta iteração — apresentação da WinfraBR

14/11/2026. O usuário aprovou Como trabalhamos e pediu a próxima seção apresentando a empresa. “A WinfraBR” foi acrescentada após o processo, com acesso no cabeçalho, no menu móvel e por `#a-winfra`. As três seções anteriores foram preservadas.

### Identidade e conteúdo

Referência inspecionada: `docs/reference/04-a-winfra.png`, originada da prancha de empresa já disponível. Mantidos fundo bege, título “Tecnologia feita com atenção às pessoas.”, composição Negócio / Experiência / Software, destaque azul e princípios separados por linhas. Adaptações intencionais: Manrope regular atual; oferta incluindo sites e IA; legenda acima da composição sem repetir o conector do hero; ação de conversa além do retorno ao processo. A comparação foi visual, de composição e identidade, sem alegação de equivalência pixel a pixel.

Sem imagem de equipe, nomes, métricas ou credenciais presumidas. Os textos institucionais usam a oferta e os princípios já definidos no projeto. O HTML original do time não estava no antigo caminho G:/Downloads; esta rodada não dependeu dele nem inventou informações para substituí-lo.

No primeiro desktop, os espaçamentos deixavam o CTA próximo do limite da janela baixa. Padding e intervalos foram reduzidos, mantendo tamanhos de fonte. A transição para duas colunas passou de 1000 para 900 px para aproveitar melhor tablets largos. Abaixo de 900 px, apresentação precede a composição; ações e princípios seguem em leitura natural.

### Verificação no Brave/Pessoal

Evidências em `docs/qa/about-v15/`. `layout-final.json` e `layout-checks.json` contêm dez amostras válidas: 320×740, 390×844, 768×1024, 899×800, 900×800, 1000×800, 1200×800, 1920×900 e duas leituras da janela real 1707×759/DPR 1,5. Sem overflow horizontal, colisão de blocos, palavras fora da coluna ou sobreposição da navegação. Ambos os controles da seção têm pelo menos 44 px. O acesso por âncora termina abaixo do cabeçalho. Leituras imediatas após mudar o viewport em 320/768 px antecederam o posicionamento; a navegação foi repetida e conferida no estado final, sem alterar o código em função de medidas transitórias.

`07-a-winfra-brave-final.jpg` mostra a janela real, com a seção em y87,67 e ações terminando em y745,86. `02-mobile-top.jpg` e `03-mobile-continuacao.jpg` mostram a composição em 390 px; os ajustes finais mantiveram exatamente as regras abaixo de 700 px. `04-menu-320.jpg` registra a quinta entrada de navegação; o painel permite rolagem interna. Capturas `05-mobile-320.jpg` e `06-tablet-900.jpg` ficaram inconsistentes com a posição DOM pelo conector e são apenas diagnóstico, não evidência visual da seção nesses tamanhos. O arquivo inicial `01-desktop-inicial.jpg` capturou a entrada ainda em movimento.

`interaction.json`: Enter abre contato; Tab/Shift+Tab mantêm foco no painel; Escape devolve foco a about-contact. Conheça nosso processo leva à terceira seção; o menu móvel fecha e foca A WinfraBR. Quatro seletores, quatro logos carregados e quatro etapas anteriores permanecem presentes. Não houve chamada telefônica nem envio de dados.

`motion.json`: entrada observada na janela real com opacidade intermediária e deslocamento de até 5 px; estado final e retorno com opacity 1 e transform none. A coleta rápida de 18 leituras do contorno registrou somente seu estado inicial; não representa uma amostragem temporal completa. A ação inferior no celular inicia ao chegar à tela. URL normal, com a preferência real reduce, mantém palavras e textos estáticos com animation none. Nenhuma configuração do sistema foi alterada.

O console acumulado continha um erro de hook em IconBase durante a atualização inicial dos imports, preservado em `console-history.json`. Após recarga completa e novo teste de abertura/fechamento do contato, não houve erro ou aviso desde 14:55:33 UTC; evidência delimitada em `console.json`. `final-browser.json` registra a recarga, retorno de foco, posição final e consulta do console. Override de viewport removido e aba mantida em `http://127.0.0.1:4173/?motion=full#a-winfra`.

### Peso e limites

Build e orçamento passaram após o último ajuste: JavaScript 80.086 bytes gzip e CSS 7.205 bytes gzip, aumento conjunto de 1.956 bytes sobre a revisão 14. Nenhuma dependência, imagem ou fonte nova. Medição em `performance-build.json`; backup em `docs/revisions/antes-apresentacao-v15.zip`.

Sem problema bloqueante reproduzido no estado final. Não foram testados aparelhos físicos, outros motores, métricas de campo ou rede móvel. Aprovação estética pendente com o usuário; site local, sem publicação ou backend.

final result: passed

## Décima sexta iteração — perguntas frequentes

14/11/2026. O usuário aprovou a apresentação e autorizou a quinta seção, com a mesma identidade, movimento leve e teste no seu navegador. Implementadas as cinco perguntas da referência `docs/reference/05-perguntas.png`: ideia inicial, escopo, prazo, integrações e evolução. As respostas complementam a oferta e o processo definidos, sem preços, prazos fixos, garantias ou condições comerciais presumidas.

### Composição e comportamento

Referência aberta e inspecionada: título “Antes de começar.”, introdução à esquerda, perguntas à direita, contorno azul e marcadores na resposta aberta. A versão mantém a Manrope 400 já aprovada e usa linhas cinza da interface atual. No celular, introdução, lista e contato seguem em uma coluna. A primeira resposta começa aberta; várias podem permanecer abertas, facilitando consulta sem fechar uma resposta anterior. Não há reprodução pixel a pixel da prancha antiga.

Dois ajustes realizados durante o QA: o alinhamento vertical foi fixado no topo, com linha de grid própria para o convite, evitando deslocar título/contato ao expandir respostas; e a interrupção da entrada por focus-within foi substituída por um estado persistente de interação. Antes, perder foco reiniciava a entrada e fazia algumas perguntas desaparecerem por instantes. Após a correção, o teste imediato de Tab confirmou animation none, opacity 1 e transform none no item anterior. O estado aberto/fechado nativo permaneceu correto após esses renders.

### Evidências no Brave/Pessoal

Pasta `docs/qa/faq-v16/`. `layout-final.json` e `layout-checks.json` registram oito cenários aprovados: 320×740, 390×844, 768×1024, 899×800, 900×800, 1200×800, 1920×900 e janela real 1707×759 CSS/DPR 1,5. Sem overflow horizontal, colisão entre título/indicador, resposta cortada, navegação sobreposta ou alvo menor que 44 px. Testados os dois lados da mudança para duas colunas. O destino fica abaixo do cabeçalho. Simulações usam DPR próximo de 1.

`interaction.json` registra Enter e Espaço para abrir/fechar, clique, cinco respostas abertas simultaneamente e depois todas fechadas em 320 px. O foco passa de uma pergunta à seguinte e da última ao contato. Fechar a primeira e interagir com outras não a reabre. A árvore acessível distingue perguntas expandidas/recolhidas, e as respostas fechadas usam content-visibility hidden no conteúdo nativo de details. No contato, Tab/Shift+Tab mantêm o ciclo interno; Escape devolve foco a faq-contact. Menu móvel → Perguntas frequentes fecha o painel e foca a seção. O menu estreito permite rolagem para suas seis entradas, sem overflow horizontal.

`motion.json` registra entrada intermediária e repouso em celular e na janela real. Opacidade e deslocamento de até 5 px; abertura da resposta com opacidade em 240 ms. A altura não é animada. O teste após sair do foco confirma que a entrada permanece encerrada. URL sem override, com a preferência real reduce, produziu animation none e transições de 0 s no contorno e indicadores. Não houve alteração das preferências do sistema.

`04-perguntas-brave-final.jpg` é a captura final da janela real; `02-mobile-perguntas.jpg` e `03-mobile-contato.jpg` mostram a leitura e sua continuação em 390 px. Capturas móveis iniciais do conector vieram como miniaturas; as finais usam clip calculado a partir da posição da seção no documento. O conector pode ocultar a barra e alterar clientWidth durante a captura; não são comparações pixel a pixel. `01-desktop-inicial.jpg` preserva a composição antes do ajuste de alinhamento.

`final-browser.json` registra o estado final e `console.json` não contém erros ou avisos desde a última recarga. Override de viewport removido; aba mantida em `http://127.0.0.1:4173/?motion=full#perguntas`. Quatro seletores, quatro logos carregados, quatro etapas e três princípios anteriores permanecem presentes. Não houve ligação, cópia de telefone ou envio de dados nesta rodada.

### Peso e limites

Build e orçamento passaram após a correção final: JavaScript 81.982 bytes gzip; CSS 7.747 bytes gzip; aumento conjunto de 2.438 bytes sobre a revisão 15. Sem dependência, imagem ou fonte nova. Evidência em `performance-build.json`; backup em `docs/revisions/antes-perguntas-v16.zip`.

Sem problema bloqueante reproduzido no estado final. Não foram testados leitores de tela reais, aparelhos físicos, outros motores ou desempenho em rede real. O usuário e o time avaliam o resultado visual; implementação local, sem publicação ou backend.

final result: passed

## Décima sétima iteração — contato e rodapé

14/11/2026. O usuário aprovou Perguntas frequentes e autorizou a próxima seção de contato, mantendo identidade, movimento leve e testes no próprio navegador. Implementadas a sexta seção e o rodapé da referência em `docs/reference/06-contato.png`. Backup anterior em `docs/revisions/antes-contato-v17.zip`.

A referência foi aberta e inspecionada antes da implementação. Preservados fundo bege, título “Vamos dar forma à sua ideia.”, convite contornado em azul, marcadores, anotação e logo oficial no rodapé. A tipografia é a Manrope 400 aprovada nas seções atuais. A composição adapta a prancha à janela, sem reproduzir seus rótulos ou molduras de apresentação. O convite abre o contato existente; o texto sobre briefing futuro foi substituído pelo telefone comercial confirmado. Não há formulário, WhatsApp presumido, endereço, redes sociais ou envio simulado.

### Layout e navegação

`docs/qa/contact-v17/layout-final.json` e `layout-checks.json` registram nove cenários: 320×740, 390×844, 768×1024, 899×800, 900×800, 1000×800, 1200×800, 1920×900 e janela real Brave/Pessoal 1707×759 CSS, DPR 1,5. Overrides usam DPR próximo de 1. Todos passaram: sem overflow horizontal, seção abaixo do cabeçalho, texto e seta dentro do botão, telefone e links com alvos de pelo menos 44 px, convite empilhado ou lateral conforme o breakpoint e rodapé unido à seção. A inspeção visual inclui a janela real e capturas de 320, 390 e 900 px.

`interaction.json` registra menu móvel → Contato fechando o painel e focando a seção; as seis âncoras do rodapé levando ao destino correto; Voltar ao topo chegando a scrollY 0 e foco em inicio. No desktop, Contato agora navega à sexta seção. Os CTAs anteriores continuam abrindo diretamente o painel. A seleção Sites na abertura foi preservada e apareceu na mensagem do contato iniciado pela nova seção.

Tab da seção alcança o botão; o foco tem contorno azul de 2 px. Enter e Espaço abrem o painel. Tab e Shift+Tab completam o ciclo interno. Escape e Fechar devolvem foco ao novo botão; o próximo Tab chega ao telefone. Após sair do botão, a entrada permanece encerrada, com opacity 1, transform none e animation none no convite.

O botão Copiar número concluiu a promessa do Clipboard API e apresentou o status de sucesso. A comparação pela leitura de clipboard do conector retornou false; portanto, não confirma independentemente o conteúdo da área de transferência do sistema. Essa limitação do conector já aparece nas rodadas anteriores. O endereço tel foi conferido sem realizar chamada telefônica. Não houve teste de falha de clipboard nesta rodada.

### Movimento e entrega

`motion.json` registra entrada intermediária no celular e na janela real: opacity aproximadamente 0,847 e deslocamento de 0,77 px, chegando a opacity 1 e transform none. Voltar à seção não reinicia a entrada. O contorno usa frame-draw e o botão responde com preenchimento azul. Na URL padrão, a preferência real reduce deixou título/convite/contorno com animation none e transições de 0 s. O parâmetro motion=full só habilita inspeção no desenvolvimento, sem mudar preferências do sistema.

`06-contato-brave-final.jpg` mostra a janela real. `02-mobile-contato.jpg` e `05-mobile-rodape.jpg` mostram a leitura móvel e sua continuação; `04-mobile-320.jpg`, a largura mínima; `03-tablet-900.jpg`, a composição dividida com foco no botão. Algumas capturas com override exigiram clip calculado em coordenadas do documento porque a captura padrão retornava uma miniatura. O conector pode ocultar a barra e alterar o clientWidth durante a captura; não são comparações pixel a pixel. Recortes de continuação podem mostrar o cabeçalho sobre parte do conteúdo já rolado.

`final-browser.json` registra seis seções, quatro seletores, quatro logos carregados, quatro etapas, três princípios, cinco perguntas, um rodapé e nenhum destino de âncora ausente. `console.json` está vazio desde a última recarga. Override removido e aba mantida em http://127.0.0.1:4173/?motion=full#contato.

Build e orçamento passaram. JavaScript gzip: 82.570 bytes; CSS gzip: 8.646 bytes. Acréscimo total de 1.487 bytes gzip sobre a revisão 16. Nenhuma dependência, fonte ou imagem nova no site; a anotação e os ícones foram reutilizados. Medição em `performance-build.json`. O empacotamento existente foi preservado e não houve publicação.

Sem problema bloqueante reproduzido nos cenários observados. Não foram testados aparelhos físicos, outros motores, leitor de tela, rede móvel real ou ligação telefônica. Aprovação visual desta seção pendente com o usuário. O briefing completo continua futuro nesta revisão histórica.

final result: passed

## Décima oitava iteração — briefing em etapas

14/11/2026. Após aprovar o contato, o usuário autorizou o formulário em etapas como prévia, sem enviar dados. Implementadas Necessidade, Contexto, Contato e Revisão em dialog nativo separado do telefone. Backup anterior em `docs/revisions/antes-briefing-v18.zip`. As seis seções e o rodapé mantêm sua composição.

As quatro imagens em `docs/reference/briefing/` foram abertas e inspecionadas. Preservados painel branco, logo oficial, progresso de três etapas, título à esquerda/campos à direita, linhas finas, seleção azul com marcadores e empilhamento móvel. A tipografia segue a Manrope 400 aprovada no site atual; não é reprodução pixel a pixel das pranchas. Opções incluem Site, Sistema sob medida, Aplicativo, IA/integração/automação, Melhorar uma solução existente e Ainda não sei.

### Layout e conteúdo

`docs/qa/briefing-v18/layout-final.json` e `layout-checks.json` registram 36 cenários aprovados: quatro telas em 320×740, 390×844, 600×800, 768×1024, 899×800, 900×800, 1200×800, 1920×900 e janela real Brave/Pessoal 1707×759 CSS/DPR 1,5. As oito primeiras dimensões foram simuladas no próprio Brave. Conferidos ausência de overflow horizontal, contenção dos campos, títulos sem colisão com cabeçalho, botões/opções com pelo menos 44 px, coluna única abaixo de 900 px, duas acima e um único dialog ativo.

Até 599 px, o painel ocupa a janela; conteúdo rola internamente e Fechar permanece acessível. O contexto completo de 2.000 caracteres, com quebra de linha e palavra longa, foi revisado em 320 px sem escape horizontal. A seleção, campos e ações seguem legíveis nas capturas desktop e celular. A opção width 100vw evita um segundo espaço de scrollbar no painel móvel; scrollbar-gutter stable evita mudanças de largura no documento ao abrir/fechar.

### Validação, navegação e prévia

`interaction.json` registra necessidade vazia, contexto composto apenas por espaços, nome/e-mail vazios e e-mail incompleto bloqueados com mensagem e foco no primeiro campo. Enter em e-mail inválido não navega ou envia; Enter no contexto insere uma linha. O limite de 2.000 caracteres foi conferido digitando além do limite. E-mail com sinal de mais passou pela validação de formato. A revisão mostra o contexto inteiro e remove espaços externos de nome/e-mail.

Voltar e Editar briefing preservam respostas; fechar e reabrir retoma o mesmo passo. A seleção do hero preenche somente a primeira abertura, sem substituir o rascunho depois. Recarregar limpa tudo. Cinco entradas (título do hero, mão, clientes, processo e contato) abrem o briefing e recuperam foco ao fechar. Os convites da apresentação e perguntas continuam abrindo o telefone. Nenhuma chamada foi realizada.

Radios respondem às setas sem avançar automaticamente; Tab/Shift+Tab permanecem no painel; Escape e Fechar retornam ao acionador. Um teste com teclas nativas Return/Escape confirmou scrollY 3289,333 e largura de página 1692 px antes, durante e depois do painel, sem salto de fundo. Foco e backdrop também foram verificados. Alguns comandos do conector reportaram Detached após a ação; o estado foi relido e os cenários restantes retomados, sem erro correspondente no console da aplicação.

O código intercepta submit com preventDefault e guarda apenas estado React em memória. Inspeção dos arquivos do briefing não encontrou API, fetch, sendBeacon, XHR, WebSocket, storage, cookies, action de formulário ou transmissão de respostas na URL. A URL permaneceu estável nos testes. Não foi realizada captura de pacotes de rede; a conclusão sobre a prévia se baseia no fluxo observado e no código. Os dados de QA são exemplos; o formulário entregue começa vazio.

### Movimento, peso e entrega

`motion.json` registra entrada curta do painel e etapa: opacidade intermediária 0,717682 e deslocamento de 1,41159 px, chegando a opacidade 1/transform none. Foco ou toque encerra a entrada daquela etapa. Na URL normal com preferência real reduce, painel/etapa têm animation none e botões transition 0s. As animações adicionais usam somente CSS, sem loop, timer contínuo, imagem, fonte ou dependência nova.

Build e orçamento passaram após a última mudança de código. JavaScript: 85.615 bytes gzip; CSS: 10.223 bytes gzip; acréscimo conjunto de 4.622 bytes sobre a revisão 17. Fonte, mão e logos mantêm os pesos anteriores. Resultado copiado para `docs/qa/briefing-v18/performance-build.json`. Esses valores são tamanhos de assets, não desempenho medido em rede móvel.

Capturas 01–04 mostram as quatro telas na janela real; 05–07 mostram necessidade, contato e revisão no celular simulado. `08-briefing-brave-final.jpg` mostra a entrega limpa, sem dados de teste. `console.json` está vazio desde a recarga final. `final-browser.json` registra override de viewport removido e formulário inicial aberto no Brave. Capturas móveis usam clip calculado pela posição no documento; o conector pode ocultar scrollbar, portanto não representam comparação pixel a pixel.

Sem problema bloqueante reproduzido nos cenários observados. Não foram testados aparelho físico, leitor de tela real, outros motores ou rede móvel real. Não houve backend, envio ou publicação. A avaliação visual do briefing permanece com o usuário/time.

final result: passed

## Décima nona iteração — revisão geral

14/11/2026. Briefing aprovado; usuário autorizou revisão de todas as seções, formulário, animações e responsividade, com correções e prévia sem envio. Auditoria combinou capturas atuais, interação no Brave/Pessoal, medidas DOM, inspeção de código e verificações existentes. Relatório por passo com imagens em `docs/REVISAO-GERAL.md`; evidências em `docs/qa/general-v19/`.

Encontrado e corrigido: em 844×390, Menu → Vamos conversar herdava scrollTop 315,33 px, ocultando título e fechamento. InfoDialog agora reinicia scrollTop antes do foco ao trocar/abrir painel; cabeçalho sticky conserva marca/Fechar durante rolagem. O padding foi redistribuído sem alterar a identidade. Após a correção: scrollTop 0, título visível e Fechar em 34,67 px mesmo ao rolar até a cópia do telefone. Alterações de código em InfoDialog.jsx e styles.css; diff em changes.patch e backup em docs/revisions/antes-revisao-geral-v19.zip.

checks-final.json: 14 medidas de página, 14 de briefing, seis de painel e dez da fotografia, todas aprovadas. Larguras de 320 a 2560 px; janela nativa 1707×815 CSS/DPR 1,5. Verificador da fotografia usa alpha e os retângulos dos controles reais: o contêiner vazio das ações gerava falsos positivos. Uma medição afetada pela ocultação transitória da scrollbar durante screenshot foi substituída após estabilizar; os registros iniciais foram mantidos como diagnóstico.

38 registros de fluxo incluem validação, limite de 2.000 caracteres, revisão/edição/retomada, radios, retorno de foco, menu e correção reproduzida. Navigation.json registra destinos do rodapé/menu e histórico voltar/avançar. Services.json confirma quatro seleções e descrição/interface correspondente. Motion.json registra entrada, repouso, resposta da mão, pausa/conclusão dos clientes e preferência reduzida. Console vazio na rodada. Dados fictícios limpos por recarga; viewport restaurado e aba mantida no início da prévia.

Build e orçamento passaram: JS 85.618 bytes gzip, CSS 10.330 bytes gzip, mais 110 bytes combinados em relação à revisão 18. Quatro testes existentes de empacotamento/roteamento passaram. Sem dependências, assets ou fontes novos, publicação, ligação ou envio de briefing. A inspeção de fonte não encontrou integração de envio/persistência no frontend; não houve captura de tráfego.

Limites: celular/tablet simulados, sem dispositivo físico, leitor de tela real, outro motor ou rede móvel. Comandos de zoom via conector não alteraram a escala; zoom real não validado. Sem problema bloqueante reproduzido no estado final, sem alegação de conformidade completa de acessibilidade.

final result: passed


## Revisão 20 — Construção em perspectiva integrada

16/11/2026. O usuário aprovou a proposta refinada e autorizou sua integração à seção Como trabalhamos do site principal, retirando Ver sequência/play. A nova seção mantém a composição e as interações manuais. Não existe reprodução automática do processo. O CTA abre o briefing em etapas já existente; nenhuma alteração no envio ou armazenamento de dados.

### Comparação visual

Fonte aprovada: `docs/qa/process-perspective-v20/prototipo-aprovado.png` (1692 × 753). Implementação: `docs/qa/process-perspective-v20/final-brave.png` (1692 × 808), etapa Desenhar, na janela real do Brave/Pessoal. Viewport CSS 1707 × 815, conteúdo 1692px, DPR 1,5. O capturador normaliza a imagem; não foi inferido viewport a partir do raster.

As duas imagens foram abertas juntas na mesma entrada de comparação. Mesmo estado e mesma largura visual; a altura e o cabeçalho diferem. Foram comparadas as regiões de conteúdo, sem alegação de igualdade pixel a pixel. Diferenças intencionais: cabeçalho real do site, retirada do play e das ferramentas do protótipo, hierarquia h2/h3, CTA conectado ao briefing existente e entrada quando a seção chega à tela. Não foram necessárias novas artes ou recortes para a comparação: títulos, legenda, arte e resultado estavam legíveis nas capturas originais.

Superfícies conferidas: Manrope regular e hierarquia leve preservadas; largura e distribuição diagonal equivalentes à proposta; paleta branca/bege/preta/azul mantida; mesma ilustração WebP sem distorção; textos de etapa/entrega preservados. A remoção do play não deixou uma área vazia reservada. Nenhum achado P0/P1/P2 reproduzido na comparação final.

### Navegação, movimento e responsividade

No Brave conectado: link Como trabalhamos do cabeçalho posicionou a seção em top 88px, imediatamente abaixo do cabeçalho; menu móvel fechou e transferiu foco para como-trabalhamos, com chegada em aproximadamente 70px. Seleção direta, clique no marcador e End funcionaram. Resultado e indicador permaneceram sincronizados; o marcador chegou aos pontos esperados (Entender 17,08%/83,88%; Desenhar 36,6967%/68,5457%). Não há avanço automático ou botão de play.

“Conte seu projeto” abriu o briefing existente na etapa de necessidade, vazio e com aviso de prévia local. Escape fechou o painel e restaurou foco a process-contact. Tab prosseguiu para a ação da seção seguinte. Nenhum dado foi preenchido ou enviado. A implementação do briefing permaneceu idêntica.

Frame responsivo no próprio Brave: 320, 390, 768 e 1024px de conteúdo. Sem overflow horizontal da página ou dos botões. Em 320px, indicador com alvo 44 × 44 e etapas com aproximadamente 129 × 54px. Capturas mobile-320.png, mobile-390.png e tablet-1024.png; medidas em responsive-checks.json. O frame compensa a scrollbar do Windows. Não é um teste em dispositivos físicos.

Preferência real do Brave: reduce. Na URL padrão, a seção retornou data-motion=off, animation:none e transition:0s; selecionar Entender posicionou o marcador instantaneamente e atualizou a entrega. Na prévia local `?motion=full`, data-motion=on/data-active=true e o marcador usa a interpolação animada já aprovada. A configuração do usuário não foi alterada. A animação não roda em loop ocioso e pausa com aba oculta/fora da seção. A entrada CSS só é habilitada após a primeira chegada; não existe timer de sequência.

A seção seguinte começa exatamente no fim desta (gap medido 0px). Console consultado sem erros. Nenhuma imagem quebrada na seção. Aba temporária de QA fechada; prévia final mantida no Brave. O arquivo continuacao.png é uma captura intermediária que mostrou um frame anterior à atualização; não é usado como prova do estado final.

### Código, peso e verificações

Somente quatro arquivos existentes de src mudaram, conforme changed-source.json: ProcessSection.jsx, ProcessSection.css, content.js (detalhes das etapas) e App.jsx (prop de prévia de movimento). Os demais componentes e o CSS global mantiveram os hashes anteriores. A arte process-stairs.webp foi copiada do protótipo, com 41.448 bytes e lazy loading. Não houve dependências novas.

- npm run build: passou.
- npm run check:budgets: todos os limites passaram; JavaScript 86.965 bytes gzip, CSS 11.287 bytes gzip. Ilustração do processo abaixo do novo limite de 80KiB.
- npm run test:sites: quatro testes existentes passaram.
- Inspeção do novo componente: sem API, storage, timer de sequência ou transmissão de dados.

Backup em docs/revisions/process-perspective-v20-before. As medidas de peso não representam desempenho de usuários reais. Não foram testados aparelhos físicos, outros motores ou leitores de tela. Não houve publicação, envio, ligação ou integração de backend.

final result: passed

## Revisão 24 — Fichas de possibilidades no briefing

17/11/2026. O usuário delegou a escolha entre os sete protótipos. Selecionada a proposta 05, Fichas de possibilidades, da revisão v3. Integração restrita ao briefing: bandeja, seis fichas, seleção azul, fluxo em quatro etapas, navegação e movimento. O usuário autorizou o navegador interno após falhas do Brave. Não houve publicação, backend, envio ou persistência de respostas.

### Fonte e comparação

Fonte: docs/qa/briefing-fichas-v24/referencia.png, cópia exata de ../referencias/briefing-prototipos/docs/references/05-fichas.png. Implementação: width-1536.png na mesma pasta, obtida no site principal em http://127.0.0.1:4173/?movimento=on após abrir Conte seu projeto. Estado: Necessidade, Site selecionado, três etapas no cabeçalho, entrada concluída e foco retirado da ficha. Fonte e render têm 1536 × 1024 pixels; viewport medido 1536 × 1024 CSS, conteúdo útil de 1520,67 px devido à reserva da scrollbar. Sem redimensionar a interface ou retocar o render. comparison-meta.json preserva as medidas.

Comparação conjunta inspecionada em comparacao-desktop.jpg (fonte à esquerda, implementação à direita), além do recorte comparacao-detalhe.jpg de fichas, texto e ícones. A composição, hierarquia e materiais foram preservados. Diferenças intencionais: controle de movimento, retorno com seta, nenhuma necessidade selecionada automaticamente na primeira visita e aba Prévia após alcançada. A imagem fonte mostra Site selecionado; esse estado foi reproduzido deliberadamente para comparar. As etapas posteriores preservam os conteúdos e as regras do briefing principal em uma superfície bege coerente com a direção escolhida.

### Achados e correções

- P2 corrigido: no celular, Melhorar uma solução existente ultrapassava a aba azul e perdia contraste. A ficha selecionada agora fica inteiramente azul, com texto e ícone brancos; a miniatura de Site conserva superfície branca. Antes: mobile-long-choice.png. Depois: mobile-long-choice-fixed.png, aberto e inspecionado.
- P2 corrigido: em 320 px, texto e indicador de escolha disputavam espaço. O título agora reserva 23 px à direita. Evidência final: mobile-320-label-fixed.png, seleção IA, aberto e inspecionado. Não há overflow horizontal.
- P2 corrigido: ao editar um campo já visitado, usar o progresso para avançar poderia falhar silenciosamente. A navegação valida todas as etapas anteriores, mostra o erro e foca o campo. Ver functional-checks.json.
- P3 residual: iluminação, textura da bandeja e traços dos ícones diferem ligeiramente da imagem gerada. Foram reaproveitados os assets reais e ícones Phosphor do protótipo escolhido. Não há promessa de igualdade pixel a pixel.

### Superfícies verificadas

Tipografia: Manrope local, título de peso 400, hierarquia leve, quebras e entrelinhas próximas da referência. Campos têm pelo menos 16 px; opções usam 14–16 px no celular. Espaçamento: proporção 3:2 no desktop, bandeja central, margens, título e CTA alinhados à fonte; telas baixas limitam a largura da primeira composição para caber a ação. Cores: branco, bege, preto e azul #315DF4, medido como rgb(49, 93, 244) no CTA. Imagens: quatro WebP reais do protótipo, sem desenhos substitutos ou novas dependências; 19.926 bytes no total e montagem somente ao abrir. Conteúdo: seis necessidades reais, quatro etapas completas, validação, edição, copiar resumo e aviso de prévia sem envio.

### Interação, movimento e responsividade

No navegador interno, foram percorridos os quatro passos em desktop e em 390 × 844, com dados fictícios. Capturas desktop-necessidade-final.png, desktop-previa-final.png e mobile-necessidade/contexto/contato/previa.png. A captura final usada para a comparação da primeira etapa é width-1536.png, que substitui os estados transitórios anteriores. O retorno ao contato foi confirmado após um frame: foco em #contact-start, dialog fechado e posição da página restaurada. Reabrir manteve Aplicativo selecionado.

width-checks.json registra 320 × 740, 650 × 800, 1280 × 800, 1536 × 1024 e 2560 × 1200, todos sem overflow horizontal e com Fechar acessível. Em tablet/celular, os cards ficam em grade e a rolagem é vertical; a ação segue o conteúdo. Em desktop, a ação cabe na primeira tela. O campo e a prévia longa podem rolar naturalmente.

motion-checks.json confirma animação briefing-file-in de 0,95 s, opacidade final 1, e animation none/duration 0s após pausar. A entrada é escalonada em 80 ms por ficha; seleção/hover têm elevação discreta e os textos transitam por 600 ms. Sem loop contínuo. A preferência do sistema define o início, salvo escolha explícita de movimento no protótipo. O CSS global continua respeitando movimento reduzido nas demais seções.

O teste check-integration.mjs passou seis grupos de regressão: serviço inicial e movimento reduzido/ativação/pausa; fluxo e validações; edição e validação pelo progresso; fechamento/retomada; Tab/Shift+Tab e cancelamento nativo; ausência de chamadas de envio e escritas em storage. O console do navegador consultado não apresentou erros ou avisos nesta revisão. Não foram acionados o telefone ou Copiar resumo nos testes do navegador.

Build final passou, quatro testes de empacotamento passaram e todos os orçamentos passaram: JavaScript 90.584 bytes gzip (limite 92.160), CSS 9.823 bytes gzip (limite 12.288), artes do briefing 19.926 bytes (limite 24.576). source-changed.json confirma alterações somente em App.jsx, styles.css e BriefingDialog.jsx/.css dentro de src. As seis seções foram preservadas. Backup em docs/revisions/briefing-fichas-v24-before.

Limites: viewports emulados, sem aparelho físico, teclado virtual, leitor de tela ou nova validação no Brave; sem benchmark de FPS. A aprovação estética continua com o usuário. Nenhum P0/P1/P2 permanece identificado nos estados revisados.

final result: passed

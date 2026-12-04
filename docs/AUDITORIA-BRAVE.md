# Auditoria da primeira tela no Brave

Registro da quinta revisão, cuja composição foi aprovada posteriormente pelo usuário. A rodada atual é a revisão geral 19, documentada em `REVISAO-GERAL.md`, `../design-qa.md` e `qa/general-v19/`. O briefing aprovado está registrado em `qa/briefing-v18/`. As seis seções anteriores foram preservadas. Contato em `qa/contact-v17/`, perguntas em `qa/faq-v16/`, apresentação em `qa/about-v15/`, processo em `qa/process-v14/`, movimento dos clientes em `qa/clients-motion-v13/`, seu layout em `qa/clients-v12/` e correção da base da mão em `qa/seam-v11/`. Os números e capturas abaixo são históricos.

13/11/2026. Escopo: abertura, navegação, painéis de serviços/processo/contato, teclado, movimento e adaptação de tamanho. Inspeção e ações na aba existente do usuário, no Brave, perfil Pessoal. Não foi usado o navegador integrado como evidência desta rodada.

Resultado: escala e hierarquia revisadas, enquadramento da mão corrigido e ação final do painel de serviços desobstruída. Os cenários técnicos descritos passaram; a avaliação visual do usuário continua pendente. O site permanece local, sem backend ou publicação.

## 1 — Abertura: corrigida nos cenários observados

O estado inicial tinha logo e textos de apoio grandes, título pesado e mão ampliada pela largura, com recorte excessivo em uma janela baixa. Isso afastava a página da direção escolhida. A revisão usa título regular, tamanhos menores para navegação e apoio, e fotografia dimensionada pela largura e pela altura disponível. A referência continua sendo a composição Gesto humano, com a logo oficial e a paleta original.

O viewport real inicial era 1707×815 CSS, DPR 1,5. Após remover os overrides de teste, o navegador informou 1707×759, DPR 1,5. Não foi alterado o zoom do usuário nem inferida a resolução CSS pelo tamanho de um raster. As duas alturas foram verificadas. A captura final abaixo corresponde à janela real de 1707×759; não é uma imagem gerada nem uma composição montada para apresentação.

![Abertura final no Brave](qa/brave/15-abertura-final.jpg)

Antes da correção: [captura inicial desta rodada](qa/brave/01-antes.jpg). A diferença de altura entre antes e final impede tratá-las como comparação pixel a pixel. A hierarquia e a distribuição foram também comparadas visualmente com a referência fornecida pelo usuário; não há promessa de igualdade entre formatos de tela diferentes.

## 2 — Navegação e informações: funcionais

O que fazemos abre a oferta completa: sites, sistemas, aplicativos e IA/automações. Como fazemos abre as etapas da parceria. Ambos levam ao contato. A navegação funciona por mouse e teclado, com foco no título ao abrir e retorno ao acionador ao fechar.

Foi identificado e corrigido um problema adicional: a tipografia e os espaçamentos do painel de serviços colocavam parte do CTA abaixo da superfície visível. Com título limitado a 44 px e linhas mais compactas, conteúdo e ação cabem na janela de 815 px. Em janelas menores o painel mantém rolagem interna.

![Painel de serviços com ação visível](qa/brave/03-servicos.jpg)

![Painel de processo](qa/brave/04-processo.jpg)

Essas capturas registram os painéis nesta rodada; o refinamento posterior da posição da mão não alterou seus conteúdos e controles. São resumos temporários da primeira tela, não as futuras seções completas.

## 3 — Contato: fluxo funcional, cópia com limite de verificação

O CTA principal, o botão entre os dedos e a navegação abrem o mesmo contato. O número permanece legível, com ações de ligar e copiar. Escape e Fechar encerram o painel; o foco retorna ao acionador original, inclusive após passar de processo para contato. O corpo fica bloqueado durante a abertura.

![Contato com confirmação de cópia](qa/brave/05-contato.jpg)

A Clipboard API resolveu com sucesso e a interface exibiu “Número copiado”. A leitura/colagem independente não pôde ser confirmada nesta rodada: a automação utiliza uma área de transferência virtual que permaneceu vazia. Isso limita a evidência de cópia; não foi tratado como falha confirmada da aplicação nem como teste completo da área de transferência do sistema. O destino `tel:+5534999367010` foi inspecionado; nenhuma ligação foi realizada.

## 4 — Celular e tamanhos intermediários: funcionais nas simulações

Abaixo de 1120 px, conteúdo e CTA vêm antes da mão. O menu tem entradas claras e o contato permite retornar à tela principal. Os tamanhos menores foram simulados no próprio Brave; não são testes em aparelhos físicos.

![Abertura em 390 px](qa/brave/07-celular.jpg)

![Menu móvel](qa/brave/08-menu-celular.jpg)

![Contato no cenário de 320 px](qa/brave/11-contato-320.jpg)

Em 320 px, o painel rola verticalmente e mantém as ações acessíveis. O telefone clicável foi ajustado e medido com altura mínima de 44 px; os botões de ação têm 52 px. Não houve overflow horizontal do painel. No caminho Menu → Contato → Escape, o foco retornou ao Menu.

O scrollbar clássico reduz a área útil em algumas simulações; os arquivos registram `innerWidth`, `clientWidth` e DPR separadamente. O raster retornado pelo capturador pode ter dimensões diferentes do viewport CSS; não foi ampliado para aparentar outro dispositivo.

## 5 — Teclado, movimento e carga: verificações concluídas com limites

O primeiro Tab revela o atalho Pular para o conteúdo; Enter leva o foco ao elemento `main`. Nos painéis, Tab e Shift+Tab permanecem nos controles do diálogo. Escape devolve o foco, inclusive quando o conteúdo do painel muda. A logo retorna ao início. O foco visível foi inspecionado, não somente inferido pelo código.

![Atalho de teclado com foco visível](qa/brave/14-foco-teclado.jpg)

A entrada da mão, quadro e anotação dura 950 ms. Foi observada com opacidade e deslocamento intermediários, enquanto o título ficou estático. Um realce fino do contorno dura 2,4 s, com atraso de 700 ms e um ciclo. Ao final, o conjunto retorna a `transform: none` e o realce fica invisível. Não há animação infinita, biblioteca de movimento, vídeo ou fonte remota.

O Brave informou `prefers-reduced-motion: reduce`. Na URL padrão, entrada e realce ficaram desativados. A prévia `?motion=full` permite avaliar movimento somente no desenvolvimento, sem mudar a configuração do usuário. Evidências: [entrada](qa/brave/motion-entry.json), [movimento reduzido](qa/brave/motion-reduced.json) e [estado final/console](qa/brave/final-browser-check.json).

## Medidas e verificações finais

| Cenário CSS | DPR observado | Resultado de layout |
|---|---:|---|
| 1707×759 — janela real final | 1,5 | Passou |
| 1707×815 — altura original, override | ~1 | Passou |
| 1920×900 | ~1 | Passou |
| 1366×768 | ~1 | Passou |
| 1280×600 | ~1 | Passou, rolagem vertical natural |
| 1120×768 | ~1 | Passou, composição desktop |
| 1119×768 | ~1 | Passou, composição empilhada |
| 768×1024 | ~1 | Passou |
| 390×844 | ~1 | Passou |
| 320×740 | ~1 | Passou |

As dez amostras finais estão em [layout-checks.json](qa/brave/layout-checks.json). O [resultado](qa/brave/layout-results.json) verifica largura da página/faixa bege, margem externa limitada, ausência de rolagem horizontal, margem mínima de 8 px entre textos e pixels opacos da mão e ausência de interseção com o quadro. A inspeção visual do navegador complementou essas medidas; ausência de colisão sozinha não foi usada como aprovação estética.

`npm run build` e `npm run check:budgets` passaram. JavaScript: 67.881 bytes gzip; CSS: 3.502 bytes gzip; mão 800 px: 69.594 bytes; mão maior: 132.934 bytes. Nenhum aviso/erro retornado na consulta final ao console. Esses pesos não equivalem a Core Web Vitals ou desempenho em conexão móvel real.

Os arquivos de imagem usados neste relatório foram salvos e inspecionados após a captura. Overrides de viewport foram removidos e a aba real ficou aberta na prévia. Sem validação em Safari, Firefox, celular físico ou leitor de tela nesta rodada; não há alegação de conformidade integral de acessibilidade. A confirmação independente do conteúdo da área de transferência permanece como limite específico do teste automatizado.

# Revisão geral — WinfraBR

14/11/2026 · revisão 19 · prévia local, sem publicação ou envio de briefing.

Revisão de navegação, clareza visual, teclado, animações, responsividade e formulário no Brave/Pessoal do usuário. Janela real de 1707×815 CSS, DPR 1,5. As capturas e medidas deste relatório foram obtidas nesta rodada, sem usar testes antigos como prova do estado atual.

## Resultado e correção

Foi reproduzido um problema ao rolar o menu até “Vamos conversar” em uma janela de 844×390: o painel de telefone herdava scrollTop 315,33 px; título e Fechar ficavam acima da área visível. A troca agora reinicia a rolagem antes de focar o título. O cabeçalho do menu/telefone permanece visível ao rolar, preservando logo, espaçamentos, cores e conteúdo.

Após a correção, o painel abriu com scrollTop 0, título em 157,53 px e Fechar em 34,67 px. Ao rolar até Copiar número, Fechar continuou em 34,67 px. Verificados também 320×568, 390×844, 768×1024 e a janela real, sem overflow horizontal ou botões menores que 44 px.

Antes:

![Painel com título e fechamento fora da área visível](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/19-contact-scroll-bug.jpg>)

Depois, na mesma largura e altura:

![Painel abrindo no início após a correção](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/20-contact-scroll-fixed.jpg>)

## Passo 1 — Abertura e oferta: aprovado nos cenários testados

Os quatro serviços alternam descrição, seleção e interface entre os dedos; clicar novamente desmarca. A seleção inicial preenche a necessidade do briefing. CTA principal e botão da mão abrem a prévia. Pular para o conteúdo aparece com Tab e leva o foco ao main. Não houve mudança na composição aprovada.

A conferência da fotografia usa seu canal alpha, em vez de tratar a área transparente como colisão. Dez medidas passaram com distância mínima de 8 px entre fotografia/textos e interface/textos. A base permanece pelo menos 30 px sob a faixa nos tamanhos medidos. Uma medição inicial usou o contêiner vazio das ações, gerando falso positivo; a coleta final mede os dois controles reais separadamente.

![Abertura no Brave do usuário](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/01-hero-before.jpg>)

## Passo 2 — Clientes: aprovado nos cenários testados

As quatro marcas carregam sem distorção. Grade de quatro colunas no desktop e 2×2 no celular, com legendas e CTA acessível. A sequência de contornos foi observada em execução, pausada fora da tela e concluída sem repetição infinita. Nenhum projeto confidencial foi exposto.

![Clientes no desktop](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/02-clientes-before.jpg>)

## Passo 3 — Como trabalhamos: aprovado nos cenários testados

As quatro etapas e seus resultados permanecem legíveis; a leitura passa para uma sequência vertical em telas menores. Entradas curtas, com conteúdo estável ao final. O convite abre o briefing e Escape devolve o foco ao acionador.

![Etapas do trabalho no desktop](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/03-processo-desktop.jpg>)

## Passo 4 — A WinfraBR: aprovado nos cenários testados

Título, apresentação, composição e princípios respeitam a ordem de leitura móvel. Vamos conversar abre o telefone; Conheça nosso processo mantém a âncora existente. Foram observadas opacidade intermediária e chegada ao repouso, sem alterar dimensões do layout.

![Apresentação da empresa no desktop](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/04-empresa-desktop.jpg>)

## Passo 5 — Perguntas: aprovado nos cenários testados

As cinco respostas abrem/fecham por Enter e Espaço. Foi possível fechar a primeira e abrir as outras quatro simultaneamente. O contato funciona e devolve foco. Perguntas e respostas crescem naturalmente no celular, sem truncamento horizontal.

![Perguntas frequentes no desktop](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/05-perguntas-desktop.jpg>)

## Passo 6 — Contato, menu e rodapé: corrigido e validado

Os seis destinos do menu/rodapé levam à seção correspondente; o foco acompanha a navegação. Voltar/avançar do navegador preservou os destinos A WinfraBR/Contato. O telefone mantém o endereço tel confirmado, sem executar chamada. Copiar número apresentou sucesso após a operação; não foi lido o clipboard do sistema para confirmar independentemente seu conteúdo.

Menu e painel de telefone receberam a correção descrita acima. Abrir/fechar por teclado manteve a página em scrollY 4438 e largura 829 px no cenário de janela baixa. O briefing conserva sua própria regra de retomada.

![Contato e rodapé no desktop](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/06-contato-desktop.jpg>)

## Passo 7 — Briefing: aprovado como prévia

Necessidade → contexto → contato → revisão foram percorridos com dados fictícios. Campos vazios, espaços em branco e e-mail incompleto recebem mensagens; o primeiro problema recebe foco. Um preenchimento de teste acima de 2.000 caracteres foi bloqueado pela validação; exatamente 2.000 foram aceitos e exibidos na revisão. Enter no contexto insere linha; na etapa de contato, valida antes de avançar.

Voltar, editar, fechar e reabrir preservam respostas/progresso. Tab/Shift+Tab permanecem no painel, Escape retorna ao acionador e a recarga limpa o rascunho. As quatro telas foram medidas em celular, tablet e desktop; a revisão longa também foi verificada na orientação horizontal.

![Revisão do briefing com dados fictícios](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19/10-briefing-revisao.jpg>)

## Cobertura e limites

O arquivo checks-final.json reúne 14 medidas de página, 14 de briefing, seis de menu/telefone e dez verificações da fotografia, todas aprovadas. Página: 320×568, 390×844, 600×800, 700×800, 899×800, 900×800, 1000×800, 1199×800, 1200×800, 1366×600, 1920×1080, 2560×1440, 844×390 e a janela real. Não há overflow horizontal ou colisão entre título, descrição e interface da mão nesses cenários.

Movimento reduzido real do Brave: nenhuma animação CSS ativa nos elementos visíveis, movimento do ponteiro desativado e sequência dos clientes desligada. Com a prévia de movimento habilitada, a mão passou de opacidade 0,468/deslocamento 14,90 px ao repouso, e respondeu ao ponteiro em 1,2×1,64 px. Interagir com o briefing encerrou sua entrada. Não foi adicionada biblioteca de animação.

Build e orçamento passaram: JS 85.618 bytes gzip, CSS 10.330 bytes gzip, acréscimo conjunto de 110 bytes sobre a revisão 18. Os quatro testes existentes de empacotamento/roteamento passaram; não substituem o QA de interface. Console sem avisos/erros durante a rodada. Não há novo asset, fonte ou dependência.

O código do briefing usa estado React em memória e intercepta submit; não contém endpoint de envio, API, storage, cookies ou respostas na URL. Nenhum dado foi enviado, nenhuma ligação foi realizada e nada foi publicado. A conclusão sobre ausência de envio combina inspeção de código e fluxo observado; não houve captura de pacotes.

Tamanhos móveis são simulações no Brave, não aparelhos físicos. Atalhos de zoom enviados pelo conector não alteraram a escala, portanto zoom real de 200% não foi validado. Leitor de tela real, outros motores e desempenho em rede móvel não foram testados; não se declara conformidade WCAG completa. Algumas ações do conector exigiram nova leitura após Detached; capturas/medidas transitórias foram substituídas por estados estáveis. Não confundir a ocultação temporária da scrollbar na captura com mudança do CSS.

## Entrega

Prévia aberta em [127.0.0.1:4173](http://127.0.0.1:4173/?motion=full), sem override de viewport, no início da página, sem modal aberto ou dados de teste. A URL normal respeita a preferência de movimento do navegador; motion=full é exclusivo de desenvolvimento.

Evidências: [pasta da revisão](<F:/Fabrica de Software WINFRA/Projeto Site/docs/qa/general-v19>). Backup: [antes da revisão 19](<F:/Fabrica de Software WINFRA/Projeto Site/docs/revisions/antes-revisao-geral-v19.zip>). Alterações de código restritas a InfoDialog.jsx e styles.css.

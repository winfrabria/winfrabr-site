# WinfraBR — novas direções, 23/11/2026

Prévia local: http://127.0.0.1:4396/otica/?capas=todas

Esta revisão substitui a galeria de capas rejeitada. Cada proposta apresenta uma abertura, uma composição de clientes e uma organização de serviços próprias. As demais seções do protótipo foram preservadas. Nada foi publicado ou integrado ao site aprovado servido em 4173.

| Direção | Abertura | Clientes | Soluções |
| --- | --- | --- | --- |
| 01 Além da tela | Interfaces suspensas e título central | Assinaturas em faixa bege | Quatro painéis expansíveis |
| 02 Em construção | Cursor com profundidade e seleção sobre azul | Faixa contínua, pausável | Abas com interface em perspectiva |
| 03 Atlas digital | Composição editorial e duas interfaces | Índice por teclado, marca em destaque | Quatro exemplos em mosaico |
| 04 Profundidade | Fundo preto, planos de software e automação | Parede de quatro marcas | Demonstração em palco escuro |
| 05 Uma ideia se abre | Planos abertos e aplicativo ao lado | Cartões em leque, seleção manual | Escolha pela necessidade |
| 06 Feito com intenção | Tipografia com volume e movimento | Marcas em composição assimétrica | Índice editorial e exemplo selecionado |

As URLs usam `?estudo=editorial`, `azul`, `atlas`, `imersa`, `oficina` e `assinada`. A galeria acrescenta `motion=full` para permitir avaliar o movimento; `motion=off` o desliga. Sem parâmetro, a preferência de movimento reduzido do sistema é respeitada. O botão do cabeçalho permite pausar. Movimento decorativo pausa fora da tela e quando a aba fica oculta.

## Demonstrações

Quatro interfaces em HTML: site fictício de viagens, portal de colaboração, aplicativo de experiências e triagem de uma solicitação. As ações alteram apenas o estado da página. Não são cases de clientes; a automação é uma sequência demonstrativa, não uma execução de IA real. Somente Onze News, HWN Engenharia, MRA Nelore e Lies Intimates aparecem como clientes, com os arquivos oficiais existentes.

O briefing recebe o serviço selecionado, valida as três etapas e apresenta um resumo editável. Os dados ficam na memória da aba, sem backend, armazenamento persistente ou envio.

## Implementação e verificação

`NovasSecoes.jsx` compõe as três áreas; `Telas.jsx` contém as demonstrações; `conceitos.js` contém o conteúdo; `novas-secoes.css` é a fonte dos estilos. `separar-estilos.mjs` gera CSS comum e por direção na compilação. O estilo das aberturas antigas também carrega somente quando necessário. A profundidade usa transformações CSS, camadas e perspectiva; as novas direções não carregam WebGL, vídeo ou bibliotecas novas de animação.

Rodar `npm run build` e `npm run preview` nesta pasta `otica`. A prévia usa 127.0.0.1:4396. Depois do build, `node estudos/medir-pesos.mjs` mede os arquivos da entrada nova em gzip; não equivale a desempenho de campo. O aviso de chunk grande do build refere-se ao Three.js das alternativas antigas, mantidas disponíveis e carregadas sob demanda.

QA realizado no navegador interno, em viewport de desktop e celular emulado — não em Brave ou aparelho físico. Seis direções verificadas em 1440 × 960, 390 × 844, 768 px e 320 px. Depois da correção do cabeçalho compacto não foi observado transbordamento horizontal. Capturas em `qa/recomposicao/`; a galeria utiliza 18 miniaturas das próprias páginas.

Fluxos exercitados: explorar/voltar no site; aprovar/desfazer no portal; gerar/fechar passe demonstrativo; executar a automação; alternar serviços por teclado; selecionar clientes no índice e no leque; abrir briefing com IA preselecionada, concluir resumo com dados fictícios, fechar com Escape e devolver foco ao CTA; pausar animações. O conteúdo preservado abaixo dessas áreas não recebeu novo redesenho nesta revisão.

## Referências consultadas

- [Cuberto](https://cuberto.com/): tipografia, apresentação de trabalhos e faixa de marcas. Página inspecionada no navegador.
- [Clay](https://clay.global/): composição e movimento tridimensional na abertura. Página inspecionada no navegador.
- [Upward Academy](https://lp.upwardacademy.com.br/promo): página acessada; os vídeos retornaram falha de reprodução. Não foram tratados como vídeos assistidos.
- Fotografia de Sir. Simo no [Unsplash](https://unsplash.com/photos/an-aerial-view-of-a-beach-and-mountains-aupIkcqRzD8), usada apenas dentro das interfaces fictícias de viagem. Derivado local: `midia/costa.webp`.

Não houve geração de imagens nesta revisão. As composições e as interações foram implementadas em código. A escolha visual continua com o usuário.

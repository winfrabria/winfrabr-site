# Projeto Site — WinfraBR

## Publicação — 22/12/2026

Por decisão do proprietário, a produção passou a servir a versão de `prototipo-claude/`. O `vercel.json` gera essa pasta com `npx vite build --config prototipo-claude/vite.config.mjs` e publica `prototipo-claude/dist`. A versão de `otica/` e o `npm run build:vercel` continuam no repositório, sem ser publicados. Detalhes em [prototipo-claude/LEIA-ME.md](prototipo-claude/LEIA-ME.md).

## Publicação — 04/12/2026

Site publicado em **[winfrabr-site.vercel.app](https://winfrabr-site.vercel.app/)**, a partir do repositório público [winfrabria/winfrabr-site](https://github.com/winfrabria/winfrabr-site). Build de produção concluído na Vercel. Os domínios `winfrabr.com.br` e `www.winfrabr.com.br` foram cadastrados, mas a validação de DNS continua pendente. O briefing permanece somente como prévia, sem enviar dados. Consulte o [estado da publicação](docs/PLANO-PUBLICACAO-20261204.md).

## Preparação para GitHub e Vercel — 30/11/2026

A publicação da composição final está configurada em `vercel.json`. Na raiz desta pasta, execute `npm ci` e `npm run build:vercel`; a saída é `dist-vercel`, com o site em `/`. `npm run preview:vercel` abre o pacote local na porta 4397. O build histórico e as prévias de comparação continuam preservados. [Roteiro completo de GitHub, Vercel e domínio](docs/PUBLICAR-VERCEL.md).

O ícone de pausa foi retirado do cabeçalho. O controle de movimento aparece como texto discreto no rodapé. O briefing continua sendo uma prévia local sem envio. A publicação posterior está registrada na seção acima; nenhum registro DNS foi alterado até o momento.

## Protótipo final aprovado — 28/11/2026

A versão aprovada foi integrada à entrada principal de `otica/`: http://127.0.0.1:4396/otica/?motion=full. Inclui capa editorial, clientes Em construção, soluções claras e método da revisão v3, com as outras seções e o briefing preservados. A barra de comparação foi retirada da página final. Prévia local, sem envio ou publicação. Implementação e validação atuais em `otica/README.md` e `otica/qa/integracao-final/REVISAO.md`; os registros abaixo descrevem as revisões anteriores.

## Reformulação geral de 17/11/2026

A versão local reúne abertura, soluções, clientes, processo, empresa, dúvidas e contato. A solução escolhida acompanha o visitante até o briefing com fichas. A prévia fica em http://127.0.0.1:4173/.

Atualização de 17/11/2026: **Fichas de possibilidades** integrada ao briefing principal. Abra http://127.0.0.1:4173/?movimento=on e clique em Conte seu projeto. Seis fichas interativas, contexto, contato e prévia; sem envio. Validação no navegador interno autorizado, de 320 a 2560 px, com fluxo completo e revisão. Evidências e limites em docs/qa/briefing-fichas-v24 e design-qa.md.

Atualização de 16/11/2026: Construção em perspectiva integrada à seção Como trabalhamos. Mantidas as animações de entrada e troca de etapas; removidos play e sequência automática. “Conte seu projeto” usa o briefing existente, sem envio. Prévia: http://127.0.0.1:4173/?motion=full#como-trabalhamos. QA e evidências em docs/qa/process-perspective-v20/.


Seis seções da direção Gesto humano: abertura, clientes, processo, apresentação da empresa, perguntas frequentes e contato, com rodapé, briefing em etapas e versões desktop e celular. Projeto criado na pasta solicitada pelo usuário, a partir do modelo web do Product Design. Sem publicação.

## Executar

Requer Node 22+ e npm. Na pasta Projeto Site:

```powershell
npm ci
npm run dev
```

Abra http://127.0.0.1:4173/. O servidor usa loopback, sem exposição à rede. Se a porta já estiver ocupada, encerre somente a instância deste projeto ou use uma porta diferente explicitamente.

```powershell
npm run build
npm run check:budgets
npm run test:sites
```

Para servir o build de produção: `npm run preview`. Encerre o servidor de desenvolvimento antes de reutilizar a mesma porta. Nenhum desses comandos publica o site.

## O que já funciona

- Cabeçalho e abertura conforme a direção escolhida, com logo oficial e mão otimizada.
- A mão sobe com a base atrás da faixa bege. O encaixe também acompanha janelas altas, sem expor o corte da fotografia sobre a segunda seção. Evidências em `docs/qa/seam-v11/`.
- Fonte Manrope variável local (24.532 bytes), título regular com mais espaço entre letras e linhas e entradas discretas. Mão e interface se acomodam juntas, com resposta suave ao mouse de até 4 px e retorno ao repouso. Logo e controles respondem ao mouse/teclado. Sem repetição infinita, vídeos, biblioteca de animação ou fonte remota.
- Mensagem: “Sites e software feitos para o seu negócio.” Sem identificação acima do título. Cabeçalho com ícones de código/parceria e contato que preenche de azul na interação; CTA principal junto do título.
- Quatro cards de serviços: selecionar altera a descrição, o símbolo/título entre os dedos e o contexto do contato. Clicar novamente desmarca. Funcionam com mouse, toque, Enter e Espaço.
- Ícones duotone de web, camadas, celular e cérebro. Card selecionado azul com conteúdo branco; hover sem seleção bege.
- Margens proporcionais limitadas a 96 px. A mão considera a altura disponível, com recorte inferior controlado. Abaixo de 1200 px o menu é compacto; tablet de 700 a 1199 px usa duas colunas e celular abaixo de 700 px usa uma. Janelas baixas permitem rolagem vertical.
- O que fazemos leva à oferta na abertura. Clientes leva à segunda seção, com os logos oficiais fornecidos de Onze News, HWN Engenharia, MRA Nelore e Lies Intimates. Quatro colunas no desktop e grade 2×2 no celular. O contorno azul percorre as marcas em 4,8 segundos, com ampliação de até 1,8%, uma única vez. Pausa fora da tela e cede à interação do visitante. Hover posterior destaca a marca sob o mouse; movimento reduzido mantém os logos estáticos. Marcas preservadas, sem links ou projetos presumidos.
- Como trabalhamos apresenta Entender, Desenhar, Desenvolver e Evoluir, com resultado por etapa. Linha azul se desenha uma vez, horizontal no desktop e vertical abaixo de 1000 px. Conteúdo aparece por parte, respeita movimento reduzido e não reinicia ao retornar. O destaque em Desenhar mantém a linguagem de seleção da abertura.
- Cabeçalho acompanha a rolagem. No celular, o menu fecha e posiciona o foco na seção. Como trabalhamos navega até a terceira seção; o resumo provisório foi substituído.
- A WinfraBR apresenta a empresa e três princípios, com fundo bege e a composição Negócio / Experiência / Software. Duas colunas a partir de 900 px; no celular, leitura em uma coluna. Entrada leve por parte, uma vez, respeitando movimento reduzido. O contato e o link para o processo funcionam por mouse e teclado.
- Perguntas frequentes: cinco respostas que podem ficar abertas juntas ou ser fechadas individualmente. A primeira começa aberta. Clique, Enter e Espaço alternam o estado; Tab leva ao próximo controle. Contorno azul, entrada leve sem repetição após interação e contato existente. Acesso pelo item Dúvidas do cabeçalho ou Perguntas frequentes do menu móvel.
- Contato: “Vamos dar forma à sua ideia.”, convite em moldura azul, telefone comercial visível e entrada leve uma vez. O convite abre o briefing. O item Contato no cabeçalho/menu leva à seção. Rodapé com logo oficial, navegação e Voltar ao topo.
- Conte seu projeto e Conte sua ideia abrem o briefing: necessidade, contexto, contato e revisão. Validação local, voltar/editar sem perder respostas e retomada ao reabrir. O serviço escolhido na abertura preenche somente a primeira visita ao briefing. Recarregar apaga o rascunho.
- Vamos conversar e Converse com a WinfraBR conservam o painel com telefone, copiar e link para ligar.
- Menu e painéis com Escape, foco contido e retorno ao acionador. Menu → telefone começa no topo; marca e Fechar permanecem acessíveis ao rolar o painel.

O briefing é uma prévia local: não envia dados e não persiste respostas fora da memória da página. Termina em Revisar briefing, com Editar briefing e Fechar prévia; não há confirmação de recebimento. Acesso à sexta seção: http://127.0.0.1:4173/#contato; clique em Conte seu projeto. Para visualizar as animações no desenvolvimento: http://127.0.0.1:4173/?motion=full#contato. O acesso direto e a recarga posicionam a seção após o carregamento, inclusive no celular.

## Movimento reduzido

A URL normal segue a preferência de movimento exposta pelo navegador. O QA no Brave real do usuário observou prefers-reduced-motion: reduce. Para visualizar as animações apenas no desenvolvimento, use http://127.0.0.1:4173/?motion=full. O override é eliminado do comportamento do JavaScript de produção; não altera configurações do usuário.

## Documentos

- [PRD](PRD.md): visão completa, conteúdo, escopo e critérios de aceite.
- [Especificações](docs/ESPECIFICACOES.md): estrutura técnica, estados e medidas.
- [Movimento](docs/MOVIMENTO.md): tempos, limites e comportamento acessível.
- [Tipografia](docs/TIPOGRAFIA.md): escolha, origem, licença e orçamento da fonte local.
- [Logos de clientes](docs/assets-clientes.md): arquivos fornecidos, origem e otimização.
- [Referências](docs/REFERENCIAS.md): fontes do time e pesquisa externa.
- [QA visual](design-qa.md): comparação com a referência e evidências.
- [Revisão geral](docs/REVISAO-GERAL.md): navegação, sete áreas, briefing, movimento e correções verificadas no Brave.
- [Auditoria no Brave](docs/AUDITORIA-BRAVE.md): histórico da revisão de composição, fluxo e limites dos testes.
- [Medições do build](docs/performance-build.json): pesos reais, sem confundir com desempenho em conexão móvel ou dados de produção.

Originais dos assets em docs/assets, referências em docs/reference e capturas em docs/qa. Os arquivos em public/assets são derivados para o navegador. `npm run assets` reproduz a otimização da mão e anotação; o processamento dos logos está registrado em docs/assets-clientes.md. Não regenera o conteúdo artístico nem as marcas.

## Regressão de sobreposição

Revisão geral atual em `docs/qa/general-v19/`: 14 tamanhos de página, 14 estados/tamanhos de briefing, seis medidas do painel e dez verificações da distância entre fotografia/textos, todos aprovados. Janela real Brave/Pessoal 1707×815 CSS/DPR 1,5; testes adicionais de 320 a 2560 px. Corrigida a troca Menu → telefone que herdava rolagem; cabeçalho do painel mantém Fechar visível. Build, orçamento e quatro testes existentes passaram. Backup em `docs/revisions/antes-revisao-geral-v19.zip`. O relatório distingue simulação de largura, zoom real não validado e aparelhos físicos não testados.

Evidência atual do briefing: `docs/qa/briefing-v18/`, com 36 cenários de layout (quatro telas em nove tamanhos), validação, texto longo, edição, retomada, teclado e movimento reduzido no Brave/Pessoal. Janela real 1707×759 CSS, DPR 1,5; demais tamanhos simulados de 320 a 1920 px. Referências em `docs/reference/briefing/`, backup em `docs/revisions/antes-briefing-v18.zip`. Captura final com formulário limpo em `08-briefing-brave-final.jpg`. Sem envio, publicação ou teste em aparelho físico.

Evidência atual do contato: `docs/qa/contact-v17/`, com nove cenários de layout, navegação do cabeçalho/menu/rodapé, teclado, contexto do serviço, animações e movimento reduzido no Brave/Pessoal. Referência em `docs/reference/06-contato.png`. Backup anterior em `docs/revisions/antes-contato-v17.zip`. O rodapé também foi validado no celular simulado; não houve teste em aparelho físico ou realização de chamada telefônica.

Evidência atual das perguntas: `docs/qa/faq-v16/`, com expansão/recolhimento, teclado, múltiplas respostas, movimento reduzido, larguras de 320 a 1920 px e capturas do Brave/Pessoal. Referência em `docs/reference/05-perguntas.png`. Backup anterior em `docs/revisions/antes-perguntas-v16.zip`.

Evidência atual da apresentação: `docs/qa/about-v15/`, com medidas responsivas, movimento, navegação e capturas no Brave/Pessoal. Referência em `docs/reference/04-a-winfra.png`. Backup anterior em `docs/revisions/antes-apresentacao-v15.zip`. As três seções anteriores foram preservadas; os registros abaixo continuam como histórico.

Evidência atual de Como trabalhamos: `docs/qa/process-v14/`. Medidas de 320 a 1920 px, janela real Brave/Pessoal 1707×759 CSS/DPR 1,5, navegação, contato por teclado, movimento e preferência reduzida. As larguras de celular/tablet foram simuladas no Brave, sem teste em aparelhos físicos. Backup anterior em `docs/revisions/antes-como-trabalhamos-v14.zip`.

Evidência atual da segunda seção: `docs/qa/clients-v12/`, com sete amostras, logos sem distorção, navegação, teclado, movimento e capturas do Brave. A revisão da faixa permanece documentada em `docs/qa/seam-v11/`; seu verificador é `node scripts/verify-layout-captures.mjs docs/qa/seam-v11/hero-layout.json docs/qa/seam-v11/hero-layout-results.json`. Os arquivos e scripts de `services-v10` registram a seção substituída e não validam a implementação atual. Recolha medidas novas após mudar o layout; dados históricos não substituem inspeção visual.

A implementação aprovada antes das mudanças de fonte e movimento está preservada em `docs/revisions/hero-aprovada-antes-movimento.zip`.

A versão anterior ao refinamento de leveza também está preservada em `docs/revisions/antes-refinamento-leveza-v7.zip`.

A versão anterior à revisão de cabeçalho e oferta está em `docs/revisions/antes-cabecalho-oferta-v8.zip`.

A tela aprovada antes da troca de ícones e preenchimentos está em `docs/revisions/antes-icones-v9.zip`.

A abertura aprovada antes da segunda seção está em `docs/revisions/antes-secao-servicos-v10.zip`.

A versão anterior à substituição por clientes está em `docs/revisions/antes-clientes-v12.zip`.

A versão anterior à sequência de contornos está em `docs/revisions/antes-movimento-clientes-v13.zip`. Evidências do movimento, pausa, teclado e preferência reduzida em `docs/qa/clients-motion-v13/`. Para rever a sequência, recarregue `http://127.0.0.1:4173/?motion=full#clientes`; retornar à seção durante a mesma visita não reinicia a animação.

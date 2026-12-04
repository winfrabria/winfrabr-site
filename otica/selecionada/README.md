# Composição selecionada — 28/11/2026

Aprovada e integrada como protótipo final em 28/11/2026: http://127.0.0.1:4396/otica/?motion=full

A comparação permanece disponível em http://127.0.0.1:4396/otica/?refino=editorial&motion=full

Combina a capa de `?estudo=editorial` com a composição clara das soluções de `?estudo=azul`, escolhida no print do usuário. Preserva a capa, os clientes de “Em construção” e as demais seções existentes. As propostas anteriores continuam acessíveis.

## Soluções

Quatro abas: Sites, Software sob medida, Aplicativos e IA e automações. Na revisão v3, o texto e o mockup começam no mesmo topo, eliminando o vão da centralização vertical. As molduras mantêm a mesma altura por breakpoint.

- Maré: site de viagens com fotografia preservada, hierarquia editorial refinada e seleção de roteiro.
- Orbe: plataforma de serviços com solicitações, documentos, detalhes e agendamento reversível.
- Ponto: aplicativo de eventos em um dispositivo maior, com descoberta, escolha do dia e reserva demonstrativa.
- Fluxo: mensagem recebida → classificação → criação de tarefa → aviso à equipe, com caminhos diferentes para orçamento e suporte.

O controle Claras / Escuras permanece disponível somente na rota de comparação. A entrada final usa a composição clara aprovada. Os exemplos são fictícios, funcionam apenas em memória e não representam projetos dos clientes.

## Como trabalhamos

Quatro etapas manuais: Entender, Prototipar, Desenvolver e Evoluir. O cabeçalho horizontal foi preservado. Texto e exemplo ficam alinhados ao topo, em uma área estável no desktop; em telas pequenas, o conteúdo é empilhado.

Prototipar usa um canvas de wireframes com duas telas conectadas. Desenvolver usa um portal funcional de revisão de documentos, com aprovação e pedidos de ajuste. Evoluir mostra um feedback levando à versão 1.1, com uma busca que pode ser experimentada. Não há reprodução automática das etapas.

## Implementação

`Selecionada.jsx` monta a composição e carrega soluções/método quando próximos da tela. Links diretos antecipam as duas seções e realinham a âncora após o carregamento. `preparar.mjs` extrai apenas os estilos das duas partes preservadas. `Site.jsx` aceita o método opcional, mantendo o método anterior como padrão para todas as outras propostas.

O briefing existente continua em memória, com prévia e sem envio. Nenhuma integração, persistência, publicação ou alteração dos projetos de clientes foi adicionada.

Para reconstruir: `npm.cmd run build` nesta pasta do projeto Ótica. A prévia é servida por `node servir.mjs`.

Validação inicial: `../qa/selecionada/REVISAO.md`. Revisão v2: `../qa/selecionada/v2/REVISAO.md`. Revisão atual: `../qa/selecionada/v3/REVISAO.md`.

Revisão geral final no Brave: `../qa/revisao-geral-final/REVISAO.md`. Roteiro com fechamento por Escape e foco restaurado; aplicativo e portal com foco por estado; faixa de clientes pausa ao receber foco; briefing longo mantém o fechamento visível. Todas as simulações continuam locais.

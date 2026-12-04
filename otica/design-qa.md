# WinfraBR · Protótipos locais

## Revisão atual — 23/11/2026

A galeria `?capas=todas` agora apresenta seis novas direções para capa, clientes e soluções. Documentação e limites de validação em [estudos/README.md](estudos/README.md); capturas em [qa/recomposicao](qa/recomposicao). As comparações foram feitas no navegador interno. As direções anteriores abaixo permanecem como histórico, não como propostas aprovadas.

## Histórico da rodada anterior

[Comparar as capas 3D](http://127.0.0.1:4396/otica/?capas=todas) · [Comparar clientes](http://127.0.0.1:4396/otica/?capas=todas#clientes) · [Comparar serviços](http://127.0.0.1:4396/otica/?capas=todas#servicos)

Na capa principal, a inscrição em um site de festival aparece no sistema da equipe. O visitante pode girar o celular e o notebook, simular uma inscrição e desfazê-la. As alternativas exploram outras aplicações. Cada link abre uma página inteira com a marca e os quatro clientes autorizados.

| Proposta | Abertura | Clientes | Serviço em destaque |
| --- | --- | --- | --- |
| [Do traço ao site](http://127.0.0.1:4396/otica/?capa=camadas) | Três planos formam uma página de arquitetura | Faixa de assinaturas | Portfólio navegável com a casa e a ficha do projeto |
| [Um horário no bolso](http://127.0.0.1:4396/otica/?capa=agenda) | Celular e calendário respondem a uma reserva | Empresas e setores em duas colunas | Agendamento com seleção de dia e horário |
| [Uma aprovação por escrito](http://127.0.0.1:4396/otica/?capa=assinatura) | A caneta assina a página de aprovação | Índice com a marca escolhida em destaque | Necessidades expansíveis e portal de revisão |
| [Uma mensagem vira tarefa](http://127.0.0.1:4396/otica/?capa=fluxo) | Um pedido percorre entrada, regra e fila | Pares de empresas com paginação manual | Triagem de mensagens editáveis com tarefa e equipe de destino |
| [Uma loja para experimentar](http://127.0.0.1:4396/otica/?capa=loja) | O modelo da garrafa muda de acabamento | Coleção de selos circulares | Página de produto e sacola de exemplo |
| [A resposta com a fonte](http://127.0.0.1:4396/otica/?capa=busca) | Uma consulta revela um trecho do guia | Diretório pesquisável por nome ou setor | Busca local com referência de página e acesso à triagem |

As marcas apenas identificam clientes. Os produtos, arquivos e inscrições das demonstrações são fictícios. A busca percorre trechos locais, e a triagem usa regras sobre o texto digitado. O briefing guarda a prévia na memória da aba.

## Movimento e comparação

A galeria apresenta fotografias das próprias interfaces nas abas Clientes e Serviços. Na capa, o movimento inicial usa um vídeo local do modelo. A rotação manual carrega a cena WebGL. Com WebGL indisponível, as setas continuam alternando três ângulos fotografados de cada estado. A animação pausa fora da tela e respeita a preferência de movimento reduzido. [Comparativo das três partes](qa/produto-conectado/comparativo.jpg)

## Verificação local

Na pasta `otica`, `npm run build` compila o protótipo e `npm run preview` serve a prévia. Com o servidor ativo, `npm test` executa o roteiro no Brave instalado, em perfil de teste, com desktop e celular emulado. A cobertura inclui o comparador, rotação, as ações das sete cenas, alternativas sem WebGL, marcas com até 17 entradas, produtos, método, FAQ e briefing. [Resultados](qa/produto-conectado/resultado.json)

Para atualizar as miniaturas, execute `node capturar-direcoes.mjs` contra a prévia após a compilação e compile de novo para incluí-las na galeria. Os arquivos `modelos/fotografar-direcoes.mjs` e `modelos/fotografar-dispositivos.mjs` reproduzem as fotografias e as órbitas a partir das geometrias e das telas do projeto.

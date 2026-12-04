# Seis capas em 3D — WinfraBR

Protótipos locais e separados para avaliação. Nenhuma direção foi incorporada ao site principal. A seção de clientes usa o mesmo componente, conteúdo e logos de **Em construção**. O briefing existente termina na prévia, sem enviar ou persistir dados.

## Abrir

Galeria: http://127.0.0.1:4396/otica/?capas=volumes

| Direção | Cena | Rota |
| --- | --- | --- |
| 01 Uma interface toma forma | Módulos se encaixam em uma janela azul para formar um site editorial | `?volume=montagem&motion=full` |
| 02 Aberto para criar | Notebook com teclado modelado e software de publicação | `?volume=notebook&motion=full` |
| 03 Ideias que se conectam | Solicitação, processamento e proposta em três interfaces conectadas | `?volume=conexoes&motion=full` |
| 04 Uma página, novas dimensões | Um site contínuo se desdobra em três planos | `?volume=desdobrar&motion=full` |
| 05 Além da superfície | Aplicativo e suas funções se separam em camadas físicas | `?volume=aplicativo&motion=full` |
| 06 Tudo em sintonia | Monitor e celular com versões distintas do mesmo produto | `?volume=sintonia&motion=full` |

Os nomes INTERVALO, EDITA, DOBRA, MIRA e CÍRCULO identificam exemplos demonstrativos criados para estas cenas, sem vínculo com os clientes reais. As interfaces foram desenhadas em código; os objetos têm geometria 3D, materiais, iluminação e movimento próprios.

## Interações e acessibilidade

As cenas animam enquanto estão visíveis. É possível arrastar para mudar o ângulo ou usar o botão **Outro ângulo**, inclusive pelo teclado. O controle do cabeçalho pausa o movimento. Sem parâmetro `motion`, a preferência de movimento reduzido do dispositivo é respeitada; `motion=off` força a pausa e `motion=full` permite avaliar a animação. A galeria abre as cenas em movimento, com pausa disponível.

O conteúdo comercial e os botões são HTML. O canvas é decorativo e possui uma descrição na figura. Se o motor não iniciar, uma captura da própria cena aparece como alternativa estática. A rota `view=static` permite verificar esse estado.

## Código

`Experiencias.jsx` contém a página isolada e o briefing; `direcoes.js` define textos e câmeras; `cenas.js` modela os seis objetos; `texturas.js` desenha as interfaces novas; `motor.js` controla renderização, interação e descarte. `Galeria.jsx` reúne as opções. Os estilos são limitados aos prefixos desta rodada. `preparar.mjs` extrai os estilos utilizados pelo componente de clientes aprovado.

Three.js é carregado sob demanda, depois da primeira renderização. A densidade de pixels é limitada a 1,6; a renderização pausa fora da tela ou com a aba oculta. Fontes são locais. Não foram adicionadas dependências.

Na pasta `otica`, execute `npm run build` para atualizar a prévia e `npm run preview` para iniciar o servidor local, se necessário. `node volumes/medir-pesos.mjs` mede os arquivos transferidos com gzip. `node volumes/montar-previas.mjs` atualiza as miniaturas a partir das capturas reais em `qa/volumes`.

## Referências consultadas

[Lusion](https://lusion.co/) como referência geral de experiências digitais com profundidade; [documentação oficial do Three.js](https://threejs.org/docs/) para implementação. As cenas e interfaces desta rodada foram construídas especificamente para a WinfraBR.

Consulte `qa/volumes/REVISAO.md` para os testes e seus limites.

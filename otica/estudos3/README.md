# Novas experiências — WinfraBR

Seis protótipos locais para comparar capas e apresentações dos serviços. Rodada de 23/11/2026. A seção de clientes reutiliza `ClientesAprovados` da versão Em construção, com as quatro marcas fornecidas. As demais seções e o briefing existente continuam disponíveis para avaliar o contexto.

Galeria: http://127.0.0.1:4396/otica/?capas=explorar

| Proposta | Rota | Ideia e interação |
| --- | --- | --- |
| 01 — Presença que se vê | `?alternativa=vitrine&motion=full` | Vitrine em perspectiva. Acabamentos areia e azul; quatro demonstrações na seção de soluções. |
| 02 — Conhecimento em movimento | `?alternativa=aprender&motion=full` | Plataforma de aulas em camadas. Cada aula mantém seu próprio progresso durante a visita. |
| 03 — Da intenção à ação | `?alternativa=fluxo&motion=full` | Documento demonstrativo passa por recebimento, organização e resumo para revisão. |
| 04 — Uma ideia no bolso | `?alternativa=mobilidade&motion=full` | Aplicativo em um telefone com profundidade. Duas rotas fictícias e estados de escolha/visualização. |
| 05 — Começa com uma escolha | `?alternativa=comando&motion=full` | Capa escura com busca por formato de projeto e troca do exemplo. Configurador de composição e acabamento na seção de soluções. |
| 06 — Produtos em cena | `?alternativa=galeria&motion=full` | Galeria em perspectiva com navegação manual entre sites, plataformas, aplicativos e automações. |

Os nomes FORME, TRAMA, MOVA, ATELIER e FLUXO identificam exemplos fictícios. Não representam projetos ou resultados dos clientes da WinfraBR. Nenhum exemplo faz pedidos, envia documentos, inicia viagens ou chama um serviço externo. O briefing mantém a prévia local existente.

## Arquivos

`Estudos3.jsx` organiza as seis composições; `Produtos.jsx` contém os exemplos interativos; `exploracoes.css` e `produtos.css` são as fontes dos estilos. `preparar-estilos.mjs` gera os estilos de cada rota e extrai a apresentação aprovada dos clientes. Não editar diretamente `estilos/` ou `clientes.css`.

Sem novas dependências. A profundidade é feita com perspectiva, transformações e sombras CSS. Os movimentos são leves, têm pausa explícita e respeitam movimento reduzido quando não há escolha explícita. As cenas fora da área visível pausam a animação. O briefing é carregado sob demanda.

## Validação

Build: `npm run build`. Medição: `node estudos3/medir-pesos.mjs`.

QA no Brave conectado: capturas desktop em 1440 × 960, celular em 390 × 844 e medições adicionais em 320 e 768 px. São larguras simuladas no navegador, não aparelhos físicos. Capturas, medições e detalhes em `../qa/exploracoes-novas/`.

Protótipos independentes para avaliação. A nova rodada não foi integrada à página principal nem publicada.

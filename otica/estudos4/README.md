# WinfraBR — a ideia ganha forma

Rodada de 23/11/2026, a partir da confirmação do usuário: as referências são **Em construção** (`?estudo=azul`) e **Uma ideia se abre** (`?estudo=oficina`). A rodada de loja, cursos e mobilidade não deve orientar estas novas capas.

Galeria local: http://127.0.0.1:4396/otica/?capas=construcao

| Opção | Rota | Composição |
| --- | --- | --- |
| 01 — O ponto de partida | `?criacao=ponto&motion=full` | Fundo azul, seleção e cursor com volume. Botões escolhem site, software, app ou automação. |
| 02 — Uma ideia se desdobra | `?criacao=dobras&motion=full` | Interface em três planos articulados. Controle abre a composição por inteiro. |
| 03 — Peça a peça, seu projeto | `?criacao=compor&motion=full` | Estrutura, interface e componente em profundidade. Controle reúne as peças. |
| 04 — Feito para cada tela | `?criacao=adaptar&motion=full` | Composição dividida em bege e azul. Janela em perspectiva muda entre computador e celular. |
| 05 — Abra novas possibilidades | `?criacao=abrir&motion=full` | Páginas de um projeto sobre fundo escuro, com abertura articulada. |
| 06 — Da sua ideia para o mundo | `?criacao=juntos&motion=full` | Dois cursores sobre um mesmo projeto; a interface muda pelo formato selecionado. |

## Escopo e conteúdo

Cada capa apresenta a WinfraBR como responsável por criar sites e software sob medida. As cenas representam criação digital, sem objetos de setores alheios como tema principal. Os mockups dos exemplos usam as interfaces da rodada escolhida e são identificados como demonstrações na seção de soluções. Não são cases dos clientes.

Clientes mantidos pelo componente `ClientesAprovados`, com nomes e arquivos oficiais existentes. Método, apresentação da empresa, FAQ, contato e briefing continuam disponíveis no contexto do protótipo. Nenhum envio, backend, persistência ou publicação foi adicionado. A página principal não adotou uma nova direção visual.

## Implementação

`Criacao.jsx` contém as cenas e interações; `criacao.css` é a fonte dos estilos. `preparar.mjs` extrai apenas os estilos dos componentes reutilizados e gera uma folha por direção. Não editar os CSS gerados em `estilos/` ou `base.css`.

Profundidade em CSS com transformações, perspectivas e camadas SVG do cursor. Movimento contínuo discreto, pausa explícita, pausa fora da área visível e respeito à preferência de movimento reduzido na URL sem override. Não há nova dependência de animação ou renderizador 3D.

Build: `npm run build`. Pesos: `node estudos4/medir-pesos.mjs`. Miniaturas: `node estudos4/montar-previas.mjs`, após atualizar as capturas reais. Evidências em `../qa/criacao/`.

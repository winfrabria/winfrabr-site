# Novas possibilidades — 23/11/2026

Seis protótipos locais de capa e apresentação dos serviços. A seção de clientes replica **Em construção**, com os quatro logos oficiais. As outras seções do protótipo continuam disponíveis; o site principal em 4173 não foi integrado nem publicado.

Galeria: http://127.0.0.1:4396/otica/?capas=novas

| Direção | Capa | Serviços |
| --- | --- | --- |
| revelar | Comparação entre estrutura e interface, com controle deslizante | Índice horizontal e exemplo interativo |
| dupla | Notebook e celular em perspectiva sobre azul | Seletor lateral e demonstração em destaque |
| conversa | Balões com volume e assuntos selecionáveis | Necessidades em linguagem simples |
| modulos | Quatro módulos com seleção e profundidade | Linhas expansíveis |
| arquivo | Pastas sobre fundo escuro | Carrossel de soluções |
| cubo | Cubo de interfaces que gira por seleção | Coleção de formatos |

Abra uma opção com `?direcao=revelar&motion=full`. O controle do cabeçalho pausa os movimentos; `motion=off` abre uma prévia estática. Sem preferência explícita, o site respeita movimento reduzido do sistema. Cenas usam HTML/CSS 3D, sem nova biblioteca, vídeo ou renderizador WebGL.

`Estudos2.jsx` contém as composições; `colecao.css` é a fonte dos estilos; `preparar-base.mjs` gera o CSS comum e o de cada direção no build. Edite a fonte, não os CSS gerados em `estilos/`. `ClientesAprovados.jsx` reutiliza os dados oficiais em `src/content.js`. Os serviços reutilizam demonstrações fictícias identificadas como tal em `estudos/Telas.jsx`.

O briefing é carregado ao abrir, mantém o rascunho em memória e termina em uma prévia. Nenhum envio ou armazenamento foi adicionado.

Build: `npm run build`. Orçamento: `node estudos2/medir-pesos.mjs`. Evidências: `../qa/novas-possibilidades/`.
